import {index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {notificationChannel, notificationStatus} from "@/drizzle/enums";

export const notificationJobs = pgTable("notification_jobs", {
    id: uuid().defaultRandom().primaryKey(),
    eventType: text("event_type").notNull(),
    referenceId: uuid("reference_id").notNull(),
    channel: notificationChannel().notNull(),
    recipient: text().notNull(),
    payload: jsonb().$type<Record<string, unknown>>().default({}),
    status: notificationStatus().notNull().default("pending"),
    attempts: integer().notNull().default(0),
    nextAttemptAt: timestamp("next_attempt_at", { withTimezone: true }).notNull().defaultNow(),
    lastError: text("last_error"),
    providerMessageId: text("provider_message_id"),
    sentAt: timestamp("sent_at", { withTimezone: true }),
    lockedAt: timestamp("locked_at", { withTimezone: true }).notNull().defaultNow(),
    eventId: uuid("event_id").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("notification_jobs_event_channel_recipient_unique").on(t.eventId, t.channel, t.recipient),
        index("notification_jobs_pending_idx").on(t.status, t.nextAttemptAt),
        index("notification_jobs_reference_idx").on(t.referenceId),
    ])