'use client'

import CollectionMarquee from "@/components/collection-marquee";

const Collection = () => {
    return (
        <>
            <section className="section section-alt" id="collection">
                <div className="wrap">
                    <div className="kicker"><span className="num">01</span><span className="rule"></span>The collection
                    </div>
                    <div className="section-head">
                        <h2 className="section-heading designer-heading">Four silhouettes, one philosophy: fit before flourish.</h2>
                        <p className="section-description mt-3.5">Every gown below is a starting point, not a finished decision — our team adjusts
                            neckline, sleeve, and train once we've met you.</p>
                    </div>

                    <CollectionMarquee/>
                </div>
            </section>

            <hr className="divider"/>
        </>
    )
}
export default Collection
