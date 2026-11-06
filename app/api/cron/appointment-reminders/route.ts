import {appointmentReminder} from "@/drizzle/schema/appointment-reminder-schema";
import {and, asc, eq, lte, or, sql} from "drizzle-orm";
import {db} from "@/drizzle";
import {NextRequest, NextResponse} from "next/server";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {appointmentStartsAt, MIN_SEND_LEAD_MS, REMINDER_LEAD_MS} from "@/lib/reminders";
import {createMessage} from "@/lib/sms/send-appointment-notification-sms";
import {recordSms} from "@/lib/sms/record-sms";
import { smsMessage } from "@/drizzle/schema";
import {verifySignatureAppRouter} from "@upstash/qstash/nextjs";

const BATCH_SIZE = 20;
const MAX_SEND_ATTEMPTS = 3;
const STALE_CLAIM_MINUTES = 10;

const claimable = or(
    eq(appointmentReminder.status, "pending"),
    and(
        eq(appointmentReminder.status, "processing"),
        sql`${appointmentReminder.processingStartedAt} < now() - make_interval(mins => ${STALE_CLAIM_MINUTES})`
    )
);

const finish = (id: string, patch: Partial<typeof appointmentReminder.$inferInsert>)=> db.update(appointmentReminder).set(patch).where(eq(appointmentReminder.id, id));

const handler = async (_req: NextRequest) => {
    const now = new Date();
    const due = await db
        .select({ reminder: appointmentReminder, appt: appointment })
        .from(appointmentReminder)
        .innerJoin(appointment, eq(appointment.id, appointmentReminder.appointmentId))
        .where(and(lte(appointmentReminder.scheduledFor, now), claimable))
        .orderBy((asc(appointmentReminder.scheduledFor)))
        .limit(BATCH_SIZE)

    const counts = { due: due.length, sent: 0, failed: 0, skipped: 0, rescheduled: 0, retryLater: 0 };

    for (const {reminder, appt} of due) {
        const [claimed] = await db
            .update(appointmentReminder)
            .set({
                status: "processing",
                processingStartedAt: new Date(),
                sendAttempts: sql`${appointmentReminder.sendAttempts} + 1`,
            })
            .where(and(eq(appointmentReminder.id, reminder.id), claimable))
            .returning({id: appointmentReminder.id});

        if (!claimed) { counts.skipped++; continue; }

        const attemptNumber = reminder.sendAttempts + 1;

        let startsAt: Date;
        try {
            startsAt = appointmentStartsAt(appt.date, appt.time);
        } catch (err) {
            await finish(reminder.id, { status: "failed", lastError: String(err)});
            counts.failed++;
            continue;
        }

        if (startsAt.getTime() !== reminder.appointmentStartsAt.getTime()) {
            const newScheduledFor = new Date(startsAt.getTime() - REMINDER_LEAD_MS);
            if (newScheduledFor.getTime() > now.getTime()) {
                await finish(reminder.id, {
                    status: "pending",
                    processingStartedAt: null,
                    appointmentStartsAt: startsAt,
                    scheduledFor: newScheduledFor,
                    sendAttempts: 0,
                });
                counts.rescheduled++;
            } else {
                await finish(reminder.id, { status: "skipped", skipReason: "rescheduled", appointmentStartsAt: startsAt });
                counts.skipped++;
            }
            continue;
        }

        const msLeft = startsAt.getTime() - now.getTime();
        const skipReason =
            msLeft <= 0 ? "appointment_passed"
                : msLeft < MIN_SEND_LEAD_MS ? "too_late_to_send"
                : !appt.phone?.trim() ? "missing_phone"
                : null;
        if (skipReason) {
            await finish(reminder.id, {status: "skipped", skipReason});
            counts.skipped++;
            continue;
        }

        const contentVariables = {"1": appt.firstName}
        let message;
        try {
            message = await createMessage({
                contentSid: process.env.TWILIO_APPOINTMENT_REMINDER_CLIENT_24HRS_TEMPLATE!,
                contentVariables,
                messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_ID!,
                to: appt.phone,
            });
        } catch (err: any) {
            const httpStatus: number | undefined = err?.status;
            const transient = httpStatus === undefined || httpStatus === 429 || httpStatus >= 500;
            const lastError = `${err?.code ?? ""} ${err?.message ?? String(err)}`.trim();

            if (transient && attemptNumber < MAX_SEND_ATTEMPTS) {
                await finish(reminder.id, {status: "pending", processingStartedAt: null, lastError});
                counts.retryLater++;
            } else {
                await finish(reminder.id, {status: "failed", lastError});
                counts.failed++;
            }
            console.error("Reminder send failed", reminder.id, lastError);
            continue;
        }

        try {
            await finish(reminder.id, {status: "sent", sentAt: new Date(), lastError: null});
        } catch (err) {
            console.error("Failed to mark reminder sent", reminder.id, err);
        }
        counts.sent++;

        await recordSms({
            result: { status: "fulfilled", value: message },
            smsType: "appointment_reminder",
            contentSid: process.env.TWILIO_APPOINTMENT_REMINDER_CLIENT_24HRS_TEMPLATE!,
            contentVariables,
            appointmentId: appt.id
        });

        try {
            const [smsRow] = await db
                .select({id: smsMessage.id})
                .from(smsMessage)
                .where(eq(smsMessage.messageSid, message.sid))
                .limit(1)
            if (smsRow) await finish(reminder.id, {smsMessageId: smsRow.id});
        } catch (err) {
            console.error("Failed to link reminder to SMS row", reminder.id, err);
        }
    }

    return NextResponse.json(counts);
}

export const POST = verifySignatureAppRouter(handler)