'use client'

import {useState} from "react";
import {dresses} from "@/constants/utils";
import Image from "next/image";
import {DressPiece} from "@/types/utils";
import ScrollMarquee, {useIsMarqueeClone} from "@/components/ui/scroll-marquee";
import ImageLightbox from "@/components/image-lightbox";

const rows = [
    {title: "Bridal Collection", category: "bridal", reverse: false},
    {title: "Prom Collection", category: "prom", reverse: true},
] as const;

const dressAlt = (dress: DressPiece) => `${dress.category} dress`; // swap for dress.name if you have one

const CollectionMarquee = () => {
    const [selected, setSelected] = useState<DressPiece | null>(null);
    const [open, setOpen] = useState(false);

    const openDress = (dress: DressPiece) => {
        setSelected(dress);
        setOpen(true);
    };

    return (
        <div className="space-y-16">
            {rows.map(({title, category, reverse}) => (
                <div className="designer-row" key={category}>
                    <div className="flex items-center gap-4 mb-8">
                        <h3 className="text-xl font-(--heading) text-(--color-ink)">{title}</h3>
                        <div className="h-px bg-(--color-line) flex-1"></div>
                    </div>
                    <ScrollMarquee label={title} reverse={reverse} speed={40}>
                        {dresses.filter(d => d.category === category).map(dress => (
                            <CollectionCard key={dress.id} dress={dress} onOpen={openDress}/>
                        ))}
                    </ScrollMarquee>
                </div>
            ))}

            <ImageLightbox
                open={open}
                onOpenChange={setOpen}
                // keep the image mounted until the close animation finishes
                onOpenChangeComplete={isOpen => { if (!isOpen) setSelected(null); }}
                src={selected?.image}
                alt={selected ? dressAlt(selected) : undefined}
            />
        </div>
    );
};
export default CollectionMarquee

const CollectionCard = ({dress, onOpen}: {dress: DressPiece; onOpen: (dress: DressPiece) => void}) => {
    const isClone = useIsMarqueeClone();

    return (
        <button
            type="button"
            onClick={() => onOpen(dress)}
            tabIndex={isClone ? -1 : undefined}
            aria-label={`View ${dressAlt(dress)} full size`}
            className="designer-card hover:bg-transparent w-65 md:w-75 shrink-0 text-left cursor-zoom-in in-data-[dragging=true]:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-ink)"
        >
            <div className="aspect-3/4 w-full overflow-hidden rounded-t-lg">
                <Image
                    src={dress.image}
                    alt={dressAlt(dress)}
                    className="h-full w-full object-cover"
                    width={600}
                    height={800}
                    sizes="300px"
                    loading="eager"
                />
            </div>
        </button>
    );
};
