/* ============ BUSINESS HOURS ============ */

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