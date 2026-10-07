import {check, boolean, pgPolicy, pgTable, smallint, time, timestamp, unique, uniqueIndex, uuid} from "drizzle-orm/pg-core";
import {sql} from "drizzle-orm";

export const businessHours = pgTable("business_hours", {
    id: uuid().primaryKey().defaultRandom(),
    dayOfWeek: smallint("day_of_week").notNull(),
    timeSlot: time("time_slot").notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow().$onUpdate(() => new Date()),
},
    (t) => [
        check("business_hours_day_of_week_check", sql`${t.dayOfWeek} BETWEEN 0 AND 6`),

        uniqueIndex("uniq_business_hours_day_time").on(t.dayOfWeek, t.timeSlot),

        pgPolicy("anyone can view business hours", {
            for: "select",
            to: ["anon", "authenticated"],
            using: sql`TRUE`,
        })
    ]).enableRLS();