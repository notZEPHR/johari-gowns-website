import {check, index, integer, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {contactMessage} from "@/drizzle/schema/contact-message-schema";

export const emailMessage = pgTable("email_message", {
    id: uuid().defaultRandom().primaryKey(),
    messageId: text("message_id").notNull(),
    appointmentId: uuid("appointment_id").references(() => appointment.id, { onDelete: "set null" }),
    contactMessageId: uuid("contact_message_id").references(() => contactMessage.id, { onDelete: "set null" }),
    emailType: text("email_type"),
    recipient: text().notNull(),
    sender: text(),
    status: text().notNull().default("sent"),
    typeCode: integer("type_code"),
    type: text(),
    description: text(),
    details: text(),
    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
    openedAt: timestamp("opened_at", { withTimezone: true }),
    bouncedAt: timestamp("bounced_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("email_message_msg_recipient_unique_idx").on(t.messageId, t.recipient),
        index("email_message_recipient_idx").on(t.recipient, t.createdAt.desc()),
        index("email_message_pending_idx").on(t.createdAt).where(sql`status = 'sent'`),
        index("email_message_failed_idx").on(t.createdAt.desc()).where(sql`status = 'bounced'`),
        index("email_message_appointment_idx").on(t.appointmentId),
        index("email_message_contact_idx").on(t.contactMessageId),
        check(
            "email_message_single_parent_chk",
            sql`not (${t.appointmentId} is not null and ${t.contactMessageId} is not null)`
        ),
    ]
).enableRLS()