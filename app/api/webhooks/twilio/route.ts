import twilio from "twilio";
import {NextResponse} from "next/server";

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

    console.log("Twilio status:", params.MessageSid, params.MessageStatus, params.ErrorCode);

    return new NextResponse(null, { status: 200 });
};