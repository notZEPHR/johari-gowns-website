import {pgEnum} from "drizzle-orm/pg-core";

export const messageSubject = pgEnum("message_subject", ["collections", "appointment", "gown", "general", "other"])