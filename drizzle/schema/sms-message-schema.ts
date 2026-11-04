import {
    AnyPgColumn,
    check,
    index,
    integer,
    jsonb,
    pgTable,
    text,
    timestamp,
    uniqueIndex,
    uuid
} from "drizzle-orm/pg-core";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {contactMessage} from "@/drizzle/schema/contact-message-schema";
import {sql} from "drizzle-orm";

export const smsMessage = pgTable("sms_message", {
    id: uuid().defaultRandom().primaryKey(),
    messageSid: text("message_sid").notNull(),
    messagingServiceSid: text("messaging_service_sid"),
    recipient: text().notNull(),
    sender: text(),
    numSegments: integer("num_segments"),
    status: text().notNull().default("queued"),
    errorCode: integer("error_code"),
    errorMessage: text("error_message"),
    smsType: text("sms_type"),
    contentSid: text("content_sid"),
    appointmentId: uuid("appointment_id").references(() => appointment.id, { onDelete: "set null" }),
    contactMessageId: uuid("contact_message_id").references(() => contactMessage.id, { onDelete: "set null" }),
    contentVariables: jsonb("content_variables").$type<Record<string, string>>(),
    attempt: integer("attempt").default(1).notNull(),
    retryOfId: uuid("retry_of_id").references((): AnyPgColumn => smsMessage.id, { onDelete: "set null" }),
    nextRetryAt: timestamp("next_retry_at", { withTimezone: true }),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    twilioCreatedAt: timestamp("twilio_created_at", { withTimezone: true }),
    twilioUpdatedAt: timestamp("twilio_updated_at", { withTimezone: true }),
    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
    failedAt: timestamp("failed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("sms_message_sid_unique_idx").on(t.messageSid),
        index("sms_message_appointment_idx").on(t.appointmentId),
        index("sms_message_contact_idx").on(t.contactMessageId),
        index("sms_message_recipient_idx").on(t.recipient, t.createdAt.desc()),
        index("sms_message_retry_due_idx").on(t.nextRetryAt).where(sql`next_retry_at is not null`),
        index("sms_message_failed_idx").on(t.createdAt.desc()).where(sql`status in ('failed', 'undelivered')`),
        index("sms_message_retry_of_idx").on(t.retryOfId),
        check(
            "sms_message_single_parent_chk",
            sql`not (${t.appointmentId} is not null and ${t.contactMessageId} is not null)`
        ),
    ]
).enableRLS()