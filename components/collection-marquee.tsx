import {dresses} from "@/constants/utils";
import Image from "next/image";
import {DressPiece} from "@/types/utils";
import Marquee from "@/components/ui/marquee";
import ScrollMarquee from "@/components/ui/scroll-marquee";

const rows = [
    {title: "Bridal Collection", category: "bridal", reverse: false},
    {title: "Prom Collection", category: "prom", reverse: true},
] as const;

const CollectionMarquee = () => (
    <div className="space-y-16">
        {rows.map(({title, category, reverse}) => (
            <div className="designer-row" key={category}>
                <div className="flex items-center gap-4 mb-8">
                    <h3 className="text-xl font-(--heading) text-(--color-ink)">{title}</h3>
                    <div className="h-px bg-(--color-line) flex-1"></div>
                </div>
                {/* plain full-width wrapper: no grid */}
                {/*<div className="w-full overflow-hidden">*/}
                {/*    <Marquee pauseOnHover reverse={reverse} className="[--duration:40s] [--gap:1.5rem]">*/}
                {/*        {dresses.filter(d => d.category === category).map(dress => (*/}
                {/*            <CollectionCard key={dress.id} dress={dress}/>*/}
                {/*        ))}*/}
                {/*    </Marquee>*/}
                {/*</div>*/}
                <ScrollMarquee label={title} reverse={reverse} speed={40}>
                    {dresses.filter(d => d.category === category).map(dress => (
                        <CollectionCard key={dress.id} dress={dress}/>
                    ))}
                </ScrollMarquee>
            </div>
        ))}
    </div>
)
export default CollectionMarquee

const CollectionCard = ({dress}: {dress: DressPiece}) => (
    <div className="designer-card hover:bg-transparent w-65 md:w-75 shrink-0">
        <div className="aspect-3/4 w-full overflow-hidden rounded-t-lg">
            <Image
                src={dress.image}
                alt={`${dress.category} dress`}   // swap for dress.name if you have one
                className="h-full w-full object-cover"
                width={600}
                height={800}
                sizes="300px"
                loading="eager"
            />
        </div>
    </div>
)