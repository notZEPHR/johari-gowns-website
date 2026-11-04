'use server'

import {createMessage} from "@/lib/sms/send-appointment-notification-sms";
import {SmsNotification} from "@/types/utils";

export const sendSmsNotification = async (message: SmsNotification) => {
    return await createMessage(message)
}