import {z} from "zod";
import {isWithinBookingWindow} from "@/lib/utils";
import {BOOKING_WINDOW_MONTHS} from "@/constants/utils";

export const AppointmentSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(1, "Please enter your first name")
        .max(50, "First name is too long"),

    lastName: z
        .string()
        .trim()
        .min(1, "Please enter your last name")
        .max(50, "Last name is too long"),

    email: z.email("Invalid email address"),

    phone: z
        .string()
        .trim()
        .length(14, "Please enter your phone number"),

    date: z
        .string()
        .min(1, "Please choose a preferred date")
        .refine((v) => isWithinBookingWindow(v), `Please choose a date within the next ${BOOKING_WINDOW_MONTHS} months`),

    time: z
        .string()
        .min(1, "Please choose a preferred time"),

    notes: z
        .string()
        .trim()
        .max(1000, "Please keep your notes under 1,000 characters")
        .optional(),

    marketingSmsConsent: z.boolean().default(false),

    termsConsent: z.boolean().default(false),
})


export const ContactSchema = z.object({
    firstName: z
        .string()
        .min(1, "First name is required.")
        .max(50, "First name is too long."),

    lastName: z
        .string()
        .min(1, "Last name is required.")
        .max(50, "Last name is too long."),

    email: z
        .email("Please enter a valid email address."),

    phone: z
        .string()
        .max(14, "Phone number is too long.")
        .optional()
        .or(z.literal("")),

    subject: z.enum([
    "collections",
    "appointment",
    "gown",
    "general",
    "other",
]),

    message: z
        .string()
        .min(10, "Please enter at least 10 characters.")
        .max(2000, "Message is too long."),

    marketingSmsConsent: z.boolean().default(false),

    termsConsent: z.boolean().default(false),
});