import {endOfMonth, format, startOfMonth} from "date-fns";
import {db} from "@/drizzle";
import {appointmentAvailability} from "@/drizzle/schema/appointment-availability";
import {and, eq, gte, lte} from "drizzle-orm";
import {businessHours} from "@/drizzle/schema/business-hours-schema";
import {BusinessHours} from "@/types/utils";

export const fetchBookedCountsForMonth = async (month: string) => {
    const start = format(startOfMonth(month), "yyyy-MM-dd")
    const end = format(endOfMonth(month), "yyyy-MM-dd")

    const results = await db
        .select({ date: appointmentAvailability.date })
        .from(appointmentAvailability)
        .where(
            and(
                gte(appointmentAvailability.date, start),
                lte(appointmentAvailability.date, end)
            )
        )

    return (results ?? []).reduce<Record<string, number>>((acc, row) => {
        acc[row.date] = (acc[row.date] ?? 0) + 1
        return acc
    }, {})
}

export const fetchBusinessHours = async (): Promise<BusinessHours[]> => {
    return await db
        .select({
            dayOfWeek: businessHours.dayOfWeek,
            timeSlot: businessHours.timeSlot
        })
        .from(businessHours)
        .where(eq(businessHours.isActive, true))
        .orderBy(businessHours.timeSlot)
}

export const fetchBookedTimesForDate = async (date?: string)=> {
    const results = await db
        .select({ time: appointmentAvailability.time })
        .from(appointmentAvailability)
        .where(eq(appointmentAvailability.date, date!))

    return results.map((r) => r.time)
}