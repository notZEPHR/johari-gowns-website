'use client'

import {ArrowUp} from "lucide-react";
import {useEffect, useState} from "react";
import {Button} from "@/components/ui/button";

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 500);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    }
    return (
        <Button
            type="button"
            aria-label="Scroll to Top"
            onClick={scrollToTop}
            className={`scroll-to-top ${isVisible ? "is-visible" : ""}`}
        >
            <ArrowUp size={20} strokeWidth={1.5}/>
        </Button>
    )
}
export default ScrollToTop
