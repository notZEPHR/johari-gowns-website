import {designers} from "@/constants/utils";
import Link from "next/link";
import Image from "next/image";

const DesignerPage = async ({ params }: PageProps<"/designer/[id]">) => {
    const designerInfo = await params
    const designerId = designerInfo.id
    const designer = designers.find(d => d.id === designerId);

    if (!designer) {
        return (
            <div className="section wrap min-h-[60vh] flex flex-col items-center justify-center">
                <h1 className="section-heading">Designer not found</h1>
                <Link href="/" className="btn btn-solid mt-8">Back to home</Link>
            </div>
        );
    }

    return (
        <div className="bg-(--bg)">
            <section className="section pb-0!">
                <div className="wrap">
                    <Link href="/#designers" className="view mb-8 inline-flex items-center gap-2">
                        ← Back to collections
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                        <div className="aspect-3/4 overflow-hidden rounded-2xl shadow-xl">
                            <Image
                                src={designer.image}
                                alt={designer.name}
                                className="w-full h-full object-cover"
                                width={1000}
                                height={1000}
                            />
                        </div>

                        <div className="space-y-8">
                            <div>
                                <div className="kicker">
                                    <span className="num">Designer</span>
                                    <span className="rule"></span>
                                    {designer.name}
                                </div>
                                <h1 className="section-heading text-4xl md:text-5xl lg:text-6xl!">
                                    {designer.name}
                                </h1>
                                <p className="pull">
                                    "{designer.description}"
                                </p>
                            </div>

                            <div className="our-story-body space-y-6">
                                <p className="text-lg leading-relaxed text-(--color-ink-soft)">
                                    {designer.longDescription || `Discover the unique vision of ${designer.name}. Each gown in this collection represents our commitment to fit, fabric, and the individual beauty of every bride who walks through our doors.`}
                                </p>
                                <p className="text-lg leading-relaxed text-(--color-ink-soft)">
                                    Every gown shown here is available for fitting at our private atelier by appointment. We believe in personalizing every detail to ensure your dress is as unique as your story.
                                </p>
                            </div>

                            <div className="pt-8">
                                <Link href="/#appointments" className="btn btn-solid px-12! py-4!">
                                    Book a fitting to see these pieces
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section">
                <div className="wrap">
                    <div className="section-head">
                        <h2 className="section-heading">The Collection</h2>
                        <p className="section-description max-w-xl!">
                            A curated selection of gowns from {designer.name}. Available for viewing and fitting during your private session.
                        </p>
                    </div>

                    {designer.pieces.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {designer.pieces.map((piece) => (
                                <div key={piece.id} className="space-y-4 group">
                                    <div className="aspect-3/4 overflow-hidden rounded-lg bg-(--color-surface)">
                                        <Image
                                            src={piece.image}
                                            alt={piece.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            width={1000}
                                            height={1000}
                                        />
                                    </div>
                                    <div>
                                        <h3 className="designer-sub-heading">{piece.name}</h3>
                                        <p className="designer-description">{designer.name}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-24 text-center border-y border-(--color-line)">
                            <p className="text-(--color-ink-soft) italic">
                                Our full digital lookbook for {designer.name} is coming soon.
                                <br />
                                In the meantime, all pieces are available for viewing in the atelier.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default DesignerPage;
