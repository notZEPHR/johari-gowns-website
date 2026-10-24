import {Designer, DressPiece} from "@/types/utils";

export const DATE_FORMAT = "yyyy-MM-dd";

export const designers: Designer[] = [
    {
        id: "justin-alexander",
        name: "Justin Alexander",
        description: "Timeless.",
        image: "/images/designer-1.jpg",
        category: 'bridal',
        longDescription: "Justin Alexander is a contemporary bridal designer with a focus on timeless, elegant silhouettes. Known for high-quality fabrics and intricate detailing, each gown is designed to make a statement while remaining classic.",
        pieces: [
            { id: "ja-1", name: "Aria Gown", image: "/images/designer-1.jpg" },
            { id: "ja-2", name: "Bella Gown", image: "/images/designer-1.jpg" },
            { id: "ja-3", name: "Clara Gown", image: "/images/designer-1.jpg" },
        ]
    },
    {
        id: "monroe-matisse",
        name: "Monroe Matisse",
        description: "Romantic and contemporary.",
        image: "/images/designer-2.jpg",
        category: 'bridal',
        longDescription: "Monroe Matisse brings a romantic and contemporary flair to bridal fashion. Their collections feature ethereal fabrics and modern cuts that appeal to the fashion-forward bride.",
        pieces: [
            { id: "mm-1", name: "Dahlia Gown", image: "/images/designer-2.jpg" },
            { id: "mm-2", name: "Elena Gown", image: "/images/designer-2.jpg" },
        ]
    },
    {
        id: "miranda-millie",
        name: "Miranda Millie",
        description: "Effortlessly elegant.",
        image: "/images/designer-3.jpg",
        category: 'bridal',
        longDescription: "Miranda Millie specializes in gowns that are effortlessly elegant. With a focus on comfort and style, these dresses are perfect for the bride who wants to look stunning without feeling restricted.",
        pieces: [
            { id: "mim-1", name: "Fiona Gown", image: "/images/designer-3.jpg" },
            { id: "mim-2", name: "Giselle Gown", image: "/images/designer-3.jpg" },
        ]
    },
    {
        id: "mckenna-marnie",
        name: "McKenna Marnie",
        description: "Sophisticated.",
        image: "/images/designer-4.jpg",
        category: 'bridal',
        longDescription: "McKenna Marnie's designs are the epitome of sophistication. Clean lines, luxurious materials, and expert tailoring define every piece in their collection.",
        pieces: [
            { id: "mcm-1", name: "Hazel Gown", image: "/images/designer-4.jpg" },
            { id: "mcm-2", name: "Iris Gown", image: "/images/designer-4.jpg" },
        ]
    },
    {
        id: "mellisa-macie",
        name: "Mellisa Macie",
        description: "Romantic and contemporary.",
        image: "/images/designer-5.jpeg",
        category: 'bridal',
        pieces: [
            { id: "mem-1", name: "Hazel Gown", image: "/images/designer-5.jpeg" },
            { id: "mem-2", name: "Iris Gown", image: "/images/designer-5.jpeg" },
        ]
    },
    {
        id: "magdalena-maverick",
        name: "Magdalena Maverick",
        description: "Effortlessly elegant.",
        image: "/images/designer-6.jpeg",
        category: 'bridal',
        pieces: [
            { id: "mam-1", name: "Hazel Gown", image: "/images/designer-6.jpeg" },
            { id: "mam-2", name: "Iris Gown", image: "/images/designer-6.jpeg" },
        ]
    },
    {
        id: "mirabelle-melody",
        name: "Mirabelle Melody",
        description: "Sophisticated.",
        image: "/images/designer-7.jpeg",
        category: 'bridal',
        pieces: [
            { id: "mim-1", name: "Hazel Gown", image: "/images/designer-7.jpeg" },
            { id: "mim-2", name: "Iris Gown", image: "/images/designer-7.jpeg" },
        ]
    },
    {
        id: "prom-1",
        name: "Prom Designer 1",
        description: "Glamorous and bold.",
        image: "/images/designer-1.jpg",
        category: 'prom',
        pieces: [
            { id: "p1-1", name: "Star Night", image: "/images/designer-1.jpg" },
        ]
    },
    {
        id: "prom-2",
        name: "Prom Designer 2",
        description: "Modern sparkle.",
        image: "/images/designer-2.jpg",
        category: 'prom',
        pieces: [
            { id: "p2-1", name: "Moonlight", image: "/images/designer-2.jpg" },
        ]
    },
    {
        id: "prom-3",
        name: "Prom Designer 3",
        description: "Classic elegance.",
        image: "/images/designer-3.jpg",
        category: 'prom',
        pieces: [
            { id: "p3-1", name: "Evening Star", image: "/images/designer-3.jpg" },
        ]
    },
    {
        id: "prom-4",
        name: "Prom Designer 4",
        description: "Chic and trendy.",
        image: "/images/designer-4.jpg",
        category: 'prom',
        pieces: [
            { id: "p4-1", name: "Neon Glow", image: "/images/designer-4.jpg" },
        ]
    },
];

export const dresses: DressPiece[] = [
    {
        id: "justin-alexander",
        image: "/images/designer-1.jpg",
        category: 'bridal',
    },
    {
        id: "monroe-matisse",
        image: "/images/designer-2.jpg",
        category: 'bridal',
    },
    {
        id: "miranda-millie",
        image: "/images/designer-3.jpg",
        category: 'bridal',
    },
    {
        id: "mckenna-marnie",
        image: "/images/designer-4.jpg",
        category: 'bridal',
    },
    {
        id: "mellisa-macie",
        image: "/images/designer-5.jpeg",
        category: 'bridal',
    },
    {
        id: "magdalena-maverick",
        image: "/images/designer-6.jpeg",
        category: 'bridal',
    },
    {
        id: "mirabelle-melody",
        image: "/images/designer-7.jpeg",
        category: 'bridal',
    },
    {
        id: "prom-1",
        image: "/images/designer-1.jpg",
        category: 'prom',
    },
    {
        id: "prom-2",
        image: "/images/designer-2.jpg",
        category: 'prom',
    },
    {
        id: "prom-3",
        image: "/images/designer-3.jpg",
        category: 'prom',
    },
    {
        id: "prom-4",
        image: "/images/designer-4.jpg",
        category: 'prom',
    },
];