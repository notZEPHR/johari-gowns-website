import Link from "next/link";
import Image from "next/image"

const Hero = () => {
    return (
        <>
            <section className="hero-section" id="hero">
                <div className="wrap hero-wrap grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="hero-copy order-2 md:order-1">
                        <h1 className="hero-heading">Wedding gowns, <em className="hero-gradient-title">for every bride.</em></h1>
                        <p className="description">At Johari Gowns, your bridal appointment is all about you. Enjoy a private,
                            one-on-one experience where you can comfortably explore our gallery at your own pace. With a variety
                            of styles and sizes, we're here to help every bride find a gown that makes her feel beautiful and confident.</p>
                        <div className="hero-actions">
                            <Link href="#appointments" className="btn btn-solid">Book appointment</Link>
                            <Link href="#collection" className="btn btn-outline">Explore gallery</Link>
                        </div>
                        {/*<div className="hero-note"><span className="dot"></span> By private appointment only — Wednesday*/}
                        {/*    to Saturday*/}
                        {/*</div>*/}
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
                {/*<div className="scroll-cue -bottom-8 sm:bottom-4.5"><span>Scroll</span><span className="line"></span></div>*/}
            </section>

            <hr className="divider"/>
        </>
    )
}
export default Hero
