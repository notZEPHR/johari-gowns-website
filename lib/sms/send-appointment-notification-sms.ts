import twilio from "twilio";
import {SmsNotification} from "@/types/utils";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const apiKey = process.env.TWILIO_API_KEY;
const apiSecret = process.env.TWILIO_API_SECRET;

const client = twilio(apiKey, apiSecret, { accountSid: accountSid })

export const createMessage = async (message: SmsNotification) => {
    return client.messages.create({
        ...message,
        contentVariables: JSON.stringify(message.contentVariables)
    })
}