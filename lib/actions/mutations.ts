'use server'

import {Appointment, ContactMessage} from "@/types/utils";
import {insertAppointment, insertContactMessage} from "@/lib/dal/mutations";
import {normalizePhoneNumber} from "@/lib/utils";

export const createAppointment = async (values: Omit<Appointment, "id">) => {
    try {
        const payload = {
            ...values,
            phone: normalizePhoneNumber(values.phone),
        }

        const appointmentId = await insertAppointment(payload)

        if (appointmentId) {
            return appointmentId
        }

    } catch (e) {
        console.error("Failed to create appointment", e);
        throw e
    }
}

export const sendContactMessage = async (values: Omit<ContactMessage, "id">) => {
    try {
        const payload = {
            ...values,
            phone: values.phone ? normalizePhoneNumber(values.phone) : null,
        }

        return insertContactMessage(payload)
    } catch (e) {
        console.error("Failed to send message", e);
        throw e
    }
}