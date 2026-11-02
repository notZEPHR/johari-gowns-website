import {NextRequest, NextResponse} from "next/server";
import {isAuthorized} from "@/lib/postmark-webhook";
import {normalizeEmail} from "@/lib/utils";
import {db} from "@/drizzle";
import {emailAddressStatus} from "@/drizzle/schema/email-address-status-schema";
import {sql} from "drizzle-orm";

export const POST = async (req: NextRequest) => {
    if (!isAuthorized(req)) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    let event: any
    try {
        event = await req.json();

        switch (event.RecordType) {
            case "SpamComplaint":
                await db
                    .insert(emailAddressStatus)
                    .values({
                        email: normalizeEmail(event.Email),
                        inactive: event.Inactive ?? true,
                        canActivate: event.CanActivate ?? false,
                        lastEventType: "SpamComplaint",
                        spamComplainedAt: new Date(event.BouncedAt),
                        changedAt: new Date(event.BouncedAt),
                    })
                    .onConflictDoUpdate({
                        target: emailAddressStatus.email,
                        set: {
                            inactive: event.Inactive ?? true,
                            canActivate: event.CanActivate ?? false,
                            lastEventType: "SpamComplaint",
                            spamComplainedAt: new Date(event.BouncedAt),
                            changedAt: new Date(event.BouncedAt),
                        },
                        setWhere: sql`${emailAddressStatus.changedAt} is null or ${emailAddressStatus.changedAt} <= ${new Date(event.BouncedAt).toISOString()}::timestamptz`,
                    });
                break;
            case "SubscriptionChange":
                await db
                    .insert(emailAddressStatus)
                    .values({
                        email: normalizeEmail(event.Recipient),
                        suppressed: event.SuppressSending ?? false,
                        suppressionReason: event.SuppressionReason ?? null,
                        lastEventType: "SubscriptionChange",
                        changedAt: new Date(event.ChangedAt),
                    })
                    .onConflictDoUpdate({
                        target: emailAddressStatus.email,
                        set: {
                            suppressed: event.SuppressSending ?? false,
                            suppressionReason: event.SuppressionReason ?? null,
                            lastEventType: "SubscriptionChange",
                            changedAt: new Date(event.ChangedAt),
                        },
                        setWhere: sql`${emailAddressStatus.changedAt} is null or ${emailAddressStatus.changedAt} <= ${new Date(event.ChangedAt).toISOString()}::timestamptz`,
                    });
                break;
            default:
                break;
        }

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Postmark addresses webhook failed", err, JSON.stringify(event));
        return new NextResponse("Error", { status: 500 });
    }
}