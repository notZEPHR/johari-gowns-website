import {check, index, integer, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {smsMessage} from "@/drizzle/schema/sms-message-schema";
import {sql} from "drizzle-orm";

export const appointmentReminder = pgTable("appointment_reminder", {
    id: uuid().defaultRandom().primaryKey(),
    appointmentId: uuid("appointment_id")
        .notNull()
        .references(() => appointment.id, { onDelete: "cascade" }),
    kind: text().notNull().default("sms_24h"),
    status: text().notNull().default("pending"),
    skipReason: text("skip_reason"),
    appointmentStartsAt: timestamp("appointment_starts_at", { withTimezone: true }).notNull(),
    scheduledFor: timestamp("scheduled_for", { withTimezone: true }).notNull(),
    processingStartedAt: timestamp("processing_started_at", { withTimezone: true }),
    sendAttempts: integer("send_attempts").notNull().default(0),
    lastError: text("last_error"),
    smsMessageId: uuid("sms_message_id").references(() => smsMessage.id, { onDelete: "set null" }),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
},
    (t) => [
        uniqueIndex("appointment_reminder_appt_kind_uq").on(t.appointmentId, t.kind),
        index("appointment_reminder_due_idx").on(t.scheduledFor).where(sql`status in ('pending', 'processing')`),
        index("appointment_reminder_problem_idx").on(t.createdAt.desc()).where(sql`status in ('failed', 'skipped')`),
        check(
            "appointment_reminder_status_chk",
            sql`${t.status} in ('pending', 'processing', 'sent', 'skipped', 'failed')`,
        ),
    ]
).enableRLS();