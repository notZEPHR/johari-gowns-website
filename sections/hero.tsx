import Link from "next/link";
import Image from "next/image"

const Hero = () => {
    return (
        <>
            <section className="hero-section" id="hero">
                <div className="wrap hero-wrap grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="hero-copy order-2 md:order-1">
                        <h1 className="hero-heading">Wedding gowns, <em className="hero-gradient-title">chosen quietly.</em></h1>
                        <p className="description">Johari Gowns is a private bridal atelier for brides who want one dedicated
                            hour, one stylist, and a room with no one else in it. No racks to fight through — just gowns
                            selected for you before you arrive.</p>
                        <div className="hero-actions">
                            <Link href="#appointments" className="btn btn-solid">Reserve a fitting</Link>
                            <Link href="#designers" className="btn btn-outline">See the collections</Link>
                        </div>
                        <div className="hero-note"><span className="dot"></span> By private appointment only — Wednesday
                            to Saturday
                        </div>
                    </div>
                    <div className="hero-art order-1 md:order-2 aspect-4/5 overflow-hidden">
                        <Image
                            src="/images/hero-image-bg.png"
                            className="h-full w-full object-cover"
                            width={1000}
                            height={1000}
                            alt="Hero Image"
                            loading="eager"
                        />
                    </div>
                </div>
                <div className="scroll-cue -bottom-8 sm:bottom-4.5"><span>Scroll</span><span className="line"></span></div>
            </section>

            <hr className="divider"/>
        </>
    )
}
export default Hero
