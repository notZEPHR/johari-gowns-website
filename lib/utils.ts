import {BusinessHours} from "@/types/utils";
import {addDays, addMonths, endOfMonth, isAfter, isBefore, isValid, parse, startOfDay, startOfMonth, subDays} from "date-fns";
import {BOOKING_WINDOW_MONTHS, DATE_FORMAT} from "@/constants/utils";

export { cn } from "cn"

export const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 10);
    const len = digits.length;

    if (len === 0) return "";
    if (len < 3) return `(${digits}`;
    if (len < 6) return `(${digits.slice(0, 3)})-${digits.slice(3)}`;

    return `(${digits.slice(0, 3)})-${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export const normalizePhoneNumber = (value: string) => {
    return value.replace(/\D/g, "");
}

export const normalizeEmail = (value: string) => {
    return value.toLowerCase().trim();
}

export const slotsForDate = (date: Date, businessHours: BusinessHours[]) => {
    const dow = date.getDay()
    return businessHours
        .filter((h) => h.dayOfWeek === dow)
        .map((h) => ({ value: h.timeSlot.slice(0, 5), label: formatTimeLabel(h.timeSlot)}))
}

export const capacityForDate = (date: Date, businessHours: BusinessHours[]) => {
    return slotsForDate(date, businessHours).length
}

const formatTimeLabel = (time: string) => {
    const [h, m] = time.split(":").map(Number);
    const period = h >= 12 ? "PM" : "AM";
    const hour12 = h % 12 === 0 ? 12 : h % 12;
    return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}

export const parseDate = (v?: string) => (v ? parse(v, DATE_FORMAT, new Date()) : undefined)

export const parseDateString = (v: string) => parse(v, DATE_FORMAT, new Date());

/**
 * Rolling booking window: the current month plus the next
 * (BOOKING_WINDOW_MONTHS - 1) months, e.g. Nov -> Nov, Dec, Jan.
 */
export const getBookingWindow = (now: Date = new Date()) => {
    const start = startOfMonth(now);
    const endMonth = startOfMonth(addMonths(now, BOOKING_WINDOW_MONTHS - 1));
    return { start, endMonth, lastBookableDay: endOfMonth(endMonth) };
}

/**
 * Checks a "yyyy-MM-dd" string falls between today and the last bookable day.
 * `graceDays` widens both ends to absorb client/server timezone differences.
 */
export const isWithinBookingWindow = (value: string, graceDays = 0, now: Date = new Date()) => {
    const date = parseDateString(value);
    if (!isValid(date)) return false;

    const earliest = startOfDay(subDays(now, graceDays));
    const { lastBookableDay } = getBookingWindow(addDays(now, graceDays));

    return !isBefore(date, earliest) && !isAfter(date, lastBookableDay);
}