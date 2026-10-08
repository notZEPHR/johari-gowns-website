import Image from "next/image";

const OurStory = () => {
    return (
        <>
            <section id="our-story">
                <div className="about-hero">
                    <Image
                        src="/images/our-story.jpg"
                        alt="Johari Gowns"
                        fill
                        className="about-hero-image"
                    />

                    <div className="about-hero-overlay" />

                    <div className="about-hero-content">
                    <span className="about-eyebrow">
                        ABOUT JOHARI
                    </span>

                        <h2 className="about-hero-heading">
                            A more personal way to find your gown
                        </h2>

                        <p className="about-hero-subtitle">
                            A bridal experience, thoughtfully made
                        </p>
                    </div>
                </div>

                {/* Story */}
                <div className="about-story">
                    <div className="about-story-inner">
                        <div className="about-mark">
                            ✦
                        </div>

                        <p className="about-story-text">
                            Johari Gowns was created to bring a personal and
                            memorable bridal experience closer to home. We want
                            brides to have a beautiful place where they can feel
                            comfortable, celebrated, and cared for while finding a
                            gown for one of the biggest days of their lives.
                        </p>

                        <p className="about-story-text">
                            Inspired by the beauty and warmth of Swahili culture,
                            Johari Gowns brings a subtle Swahili influence into
                            the boutique — from our name and atmosphere to the
                            welcoming experience we hope every bride feels when
                            she walks through our doors.
                        </p>

                        <div className="about-meaning">
                        <span className="about-meaning-label">
                            JOHARI
                        </span>

                            <p>
                                “Johari” means <em>“precious gem”</em> in Swahili,
                                and we believe every bride deserves to feel like
                                one.
                            </p>
                        </div>

                        <p className="about-welcome">
                            We can&apos;t wait to welcome you.
                        </p>
                    </div>
                </div>
            </section>

            <hr className="divider"/>
        </>
    )
}
export default OurStory
