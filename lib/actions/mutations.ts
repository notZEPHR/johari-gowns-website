'use server'

import {Appointment} from "@/types/utils";
import {insertAppointment} from "@/lib/dal/mutations";
import {normalizePhoneNumber} from "@/lib/utils";

export const createAppointment = async (values: Omit<Appointment, "id">) => {
    try {
        const payload = {
            ...values,
            phone: normalizePhoneNumber(values.phone),
        }

        return insertAppointment(payload)
    } catch (e) {
        console.error("Failed to create appointment", e);
        throw e
    }
}