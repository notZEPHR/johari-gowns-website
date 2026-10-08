import {Appointment, ContactMessage} from "@/types/utils";
import {db} from "@/drizzle";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {contactMessage} from "@/drizzle/schema/contact-message-schema";

export const insertAppointment = async (values: Omit<Appointment, "id">) => {
    const [appointmentRow] = await db
        .insert(appointment)
        .values(values)
        .returning({ id: appointment.id })

    if (!appointmentRow) throw new Error("Failed to create appointment");
}

export const insertContactMessage = async (values: Omit<ContactMessage, "id">) => {
    const [contactMessageRow] = await db
        .insert(contactMessage)
        .values(values)
        .returning({ id: contactMessage.id })

    if (!contactMessageRow) throw new Error("Failed to create contact message");
}