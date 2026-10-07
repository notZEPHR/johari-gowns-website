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