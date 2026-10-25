import { sendEmail } from "./send-email";
import {
    brand,
    button,
    detailsCard,
    emailLayout,
    fullName,
    heading,
    multiline,
    oneLine,
    paragraph,
} from "./email-layout";

interface ContactMessageConfirmationEmailData {
    contact: {
        firstName: string;
        lastName: string;
        email: string;
        phone?: string | null;
        subject?: string | null;
        message: string;
    };
}

export const sendContactMessageConfirmationEmail = async ({
                                                              contact,
                                                          }: ContactMessageConfirmationEmailData) => {
    const firstName = oneLine(contact.firstName) || "there";
    const name = fullName(contact.firstName, contact.lastName);
    const subjectLine = oneLine(contact.subject);

    const websiteUrl = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/+$/, "");

    const customerFooter = `
        <p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 12px; line-height: 1.6; text-align: center;">
            Johari Gowns · Private bridal fittings.
            <br />
            Thank you for getting in touch with us.
        </p>
    `;

    const html = emailLayout({
        preheader:
            "Thank you for contacting Johari Gowns. We've received your message and will be in touch soon.",
        footer: customerFooter,
        content: `
            ${heading("Thank you for reaching out")}

            ${paragraph(`Dear ${firstName},`)}

            ${paragraph(
            "Thank you for contacting Johari Gowns. We've successfully received your message, and our team will review it and get back to you as soon as possible."
        )}

            ${paragraph(
            "We appreciate your interest in Johari Gowns and look forward to assisting you on your bridal journey."
        )}

            ${
            subjectLine
                ? detailsCard([
                    {
                        label: "Subject",
                        value: subjectLine,
                    },
                ])
                : ""
        }

            <p style="color: ${brand.muted}; font-family: Arial, sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 2px; margin: 24px 0 10px;">
                Your message
            </p>

            <div style="background-color: ${brand.page}; border-left: 3px solid ${brand.accent}; border-radius: 4px; padding: 18px 22px; margin-bottom: 28px; color: ${brand.ink}; font-family: Arial, sans-serif; font-size: 14px; line-height: 1.7;">
                ${multiline(contact.message)}
            </div>

            ${
            websiteUrl
                ? button(websiteUrl, "Visit Johari Gowns")
                : ""
        }
        `,
    });

    const text = [
        `Dear ${firstName},`,
        "",
        "Thank you for contacting Johari Gowns.",
        "We've successfully received your message, and our team will review it and get back to you as soon as possible.",
        "",
        "We appreciate your interest in Johari Gowns and look forward to assisting you on your bridal journey.",
        ...(subjectLine ? ["", `Subject: ${subjectLine}`] : []),
        "",
        "Your message:",
        contact.message,
        ...(websiteUrl ? ["", `Visit our website: ${websiteUrl}`] : []),
        "",
        "Johari Gowns",
        "Private bridal fittings.",
    ].join("\n");

    const response = await sendEmail({
        from: `Johari Gowns <${process.env.POSTMARK_CONTACT_EMAIL!}>`,
        to: contact.email,
        replyTo: process.env.POSTMARK_CONTACT_EMAIL!,
        subject: "We've received your message",
        html,
        text,
    });

    return {
        emailId: response.MessageID,
        emailErrorCode: response.ErrorCode,
    };
};