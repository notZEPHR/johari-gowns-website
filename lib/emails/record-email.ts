import {db} from "@/drizzle";
import {emailMessage} from "@/drizzle/schema/email-message-schema";
import {normalizeEmail} from "@/lib/utils";

type RecordEmailParams = {
    result: PromiseSettledResult<any>;
    recipient: string;
    emailType: "appointment_customer" | "appointment_admin" | "contact_customer" | "contact_admin";
    appointmentId?: string;
    contactMessageId?: string;
};

export const recordEmail = async ({ result, recipient, emailType, appointmentId, contactMessageId }: RecordEmailParams) => {
    if (result.status !== "fulfilled" || !result.value?.emailId) return;

    try {
        await db
            .insert(emailMessage)
            .values({
                messageId: result.value.emailId,
                recipient: normalizeEmail(recipient),
                status: "sent",
                emailType,
                appointmentId,
                contactMessageId
            })
            .onConflictDoUpdate({
                target: [emailMessage.messageId, emailMessage.recipient],
                set: { emailType, appointmentId, contactMessageId }
            });
    } catch (err) {
        console.error("Failed to record email", err);
    }
}

export const emailResult = (r: PromiseSettledResult<any>) =>
    r.status === "fulfilled"
        ? { id: r.value.emailId, error: r.value.emailErrorCode }
        : { id: null, error: r.reason?.message ?? "Unknown error" };