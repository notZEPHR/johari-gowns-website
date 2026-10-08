'use client'

import {useState} from "react";
import DesignerCard from "@/components/designer-card";
import {designers} from "@/constants/utils";

const Designers = () => {
    const [showBridal, setShowBridal] = useState(false)
    const [showProm, setShowProm] = useState(false)

    const bridalDesigners = designers.filter(d => d.category === 'bridal');
    const promDesigners = designers.filter(d => d.category === 'prom');

    const visibleBridal = showBridal ? bridalDesigners : bridalDesigners.slice(0, 4);
    const visibleProm = showProm ? promDesigners : promDesigners.slice(0, 4);

    return (
        <>
            <section className="section section-alt" id="designers">
                <div className="wrap">
                    <div className="kicker"><span className="num">01</span><span className="rule"></span>The designers
                    </div>
                    <div className="section-head">
                        <h2 className="section-heading designer-heading">Four silhouettes, one philosophy: fit before flourish.</h2>
                        <p className="section-description mt-3.5">Every gown below is a starting point, not a finished decision — our team adjusts
                            neckline, sleeve, and train once we've met you.</p>
                    </div>

                    <div className="space-y-16">
                        <div className="designer-row">
                            <div className="flex items-center gap-4 mb-8">
                                <h3 className="text-xl font-(--heading) text-(--color-ink)">Bridal Collection</h3>
                                <div className="h-px bg-(--color-line) flex-1"></div>
                            </div>
                            <div className="designer-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                                {visibleBridal.map(designer => (
                                    <DesignerCard
                                        key={designer.name}
                                        designer={designer}
                                    />
                                ))}
                            </div>
                            {bridalDesigners.length > 4 && (
                                <button
                                    type="button"
                                    onClick={() => setShowBridal((prev) => !prev)}
                                    className="view-all"
                                >
                                    {showBridal ? "Show less" : "View all bridal designers"}
                                </button>
                            )}
                        </div>

                        <div className="designer-row">
                            <div className="flex items-center gap-4 mb-8">
                                <h3 className="text-xl font-[var(--heading)] text-[var(--color-ink)]">Prom Collection</h3>
                                <div className="h-px bg-[var(--color-line)] flex-1"></div>
                            </div>
                            <div className="designer-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                                {visibleProm.map(designer => (
                                    <DesignerCard
                                        key={designer.name}
                                        designer={designer}
                                    />
                                ))}
                            </div>
                            {promDesigners.length > 4 && (
                                <button
                                    type="button"
                                    onClick={() => setShowProm((prev) => !prev)}
                                    className="view-all"
                                >
                                    {showProm ? "Show less" : "View all prom designers"}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <hr className="divider"/>
        </>
    )
}
export default Designers
