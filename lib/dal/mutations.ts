import {Appointment, ContactMessage, MessageSubject, SmsNotification} from "@/types/utils";
import {db} from "@/drizzle";
import {appointment} from "@/drizzle/schema/appointment-schema";
import {contactMessage} from "@/drizzle/schema/contact-message-schema";
import {createMessage} from "@/lib/sms/send-appointment-notification-sms";
import {sendAppointmentApprovedEmail} from "@/lib/emails/send-appointment-approval-email";
import {sendAppointmentNotificationEmail} from "@/lib/emails/send-appointment-notification-email";
import {sendContactMessageEmail} from "@/lib/emails/send-contact-message-email";
import {sendContactMessageConfirmationEmail} from "@/lib/emails/send-contact-message-confirmation-email";
import {sendSmsNotification} from "@/lib/actions/sms-notifications";
import {emailResult, recordEmail} from "@/lib/emails/record-email";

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

    const recipients: SmsNotification[] = [
        {
            contentSid: process.env.TWILIO_APPOINTMENT_CONFIRMATION_CLIENT_TEMPLATE!,
            contentVariables: {"1": newAppointment.firstName},
            messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_ID!,
            to: newAppointment.phone
        },
        {
            contentSid: process.env.TWILIO_APPOINTMENT_CONFIRMATION_ADMIN_TEMPLATE!,
            messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_ID!,
            to: process.env.TWILIO_ADMIN_PHONE_NUMBER!
        }
    ]

    const [clientEmail, adminEmail, ...smsResults] = await Promise.allSettled([
        sendAppointmentApprovedEmail({appointment: newAppointment}),
        sendAppointmentNotificationEmail({appointment: newAppointment}),
        ...recipients.map(recipient => sendSmsNotification(recipient))
    ])

    await Promise.all([
        recordEmail({
            result: clientEmail,
            recipient: values.email,
            emailType: "appointment_customer",
            appointmentId: appointmentRow.id,
        }),
        recordEmail({
            result: adminEmail,
            recipient: process.env.POSTMARK_ADMIN_EMAIL!,
            emailType: "appointment_admin",
            appointmentId: appointmentRow.id,
        }),
    ]);

    // const smsResult = (r: PromiseSettledResult<any>, to: string) =>
    //     r.status === "fulfilled"
    //         ? {
    //             to,
    //             sid: r.value.sid,
    //             status: r.value.status,
    //             errorMessage: r.value.errorMessage ?? null,
    //             errorCode: r.value.errorCode ?? null,
    //         }
    //         : {
    //             to,
    //             sid: null,
    //             status: "failed",
    //             errorMessage: r.reason?.message ?? "Unknown error",
    //             errorCode: r.reason?.code ?? null,
    //         };

    return {
        appointmentId: appointmentRow.id,
        confirmationEmail: emailResult(clientEmail),
        notificationEmail: emailResult(adminEmail),
        // smsNotification: smsResults.map((r, i) => smsResult(r, recipients[i].to))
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

    const message: SmsNotification = {
        contentSid: process.env.TWILIO_CONTACT_MESSAGE_NOTIFICATION_ADMIN_TEMPLATE!,
        messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_ID!,
        to: process.env.TWILIO_ADMIN_PHONE_NUMBER!
    }

    const [clientEmail, adminEmail, smsResults] = await Promise.allSettled([
        sendContactMessageConfirmationEmail({contact}),
        sendContactMessageEmail({contact}),
        sendSmsNotification(message)
    ])

    await Promise.all([
        recordEmail({
            result: clientEmail,
            recipient: values.email,
            emailType: "contact_customer",
            appointmentId: contactMessageRow.id,
        }),
        recordEmail({
            result: adminEmail,
            recipient: process.env.POSTMARK_ADMIN_EMAIL!,
            emailType: "contact_admin",
            appointmentId: contactMessageRow.id,
        }),
    ]);

    // const smsResult = (r: PromiseSettledResult<any>) =>
    //     r.status === "fulfilled"
    //         ? {
    //             sid: r.value.sid,
    //             status: r.value.status,
    //             errorMessage: r.value.errorMessage ?? null,
    //             errorCode: r.value.errorCode ?? null,
    //         }
    //         : {
    //             sid: null,
    //             status: "failed",
    //             errorMessage: r.reason?.message ?? "Unknown error",
    //             errorCode: r.reason?.code ?? null,
    //         };

    return {
        contactMessageId: contactMessageRow.id,
        emailNotification: emailResult(adminEmail),
        userEmailNotification: emailResult(clientEmail),
        // smsNotification: smsResult(smsResults)
    }
}