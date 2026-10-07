import {Appointment} from "@/types/utils";
import {db} from "@/drizzle";
import {appointment} from "@/drizzle/schema/appointment-schema";

export const insertAppointment = async (values: Omit<Appointment, "id">) => {
    const [appointmentRow] = await db
        .insert(appointment)
        .values(values)
        .returning({ id: appointment.id })

    if (!appointmentRow) throw new Error("Failed to create appointment");
}