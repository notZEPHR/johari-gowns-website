const OurStory = () => {
    return (
        <>
            <section className="section" id="our-story">
                <div className="wrap our-story-grid">
                    <div>
                        <div className="kicker"><span className="num">01</span><span className="rule"></span>Our Story
                        </div>
                        <h2 className="section-heading our-story-heading">
                            Johari Gowns started because dress shopping had stopped feeling personal.
                        </h2>
                        <p className="pull">
                            "We wanted a room where the appointment felt like the point — not the queue
                            to get one."
                        </p>
                        <div className="section-description">
                            <p>
                                We opened in a single fitting room above a flower shop, with twelve gowns and no showroom
                                to speak of. Twenty years later we still keep the atelier small on purpose: one bride,
                                one stylist, no double-booked slots.
                            </p>
                            <p>
                                Every gown is hand-selected from independent ateliers in Europe, then altered in-house by
                                a team that treats a hemline the way a tailor treats a suit — as something worth doing
                                slowly.
                            </p>
                        </div>
                    </div>

                    <div className="process">
                        <div className="process-step">
                            <span className="process-num">01</span>
                            <div>
                                <h4 className="process-step-heading">Consultation</h4>
                                <p className="process-step-description">We talk venue, silhouette, and budget before a single gown comes off the rack.</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <span className="process-num">02</span>
                            <div>
                                <h4 className="process-step-heading">Fitting</h4>
                                <p className="process-step-description">A curated selection, tried on privately, with time to sit with the decision.</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <span className="process-num">03</span>
                            <div>
                                <h4 className="process-step-heading">Tailoring</h4>
                                <p className="process-step-description">In-house alterations across two to three visits, so the fit is exact, not close.</p>
                            </div>
                        </div>
                        <div className="process-step">
                            <span className="process-num">04</span>
                            <div>
                                <h4 className="process-step-heading">The day</h4>
                                <p className="process-step-description">Final steam and delivery a week out, so the last thing you think about is the dress.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <hr className="divider"/>
        </>
    )
}
export default OurStory
