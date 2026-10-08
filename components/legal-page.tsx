import {LegalSection} from "@/types/utils";

type LegalPageProps = {
    label: string;
    title: string;
    intro: string;
    updatedAt: string;
    sections: LegalSection[];
};

const LegalPage = ({
                       label,
                       title,
                       intro,
                       updatedAt,
                       sections,
                   }: LegalPageProps) => {
    return (
        <main className="legal-page">
            <section className="legal-hero">
                <div className="wrap">
                    <div className="legal-hero-inner">
                        <div className="kicker">
                            <span className="num">Johari</span>
                            <span className="rule" />
                            {label}
                        </div>

                        <h1 className="legal-title">{title}</h1>

                        <p className="legal-intro">{intro}</p>

                        <p className="legal-updated">
                            Last updated: {updatedAt}
                        </p>
                    </div>
                </div>
            </section>

            <hr className="divider" />

            <section className="legal-content-section">
                <div className="wrap">
                    <div className="legal-layout">
                        <aside className="legal-aside">
                            <span>Johari Gowns</span>

                            <p>
                                A private bridal experience, thoughtfully
                                created for every bride.
                            </p>
                        </aside>

                        <article className="legal-content">
                            {sections.map((section) => (
                                <section
                                    key={section.number}
                                    className="legal-section"
                                >
                                    <div className="legal-section-number">
                                        {section.number}
                                    </div>

                                    <div>
                                        <h2>{section.title}</h2>

                                        <div className="legal-section-body">
                                            {section.content}
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </article>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default LegalPage;