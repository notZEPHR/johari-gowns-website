import {NextRequest, NextResponse} from "next/server";
import {db} from "@/drizzle";
import {emailMessage} from "@/drizzle/schema/email-message-schema";
import {isAuthorized} from "@/lib/postmark-webhook";
import {normalizeEmail} from "@/lib/utils";
import {sql} from "drizzle-orm";
import {emailAddressStatus} from "@/drizzle/schema/email-address-status-schema";

const target = [emailMessage.messageId, emailMessage.recipient];

export const POST = async (req: NextRequest) => {
    if (!isAuthorized(req)) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    let event: any
    try {
        event = await req.json();

        switch (event.RecordType) {
            case "Delivery":
                const deliveredAt = new Date(event.DeliveredAt);

                await db
                    .insert(emailMessage)
                    .values({
                        messageId: event.MessageID,
                        recipient: normalizeEmail(event.Recipient),
                        status: "delivered",
                        deliveredAt,
                        details: event.Details
                    })
                    .onConflictDoUpdate({
                        target,
                        set: {
                            deliveredAt,
                            details: event.Details,
                            status: sql`case when ${emailMessage.status} in ('opened', 'bounced') then ${emailMessage.status} else 'delivered' end`,
                        },
                    });
                break;
            case "Open":
                const openedAt = new Date(event.ReceivedAt);

                await db
                    .insert(emailMessage)
                    .values({
                        messageId: event.MessageID,
                        recipient: normalizeEmail(event.Recipient),
                        status: "opened",
                        openedAt,
                    })
                    .onConflictDoUpdate({
                        target,
                        set: {
                            openedAt: sql`coalesce(${emailMessage.openedAt}, ${openedAt.toISOString()}::timestamptz)`,
                            status: sql`case when ${emailMessage.status} = 'bounced' then ${emailMessage.status} else 'opened' end`,
                        },
                    });
                break;
            case "Bounce":
                const bouncedAt = new Date(event.BouncedAt);

                await db
                    .insert(emailMessage)
                    .values({
                        messageId: event.MessageID,
                        recipient: normalizeEmail(event.Email),
                        sender: event.From,
                        status: "bounced",
                        typeCode: event.TypeCode,
                        type: event.Type,
                        description: event.Description,
                        details: event.Details,
                        bouncedAt,
                    })
                    .onConflictDoUpdate({
                        target,
                        set: {
                            sender: event.From,
                            status: "bounced",
                            typeCode: event.TypeCode,
                            type: event.Type,
                            description: event.Description,
                            details: event.Details,
                            bouncedAt,
                        },
                    });

                await db
                    .insert(emailAddressStatus)
                    .values({
                        email: normalizeEmail(event.Email),
                        inactive: event.Inactive ?? false,
                        canActivate: event.CanActivate ?? false,
                        lastEventType: "Bounce",
                        changedAt: bouncedAt,
                    })
                    .onConflictDoUpdate({
                        target: emailAddressStatus.email,
                        set: {
                            inactive: event.Inactive ?? false,
                            canActivate: event.CanActivate ?? false,
                            lastEventType: "Bounce",
                            changedAt: bouncedAt,
                        },
                        setWhere: sql`${emailAddressStatus.changedAt} is null or ${emailAddressStatus.changedAt} <= ${bouncedAt.toISOString()}::timestamptz`,
                    });
                break;
            default:
                break;
        }

        return NextResponse.json({ ok: true });
    } catch (err) {
        console.error("Postmark messages webhook failed", err, JSON.stringify(event));
        return new NextResponse("Error", { status: 500 });
    }
}