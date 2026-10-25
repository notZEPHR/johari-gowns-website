import { sendEmail } from "./send-email";
import {
    adminFooter,
    brand,
    button,
    detailsCard,
    emailLayout,
    fullName,
    heading,
    multiline,
    oneLine,
    paragraph,
    truncate,
} from "./email-layout";

interface ContactMessageEmailData {
    contact: {
        firstName: string;
        lastName: string;
        email: string;
        phone?: string | null;
        subject?: string | null;
        message: string;
    };
}

export const sendContactMessageEmail = async ({
                                                  contact,
                                              }: ContactMessageEmailData) => {
    const name = fullName(contact.firstName, contact.lastName);
    const subjectLine = oneLine(contact.subject);
    const replySubject = `Re: ${subjectLine || "Your message to Johari Gowns"}`;
    const replyHref = `mailto:${contact.email}?subject=${encodeURIComponent(replySubject)}`;

    const html = emailLayout({
        preheader: truncate(oneLine(contact.message), 90),
        footer: adminFooter,
        content: `
      ${heading("New message from the website")}
      ${paragraph(`${name} sent a message through the contact page.`)}

      ${detailsCard([
            { label: "Name", value: name },
            {
                label: "Email",
                value: contact.email,
                href: `mailto:${contact.email}`,
            },
            ...(contact.phone
                ? [
                    {
                        label: "Phone",
                        value: contact.phone,
                        href: `tel:${contact.phone.replace(/[^\d+]/g, "")}`,
                    },
                ]
                : []),
            ...(subjectLine ? [{ label: "Subject", value: subjectLine }] : []),
        ])}

      <p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 0 0 10px 0;">Message</p>
      <div style="background-color: ${brand.page}; border-left: 3px solid ${brand.accent}; border-radius: 4px; padding: 18px 22px; margin-bottom: 28px; color: ${brand.ink}; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.7;">
        ${multiline(contact.message)}
      </div>

      ${button(replyHref, `Reply to ${oneLine(contact.firstName) || "sender"}`)}
    `,
    });

    const text = [
        `New message from the website contact page.`,
        ``,
        `Name: ${name}`,
        `Email: ${contact.email}`,
        ...(contact.phone ? [`Phone: ${contact.phone}`] : []),
        ...(subjectLine ? [`Subject: ${subjectLine}`] : []),
        ``,
        contact.message,
    ].join("\n");

    const response = await sendEmail({
        from: `Johari Gowns <${process.env.POSTMARK_CONTACT_EMAIL!}>`,
        to: process.env.POSTMARK_ADMIN_EMAIL!,
        replyTo: contact.email,
        subject: subjectLine
            ? `New message from ${name}: ${truncate(subjectLine, 60)}`
            : `New message from ${name}`,
        html,
        text,
    });

    return {
        emailId: response.MessageID,
        emailErrorCode: response.ErrorCode,
    }
};