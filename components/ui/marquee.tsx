import React, {ComponentPropsWithoutRef} from 'react'
import {cn} from "@/lib/utils";

interface MarqueeProps extends ComponentPropsWithoutRef<"div">{
    className?: string;
    reverse?: boolean; /* Whether to reverse the animation direction */
    pauseOnHover?: boolean; /* Whether to pause the animation on hover */
    children: React.ReactNode; /* Content to be displayed in the marquee */
    vertical?: boolean; /* Whether to animate vertically instead of horizontally */
    repeat?: number; /* Number of times to repeat the content */
}
const Marquee = ({ className, reverse = false, pauseOnHover = false, children, vertical = false, repeat = 4, ...props}: MarqueeProps) => {
    return (
        <>
            <style>
                {`
                    @keyframes marquee {
                        from {
                          transform: translateX(0);
                        }
                        to {
                          transform: translateX(calc(-100% - var(--gap)));
                        }
                    }
         
                    @keyframes marquee-vertical {
                        from {
                          transform: translateY(0);
                        }
                        to {
                          transform: translateY(calc(-100% - var(--gap)));
                        }
                    }
         
                    @keyframes scroll {
                        to {
                          transform: translate(calc(-50% - 0.5rem));
                        }
                    }
             
                    .animate-marquee {
                        animation: marquee var(--duration) linear infinite;
                    }
         
                    .animate-marquee-vertical {
                        animation: marquee-vertical var(--duration) linear infinite;
                    }
         
                    .animate-reverse {
                        animation-direction: reverse !important;
                    }
         
                    .pause-on-hover:hover .animate-marquee,
                        .pause-on-hover:hover .animate-marquee-vertical {
                         animation-play-state: paused !important;
                    }
             
                    .animate-scroll {
                        animation: scroll var(--animation-duration, 40s) var(--animation-direction, forwards) linear infinite;
                    }
                    
                    @media (prefers-reduced-motion: reduce) {
                        .animate-marquee, .animate-marquee-vertical { animation: none; }
                    }
                `}
            </style>
            <div
                {...props}
                className={cn(
                    "group flex gap-(--gap) overflow-hidden p-2 [--duration:40s] [--gap:1rem]",
                    {
                        "flex-row": !vertical,
                        "flex-col": vertical,
                        "pause-on-hover": pauseOnHover,
                    },
                    className,
                )}
            >
                {Array(repeat)
                    .fill(0)
                    .map((_, i) => (
                        <div
                            key={i}
                            aria-hidden={i > 0}
                            className={cn("flex shrink-0 justify-around gap-(--gap)", {
                                "animate-marquee flex-row": !vertical,
                                "animate-marquee-vertical flex-col": vertical,
                                "animate-reverse": reverse,
                            })}
                        >
                            {children}
                        </div>
                    ))
                }
            </div>
        </>
    )
}
export default Marquee
