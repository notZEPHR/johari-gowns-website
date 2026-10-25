import { sendEmail } from "./send-email";
import {
    adminFooter,
    button,
    detailsCard,
    emailLayout,
    fullName,
    heading, oneLine,
    paragraph,
} from "./email-layout";

interface AppointmentNotificationEmailData {
    appointment: {
        firstName: string;
        lastName: string;
        email: string;
        phone?: string | null;
        /** Already formatted for display, e.g. "Saturday, 18 October 2026" */
        date: string;
        /** Already formatted for display, e.g. "10:00 AM - 11:30 AM" */
        time: string;
        notes?: string | null;
    };
}

export const sendAppointmentNotificationEmail = async ({
                                                           appointment,
                                                       }: AppointmentNotificationEmailData) => {
    const name = fullName(appointment.firstName, appointment.lastName);

    const html = emailLayout({
        preheader: `${name} booked ${appointment.date} at ${appointment.time}.`,
        footer: adminFooter,
        content: `
      ${heading("New appointment booked")}
      ${paragraph("A customer just booked an appointment. It was approved automatically.")}

      ${detailsCard([
            { label: "Name", value: name },
            {
                label: "Email",
                value: appointment.email,
                href: `mailto:${appointment.email}`,
            },
            ...(appointment.phone
                ? [
                    {
                        label: "Phone",
                        value: appointment.phone,
                        href: `tel:${appointment.phone.replace(/[^\d+]/g, "")}`,
                    },
                ]
                : []),
            { label: "Date", value: appointment.date },
            { label: "Time", value: appointment.time },
            { label: "Notes", value: appointment.notes?.trim() || "None" },
        ])}
    `,
    });

    const text = [
        `New appointment booked (approved automatically).`,
        ``,
        `Name: ${name}`,
        `Email: ${appointment.email}`,
        ...(appointment.phone ? [`Phone: ${appointment.phone}`] : []),
        `Date: ${appointment.date}`,
        `Time: ${appointment.time}`,
        `Notes: ${appointment.notes?.trim() || "None"}`,
        ``,
    ].join("\n");

    const response = await sendEmail({
        from: `Johari Gowns <${process.env.POSTMARK_APPOINTMENT_EMAIL!}>`,
        to: process.env.POSTMARK_ADMIN_EMAIL!,
        replyTo: process.env.POSTMARK_APPOINTMENT_EMAIL!,
        subject: `New appointment: ${name}, ${appointment.date}`,
        html,
        text,
    });

    return {
        emailId: response.MessageID,
        emailErrorCode: response.ErrorCode,
    }
};