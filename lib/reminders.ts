import {db} from "@/drizzle";
import {appointmentReminder} from "@/drizzle/schema/appointment-reminder-schema";

export const REMINDER_LEAD_MS = 24 * 60 * 60 * 1000;
export const MIN_SEND_LEAD_MS = 2 * 60 * 60 * 1000;
const TZ_OFFSET = "+03:00";

const parseTime = (time: string): {h: number; m: number} => {
    const match = time.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i);
    if (!match) throw new Error(`unrecognised time format: "${time}"`)

    let h = Number(match[1]);
    let m = Number(match[2]);
    const meridiem = match[3]?.toUpperCase();

    if (meridiem) {
        if (h < 1 || h > 12) throw new Error(`Invalid 12-hour time: "${time}"`);
        h = meridiem === "AM" ? h % 12 : (h % 12) + 12;
    }
    if (h > 23 || m > 59) throw new Error(`Invalid time: "${time}"`);
    return {h, m};
}

export const appointmentStartsAt = (date: string, time: string): Date => {
    const {h, m} = parseTime(time);
    const hh = String(h).padStart(2, "0");
    const mm = String(m).padStart(2, "0");
    const startsAt = new Date(`${date}T${hh}:${mm}:00${TZ_OFFSET}`);
    if (Number.isNaN(startsAt.getTime())) throw new Error(`Invalid date: "${date}"`);
    return startsAt;
}

export const scheduleAppointmentReminder = async (params: { appointmentId: string; date: string; time: string }) => {
    try {
        const startsAt = appointmentStartsAt(params.date, params.time);
        const scheduledFor = new Date(startsAt.getTime() - REMINDER_LEAD_MS);
        const tooLate = scheduledFor.getTime() < Date.now();

        await db
            .insert(appointmentReminder)
            .values({
                appointmentId: params.appointmentId,
                appointmentStartsAt: startsAt,
                scheduledFor,
                status: tooLate ? "skipped" : "pending",
                skipReason: tooLate ? "booked_too_late" : null,
            })
            .onConflictDoNothing()
    } catch (err) {
        console.error("Failed to schedule reminder", params.appointmentId, err);
    }
}