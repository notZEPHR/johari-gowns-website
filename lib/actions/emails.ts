'use server'

import {sendAppointmentApprovedEmail} from "@/lib/emails/send-appointment-approval-email";
import {sendAppointmentNotificationEmail} from "@/lib/emails/send-appointment-notification-email";
import {sendContactMessageEmail} from "@/lib/emails/send-contact-message-email";
import {Appointment, ContactMessage} from "@/types/utils";
import {sendContactMessageConfirmationEmail} from "@/lib/emails/send-contact-message-confirmation-email";


export const appointmentEmail = async (appointment: Omit<Appointment, "id">) => {
    const response = await sendAppointmentApprovedEmail({appointment})
    console.log({response})
}

export const getEmailDetails = async (messageId: string) => {
    const res = await fetch(
        `https://api.postmarkapp.com/messages/outbound/opens/${messageId}?count=10&offset=0`,
        {
            headers: {
                Accept: "application/json",
                "X-Postmark-Server-Token": process.env.POSTMARK_SERVER_TOKEN!
            },
        }
    )

    if (!res.ok) {
        throw new Error(`Postmark error ${res.status}: ${await res.text()}`);
    }

    await res.json()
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