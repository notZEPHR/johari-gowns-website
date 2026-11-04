import twilio from "twilio";
import {NextResponse} from "next/server";
import {db} from "@/drizzle";
import {smsMessage} from "@/drizzle/schema/sms-message-schema";
import {SQL, sql} from "drizzle-orm";

const statusRank = (s: SQL) => sql`(case ${s}
    when 'accepted' then 0 when 'scheduled' then 0
    when 'queued' then 1 when 'sending' then 2
    when 'sent' then 3 else 4 end)`

export const POST = async (req: Request) => {
    const signature = req.headers.get('x-twilio-signature') ?? "";
    const form = await req.formData();
    const params = Object.fromEntries(
        [...form.entries()].map(([k, v]) => [k, String(v)])
    );

    const url = process.env.TWILIO_STATUS_CALLBACK_URL!;

    const valid = twilio.validateRequest(
        process.env.TWILIO_PRIMARY_AUTH_TOKEN!,
        signature,
        url,
        params
    );

    if (!valid) return new Response("Forbidden", { status: 403 });

    try {
        const { MessageSid, MessageStatus, To, From, MessagingServiceSid, ErrorCode } = params;
        if (!MessageSid || !MessageStatus || !To) {
            return new Response(null, { status: 200 });
        }

        const errorCode = ErrorCode && !Number.isNaN(Number(ErrorCode)) ? Number(ErrorCode) : null;
        const now = new Date();
        const deliveredAt = new Set(["delivered"]).has(MessageStatus) ? now : undefined;
        const failedAt = new Set(["failed", "undelivered"]).has(MessageStatus) ? now : undefined;

        await db
            .insert(smsMessage)
            .values({
                messageSid: MessageSid,
                recipient: To,
                sender: From || null,
                messagingServiceSid: MessagingServiceSid || null,
                status: MessageStatus,
                errorCode,
                deliveredAt,
                failedAt,
            })
            .onConflictDoUpdate({
                target: smsMessage.messageSid,
                set: {
                    status: MessageStatus,
                    errorCode,
                    sender: From || undefined,
                    deliveredAt,
                    failedAt,
                },
                setWhere: sql`${statusRank(sql`${smsMessage.status}`)} < ${statusRank(sql`${MessageStatus}::text`)}`,
            });
        return new NextResponse(null, { status: 200 });
    } catch (err) {
        console.error("Twilio status webhook failed", err, JSON.stringify(params));
        return new NextResponse("Error", { status: 500 });
    }
};

