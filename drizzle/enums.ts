import {pgEnum} from "drizzle-orm/pg-core";

export const appointmentStatus = pgEnum("appointment_status", ["pending", "confirmed", "cancelled"])