import { sendEmail } from "./send-email";
import {
    bulletCard,
    customerFooter,
    detailsCard,
    emailLayout,
    heading,
    oneLine,
    paragraph,
} from "./email-layout";

interface AppointmentApprovedEmailData {
    appointment: {
        firstName: string;
        lastName: string;
        email: string;
        date: string;
        time: string;
        notes?: string | null;
    };
}

export const sendAppointmentApprovedEmail = async ({
                                                       appointment,
                                                   }: AppointmentApprovedEmailData) => {
    const first = oneLine(appointment.firstName) || "there";

    const html = emailLayout({
        preheader: `Your appointment on ${appointment.date} at ${appointment.time} is approved.`,
        footer: customerFooter,
        content: `
      ${heading(`Your appointment is approved, ${first}!`)}
      ${paragraph("We can't wait to meet you. Here are the details of your appointment.")}

      ${detailsCard([
            { label: "Date", value: appointment.date },
            { label: "Time", value: appointment.time },
            ...(appointment.notes
                ? [{ label: "Your notes", value: appointment.notes }]
                : []),
        ])}

      ${bulletCard("Good to know", [
            "Your booking is already confirmed, there's nothing else you need to do.",
            "Need to reschedule? Just reply to this email and we'll help.",
            "Bring along any inspiration photos you love.",
        ])}
    `,
    });

    const text = [
        `Hi ${first},`,
        ``,
        `Your Johari Gowns appointment is approved. We can't wait to meet you.`,
        ``,
        `Date: ${appointment.date}`,
        `Time: ${appointment.time}`,
        ...(appointment.notes ? [`Your notes: ${appointment.notes}`] : []),
        ``,
        `Your booking is already confirmed, there's nothing else you need to do.`,
        `Need to reschedule? Just reply to this email and we'll help.`,
        ``,
        `Warm regards,`,
        `The Johari Gowns Team`,
    ].join("\n");

    const response = await sendEmail({
        from: `Johari Gowns <${process.env.POSTMARK_APPOINTMENT_EMAIL!}>`,
        to: appointment.email,
        replyTo: process.env.POSTMARK_APPOINTMENT_EMAIL!,
        subject: "Your Johari Gowns appointment is approved",
        html,
        text,
    });

    return {
        emailId: response.MessageID,
        emailErrorCode: response.ErrorCode,
    }
};