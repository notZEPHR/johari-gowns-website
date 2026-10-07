import {date, pgPolicy, pgTable, text, timestamp, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";

export const appointment = pgTable("appointment", {
    id: uuid().defaultRandom().primaryKey(),
    firstName: text().notNull(),
    lastName: text().notNull(),
    email: text().notNull(),
    phone: text().notNull(),
    date: date().notNull(),
    time: text().notNull(),
    notes: text(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull().$onUpdate(() => new Date()),
},
    (t) => [
        uniqueIndex("idx_appointment_date_time").on(t.date, t.time),

        pgPolicy("Allow public inserts", {
            for: "insert",
            to: "anon",
            withCheck: sql`TRUE`
        })
    ]).enableRLS();