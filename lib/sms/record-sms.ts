import {db} from "@/drizzle";
import {smsMessage} from "@/drizzle/schema/sms-message-schema";
import {SmsType} from "@/types/utils";

type RecordSmsParams = {
    result: PromiseSettledResult<any>;
    smsType: SmsType;
    contentVariables?: Record<string, string>;
    contentSid?: string;
    appointmentId?: string;
    contactMessageId?: string;
    attempt?: number;
    retryOfId?: string;
};

export const recordSms = async ({ result, smsType, contentVariables ,contentSid, appointmentId, contactMessageId, attempt = 1, retryOfId }: RecordSmsParams) => {
    if (result.status !== "fulfilled" || !result.value?.sid) {
        if (result.status === "rejected") console.error("SMS send failed", smsType, result.reason);
        return;
    }
    const m = result.value;

    try {
        await db
            .insert(smsMessage)
            .values({
                messageSid: m.sid,
                messagingServiceSid: m.messagingServiceSid,
                recipient: m.to,
                sender: m.from ?? null,
                numSegments: m.numSegments ? Number(m.numSegments) : null,
                status: m.status,
                errorCode: m.errorCode ?? null,
                errorMessage: m.errorMessage ?? null,
                smsType,
                contentVariables,
                contentSid,
                appointmentId,
                contactMessageId,
                attempt,
                retryOfId,
                sentAt: m.dateSent ?? null,
                twilioCreatedAt: m.dateCreated ?? null,
            })
            .onConflictDoUpdate({
                target: smsMessage.messageSid,
                set: { smsType, contentSid, appointmentId, contactMessageId, attempt, retryOfId },
            });
    } catch (err) {
        console.error("Failed to record SMS", err);
    }
}