import {NextRequest, NextResponse} from "next/server";
import {db} from "@/drizzle";
import {smsMessage} from "@/drizzle/schema/sms-message-schema";
import {verifySignatureAppRouter} from "@upstash/qstash/nextjs";
import {and, asc, eq, inArray, isNotNull, lte} from "drizzle-orm";
import {createMessage} from "@/lib/sms/send-appointment-notification-sms";
import {recordSms} from "@/lib/sms/record-sms";
import {SmsType} from "@/types/utils";

const BATCH_SIZE = 20;

const handler = async (_req: NextRequest) => {
    const due = await db
        .select()
        .from(smsMessage)
        .where(
            and(
                isNotNull(smsMessage.nextRetryAt),
                lte(smsMessage.nextRetryAt, new Date()),
                inArray(smsMessage.status, ["failed", "undelivered"])
            )
        )
        .orderBy(asc(smsMessage.nextRetryAt))
        .limit(BATCH_SIZE)

    let sent = 0;
    let failed = 0;
    let skipped = 0;

    for (const row of due) {
        const [claimed] = await db
            .update(smsMessage)
            .set({nextRetryAt: null})
            .where(and(eq(smsMessage.id, row.id), isNotNull(smsMessage.nextRetryAt)))
            .returning({id: smsMessage.id});

        if (!claimed) {
            skipped++;
            continue;
        }

        if (!row.contentSid) {
            console.error("Cannot retry SMS without a template", row.id);
            skipped++;
            continue;
        }

        try {
            const message = await createMessage({
                contentSid: row.contentSid,
                contentVariables: row.contentVariables ?? undefined,
                messagingServiceSid: row.messagingServiceSid ?? process.env.TWILIO_MESSAGING_SERVICE_ID!,
                to: row.recipient,
            });

            await recordSms({
                result: { status: "fulfilled", value: message },
                smsType: (row.smsType ?? "appointment_customer") as SmsType,
                contentSid: row.contentSid,
                contentVariables: row.contentVariables ?? undefined,
                appointmentId: row.appointmentId ?? undefined,
                contactMessageId: row.contactMessageId ?? undefined,
                attempt: row.attempt + 1,
                retryOfId: row.id,
            });

            sent++;
        } catch (err) {
            console.error("SMS retry failed", row.id, err);
            failed++;
        }
    }
    return NextResponse.json({ due: due.length, sent, failed, skipped })
};

export const POST = verifySignatureAppRouter(handler)