import Link from "next/link";
import Image from "next/image";

type Designer = {
    id: string,
    name: string,
    description: string,
    image: string
}

type DesignerCardProps = {
    designer: Designer
}

const DesignerCard = ({ designer }: DesignerCardProps) => {
    return (
        <div className="designer-card w-[min(300px, 100%)]">
            <div className="aspect-3/4 w-full overflow-hidden rounded-t-lg">
                <Image
                    src={designer.image}
                    alt={`${designer.name} wedding dresses`}
                    className="h-full w-full object-cover"
                    width={1200}
                    height={1200}
                />
            </div>
            <div className="space-y-0.5">
                <h3 className="designer-sub-heading w-fit">{designer.name}</h3>
                <p className="designer-description w-fit text-start">{designer.description}</p>
            </div>
            <Link href={`/designer/${designer.id}`} className="view">View pieces →</Link>
        </div>
    )
}
export default DesignerCard
