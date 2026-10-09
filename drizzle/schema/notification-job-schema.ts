import {index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {notificationChannel, notificationStatus, notificationType} from "@/drizzle/enums";

export const notificationJob = pgTable("notification_job", {
        id: uuid().defaultRandom().primaryKey(),
        referenceId: uuid("reference_id").notNull(),
        notificationType: notificationType("notification_type").notNull(),
        channel: notificationChannel().notNull(),
        recipient: text(),
        payload: jsonb().$type<Record<string, unknown>>().notNull(),
        status: notificationStatus().notNull().default("pending"),
        attempts: integer().notNull().default(0),
        nextAttemptAt: timestamp("next_attempt_at", { withTimezone: true }).notNull().defaultNow(),
        lastError: text("last_error"),
        providerMessageId: text("provider_message_id"),
        sentAt: timestamp("sent_at", { withTimezone: true }),
        lockedAt: timestamp("locked_at", { withTimezone: true }).notNull().defaultNow(),
        idempotencyKey: text("idempotency_key").notNull(),
        createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
        updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
    },
    (t) => [
        uniqueIndex("notification_job_idempotency_key_uidx").on(t.idempotencyKey),
        index("notification_job_pending_idx").on(t.status, t.nextAttemptAt),
        index("notification_job_reference_idx").on(t.referenceId),
    ],
).enableRLS()