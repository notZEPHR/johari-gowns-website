import {pgView} from "drizzle-orm/pg-core";
import {appointment} from "@/drizzle/schema/appointment-schema";

export const appointmentAvailability = pgView(
    "appointment_availability",
).as((db) => db.select({ date: appointment.date, time: appointment.time}).from(appointment));