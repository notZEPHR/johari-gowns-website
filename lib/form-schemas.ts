import {z} from "zod";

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
        .min(1, "Please choose a preferred date"),

    time: z
        .string()
        .min(1, "Please choose a preferred time"),

    notes: z
        .string()
        .trim()
        .max(1000, "Please keep your notes under 1,000 characters")
        .optional()
})