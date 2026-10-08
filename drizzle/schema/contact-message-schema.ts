import {index, pgPolicy, pgTable, text, timestamp, uuid} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";
import {messageSubject} from "@/drizzle/enums";

export const contactMessage = pgTable("contact_message", {
        id: uuid().primaryKey().defaultRandom(),
        firstName: text().notNull(),
        lastName: text().notNull(),
        email: text().notNull(),
        phone: text(),
        subject: messageSubject("subject").notNull(),
        message: text().notNull(),
        createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
        updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
    },
    (t) => [
        index("contact_message_created_at_idx").on(t.createdAt),
        index("contact_message_subject_idx").on(t.subject),
        index("contact_message_email_idx").on(t.email),
        pgPolicy("Anyone can submit contact messages", {
            for: "insert",
            to: "anon",
            withCheck: sql`true`,
        })
    ]).enableRLS();