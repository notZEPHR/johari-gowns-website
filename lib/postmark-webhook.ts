import {NextRequest} from "next/server";
import {timingSafeEqual} from "node:crypto";

export const isAuthorized = (req: NextRequest)=> {
    const header = req.headers.get("authorization") ?? "";
    const expected = "Basic " + Buffer.from(`${process.env.POSTMARK_WEBHOOK_USER}:${process.env.POSTMARK_WEBHOOK_PASSWORD}`).toString("base64");

    const a = Buffer.from(header);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b)
}