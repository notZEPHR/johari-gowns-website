import {pgEnum} from "drizzle-orm/pg-core";

export const messageSubject = pgEnum("message_subject", ["collections", "appointment", "gown", "general", "other"])
export const notificationChannel = pgEnum("notification_enum", ["email", "sms"])
export const notificationStatus = pgEnum("notification_status", ["pending", "processing", "sent", "failed"])
export const notificationType = pgEnum("notification_type", ["customer_appointment_confirmation", "admin_appointment_alert", "admin_contact_alert"])