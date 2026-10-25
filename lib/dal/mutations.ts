import {Appointment, ContactMessage, MessageSubject, SmsNotification} from "@/types/utils";
import {db} from "@/drizzle";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {contactMessage} from "@/drizzle/schema/contact-message-schema";
import {createMessage} from "@/lib/sms/send-appointment-notification-sms";
import {sendAppointmentApprovedEmail} from "@/lib/emails/send-appointment-approval-email";
import {sendAppointmentNotificationEmail} from "@/lib/emails/send-appointment-notification-email";
import {sendContactMessageEmail} from "@/lib/emails/send-contact-message-email";
import {sendContactMessageConfirmationEmail} from "@/lib/emails/send-contact-message-confirmation-email";

type newAppointment = typeof appointment.$inferInsert;
type newContactMessage = typeof contactMessage.$inferInsert;

export const insertAppointment = async (values: Omit<Appointment, "id">) => {
    const [appointmentRow] = await db
        .insert(appointment)
        .values(values)
        .returning({ id: appointment.id })

    if (!appointmentRow) throw new Error("Failed to create appointment");

    const newAppointment: newAppointment = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        date: values.date,
        time: values.time,
        notes: values.notes
    };

    const userAppointmentEmailConfirmation = await sendAppointmentApprovedEmail({appointment: newAppointment})
    const adminAppointmentEmailNotification = await sendAppointmentNotificationEmail({appointment: newAppointment})

    // const message: SmsNotification = {
    //     body: "A new appointment has been booked. Check your email for more details",
    //     from: process.env.TWILIO_PHONE_NUMBER!,
    //     to: process.env.TWILIO_ADMIN_PHONE_NUMBER!
    // }
    //
    // const notification = await createMessage(message)

    return {
        appointmentId: appointmentRow.id,
        confirmationEmail: {
            id: userAppointmentEmailConfirmation.emailId,
            error: userAppointmentEmailConfirmation.emailErrorCode,
        },
        notificationEmail: {
            id: adminAppointmentEmailNotification.emailId,
            error: adminAppointmentEmailNotification.emailErrorCode,
        },
        // smsNotification: {
        //     sid: notification.sid,
        //     status: notification.status,
        //     errorMessage: notification.errorMessage,
        //     errorCode: notification.errorCode,
        // }
    };
}

export const insertContactMessage = async (values: Omit<ContactMessage, "id">) => {
    const [contactMessageRow] = await db
        .insert(contactMessage)
        .values(values)
        .returning({ id: contactMessage.id })

    if (!contactMessageRow) throw new Error("Failed to create contact message");

    const contact: newContactMessage = {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        subject: values.subject,
        message: values.message
    };

    const userContactMessageEmailNotification = await sendContactMessageConfirmationEmail({contact})
    const adminContactMessageEmailNotification = await sendContactMessageEmail({contact})

    // const message: SmsNotification = {
    //     body: "You have a new message from your website. Check your email for more details",
    //     from: process.env.TWILIO_PHONE_NUMBER!,
    //     to: process.env.TWILIO_ADMIN_PHONE_NUMBER!
    // }
    //
    // const notification = await createMessage(message)

    return {
        contactMessageId: contactMessageRow.id,
        emailNotification: {
            id: adminContactMessageEmailNotification.emailId,
            error: adminContactMessageEmailNotification.emailErrorCode,
        },
        userEmailNotification: {
            id: userContactMessageEmailNotification.emailId,
            error: userContactMessageEmailNotification.emailErrorCode,
        },
        // smsNotification: {
        //     sid: notification.sid,
        //     status: notification.status,
        //     errorMessage: notification.errorMessage,
        //     errorCode: notification.errorCode,
        // }
    }
}