import { pgTable, uuid, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const emailAddressStatus = pgTable("email_address_status", {
    id: uuid().defaultRandom().primaryKey(),
    email: text().notNull().unique(),
    inactive: boolean().notNull().default(false),
    canActivate: boolean("can_activate").notNull().default(false),
    suppressed: boolean().notNull().default(false),
    suppressionReason: text("suppression_reason"),
    lastEventType: text("last_event_type"),
    spamComplainedAt: timestamp("spam_complained_at", { withTimezone: true }),
    changedAt: timestamp("changed_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
}).enableRLS()