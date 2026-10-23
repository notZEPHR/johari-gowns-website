'use server'

import {sendAppointmentApprovedEmail} from "@/lib/emails/send-appointment-approval-email";
import {sendAppointmentNotificationEmail} from "@/lib/emails/send-appointment-notification-email";
import {sendContactMessageEmail} from "@/lib/emails/send-contact-message-email";
import {Appointment, ContactMessage} from "@/types/utils";
import {sendContactMessageConfirmationEmail} from "@/lib/emails/send-contact-message-confirmation-email";


export const appointmentEmail = async (appointment: Omit<Appointment, "id">) => {
    await sendAppointmentApprovedEmail({appointment})
}

export const appointmentNotificationEmail = async (appointment: Omit<Appointment, "id">) => {
    await sendAppointmentNotificationEmail({appointment})
}

export const contactMessageEmail = async (contact: Omit<ContactMessage, "id">) => {
    await sendContactMessageEmail({contact})
}

export const contactMessageConfirmationEmail = async (contact: Omit<ContactMessage, "id">) => {
    await sendContactMessageConfirmationEmail({contact})
}