/* ============ BUSINESS HOURS ============ */

import type {ReactNode} from "react";

export type SmsType = "appointment_customer" | "appointment_admin" | "contact_admin" | "appointment_reminder";

export type BusinessHours = {
    dayOfWeek: number;
    timeSlot: string
}

/* ============ DESIGNERS ============ */

export type DesignerPiece = {
    id: string;
    name: string;
    image: string;
    price?: string;
}

export type Designer = {
    id: string;
    name: string;
    description: string;
    image: string;
    category: 'bridal' | 'prom';
    longDescription?: string;
    pieces: DesignerPiece[];
}

/* ============ COLLECTION ============ */

type DressType = 'bridal' | 'prom';

export type DressPiece = {
    id: string;
    image: string;
    category: DressType;
    price?: string;
}

/* ============ APPOINTMENT ============ */

export type Appointment = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    date: string;
    time: string;
    notes?: string | null;
}

/* ============ LEGAL PAGE ============ */

export type LegalSection = {
    number: string;
    title: string;
    content: ReactNode;
};

/* ============ CONTACT MESSAGE ============ */

export type MessageSubject = 'collections' | 'appointment' | 'gown' | 'general' | 'other';

export type ContactMessage = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string | null;
    subject: MessageSubject;
    message: string;
}

/* ============ NOTIFICATION SMS ============ */

export type SmsNotification = {
    contentSid: string;
    contentVariables?: Record<string, string>;
    messagingServiceSid: string;
    to: string;
}

