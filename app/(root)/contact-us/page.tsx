import Link from "next/link";
import ContactForm from "@/components/contact-form";

const ContactPage = () => {
    return (
        <main className="contact-page">
            <section className="contact-hero">
                <div className="wrap">
                    <div className="contact-hero-inner">
                        <div className="kicker">
                            <span className="num">Johari</span>
                            <span className="rule" />
                            Contact the atelier
                        </div>

                        <h1 className="contact-title">
                            We&apos;d love to
                            <em> hear from you.</em>
                        </h1>

                        <p className="contact-intro">
                            Whether you have a question about our collections,
                            your fitting, or simply want to learn a little more
                            about Johari Gowns, we&apos;re here to help.
                        </p>
                    </div>
                </div>
            </section>

            <hr className="divider" />

            <section className="contact-main">
                <div className="wrap">
                    <div className="contact-layout">
                        <aside className="contact-details">
                            {/*<div className="contact-detail">*/}
                            {/*    <span className="contact-detail-label">*/}
                            {/*        Email*/}
                            {/*    </span>*/}

                            {/*    <a href="mailto:hello@joharigowns.com">*/}
                            {/*        hello@joharigowns.com*/}
                            {/*    </a>*/}
                            {/*</div>*/}

                            <div className="contact-detail">
                                <span className="contact-detail-label">
                                    Phone
                                </span>

                                <a href="tel:+13088704287">
                                    +1 (308) 870-4287
                                </a>
                            </div>

                            <div className="contact-detail">
                                <span className="contact-detail-label">
                                    Hours
                                </span>

                                <p>
                                    Tuesday — Saturday
                                    <br />
                                    By private appointment only
                                </p>
                            </div>

                            <div className="contact-detail">
                                <span className="contact-detail-label">
                                    Visit
                                </span>

                                <p>
                                    Our business address
                                    <br />
                                    710 S E St, Broken bow, NE<br/>United States, 68822
                                </p>
                            </div>

                            <div className="contact-detail contact-detail-note">
                                <span className="contact-detail-label">
                                    Prefer an appointment?
                                </span>

                                <p>
                                    For gown appointments, you can reserve
                                    a private one directly.
                                </p>

                                <Link
                                    href="/#appointments"
                                    className="contact-book-link"
                                >
                                    Book appointment <span>→</span>
                                </Link>
                            </div>
                        </aside>

                        <div className="contact-form-wrap">
                            <div className="contact-form-heading">
                                <span>Send us a message</span>

                                <p>
                                    Tell us a little about what you have in mind and
                                    we&apos;ll get back to you as soon as we can.
                                </p>
                            </div>

                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>

            <section className="contact-visit">
                <div className="wrap">
                    <div className="contact-visit-inner">
                        <span className="contact-visit-label">
                            THE ATELIER
                        </span>

                        <h2>
                            A quiet place for
                            <em> your moment.</em>
                        </h2>

                        <p>
                            Johari Gowns is a private bridal atelier created
                            for brides who want a more personal way to find
                            their gown.
                        </p>

                        <Link
                            href="/#appointments"
                            className="btn btn-solid"
                        >
                            Reserve a fitting
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ContactPage;