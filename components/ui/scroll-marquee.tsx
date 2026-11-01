'use client'

import {createContext, useContext, useEffect, useRef, type ReactNode} from "react";
import {cn} from "@/lib/utils";

type ScrollMarqueeProps = {
    children: ReactNode;
    label: string;          // accessible name, e.g. "Bridal collection"
    speed?: number;         // auto-drift in px per second
    reverse?: boolean;
    repeat?: number;        // copies of the content (4 is plenty)
    className?: string;
};

const PAUSE_AFTER_INTERACTION = 3000;
const DRAG_THRESHOLD = 6; // px of horizontal travel before a press becomes a drag

// True inside the duplicate copies that make the loop seamless. Slides can use it to
// stay out of the tab order so keyboard users only step through each item once.
const CloneContext = createContext(false);
export const useIsMarqueeClone = () => useContext(CloneContext);

const wrap = (p: number, loop: number) => (loop > 0 ? ((p % loop) + loop) % loop : p);

const ScrollMarquee = ({children, label, speed = 40, reverse = false, repeat = 4, className}: ScrollMarqueeProps) => {
    const root = useRef<HTMLDivElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const firstCopy = useRef<HTMLDivElement>(null);
    const nudgeRef = useRef<(dir: 1 | -1) => void>(() => {});

    useEffect(() => {
        const rootEl = root.current;
        const trackEl = track.current;
        const copyEl = firstCopy.current;
        if (!rootEl || !trackEl || !copyEl) return;

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        // All animation state lives in plain variables: nothing re-renders per frame.
        let pos = 0;            // float px; wraps inside one copy so the loop is seamless
        let loop = 0;           // width of one copy (including its trailing gap)
        let remaining = 0;      // distance left for an arrow-click glide
        let velocity = 0;       // px/s, from a drag release
        let pausedUntil = 0;
        let hovered = false;
        let kbFocus = false;
        let visible = true;
        let dragging = false;   // pointer is down
        let dragged = false;    // ...and has moved far enough to count as a drag, not a click
        let startX = 0;
        let lastX = 0, lastT = 0;

        const apply = () => { trackEl.style.transform = `translate3d(${-pos}px,0,0)`; };
        const pause = () => { pausedUntil = performance.now() + PAUSE_AFTER_INTERACTION; };

        const measure = () => { loop = copyEl.getBoundingClientRect().width; pos = wrap(pos, loop); apply(); };
        const ro = new ResizeObserver(measure);
        ro.observe(copyEl);
        measure();

        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
        io.observe(rootEl);

        let raf = 0;
        let last = performance.now();
        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05);
            last = now;
            if (visible && loop > 0 && !dragging) {
                if (remaining !== 0) {
                    const step = reduceMotion.matches ? remaining : remaining * (1 - Math.exp(-dt * 9));
                    pos = wrap(pos + step, loop);
                    remaining -= step;
                    if (Math.abs(remaining) < 0.5) remaining = 0;
                } else if (Math.abs(velocity) > 5) {
                    pos = wrap(pos + velocity * dt, loop);
                    velocity *= Math.exp(-dt * 3.5);
                } else if (!hovered && !kbFocus && now >= pausedUntil && !reduceMotion.matches) {
                    pos = wrap(pos + speed * dt * (reverse ? -1 : 1), loop);
                }
                apply();
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        nudgeRef.current = (dir) => {
            pause();
            velocity = 0;
            remaining += dir * rootEl.clientWidth * 0.8;
        };

        // ---- pointer drag (mouse, touch, pen) ----
        const onDown = (e: PointerEvent) => {
            dragged = false;
            if (e.pointerType === "mouse" && e.button !== 0) return;
            if ((e.target as HTMLElement).closest("[data-marquee-arrow]")) return; // let the arrows handle clicks
            dragging = true; velocity = 0; remaining = 0;
            startX = lastX = e.clientX; lastT = e.timeStamp;
            pause();
        };
        const onMove = (e: PointerEvent) => {
            if (!dragging) return;
            if (!dragged) {
                // Capture only once it's clearly a drag, so plain clicks still reach the slides.
                if (Math.abs(e.clientX - startX) < DRAG_THRESHOLD) return;
                dragged = true;
                rootEl.dataset.dragging = "true";
                rootEl.setPointerCapture(e.pointerId);
            }
            const dx = e.clientX - lastX;
            const dt = (e.timeStamp - lastT) / 1000;
            pos = wrap(pos - dx, loop);
            apply();
            if (dt > 0) velocity = 0.6 * (-dx / dt) + 0.4 * velocity;
            lastX = e.clientX; lastT = e.timeStamp;
        };
        const onUp = (e: PointerEvent) => {
            if (!dragging) return;
            dragging = false;
            delete rootEl.dataset.dragging;
            if (e.timeStamp - lastT > 100) velocity = 0; // held still before release: no fling
            pause();
        };
        // A drag that ends over a slide would otherwise also "click" it.
        const onClickCapture = (e: MouseEvent) => {
            if (!dragged) return;
            dragged = false;
            e.stopPropagation();
            e.preventDefault();
        };

        // ---- horizontal trackpad / shift+wheel ----
        const onWheel = (e: WheelEvent) => {
            const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
            if (dx === 0) return; // vertical scrolling still scrolls the page
            e.preventDefault();
            remaining = 0; velocity = 0;
            pos = wrap(pos + dx, loop);
            apply();
            pause();
        };

        // ---- hover / keyboard-focus pausing ----
        const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse") hovered = true; };
        const onLeave = () => { hovered = false; if (!dragged) dragging = false; };
        const onFocusIn = (e: FocusEvent) => { if ((e.target as HTMLElement).matches(":focus-visible")) kbFocus = true; };
        const onFocusOut = (e: FocusEvent) => { if (!rootEl.contains(e.relatedTarget as Node | null)) kbFocus = false; };

        rootEl.addEventListener("pointerdown", onDown);
        rootEl.addEventListener("pointermove", onMove);
        rootEl.addEventListener("pointerup", onUp);
        rootEl.addEventListener("pointercancel", onUp);
        rootEl.addEventListener("click", onClickCapture, true);
        rootEl.addEventListener("wheel", onWheel, {passive: false});
        rootEl.addEventListener("pointerenter", onEnter);
        rootEl.addEventListener("pointerleave", onLeave);
        rootEl.addEventListener("focusin", onFocusIn);
        rootEl.addEventListener("focusout", onFocusOut);

        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            rootEl.removeEventListener("pointerdown", onDown);
            rootEl.removeEventListener("pointermove", onMove);
            rootEl.removeEventListener("pointerup", onUp);
            rootEl.removeEventListener("pointercancel", onUp);
            rootEl.removeEventListener("click", onClickCapture, true);
            rootEl.removeEventListener("wheel", onWheel);
            rootEl.removeEventListener("pointerenter", onEnter);
            rootEl.removeEventListener("pointerleave", onLeave);
            rootEl.removeEventListener("focusin", onFocusIn);
            rootEl.removeEventListener("focusout", onFocusOut);
        };
    }, [speed, reverse]);

    const arrow =
        "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full " +
        "border border-(--color-line) bg-white/90 text-(--color-ink) shadow-sm backdrop-blur " +
        "transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2";

    return (
        <div
            ref={root}
            role="region"
            aria-roledescription="carousel"
            aria-label={label}
            className={cn(
                "relative overflow-hidden touch-pan-y select-none cursor-grab data-[dragging=true]:cursor-grabbing",
                "[&_img]:pointer-events-none [&_img]:select-none",
                className,
            )}
        >
            <button type="button" data-marquee-arrow aria-label={`Scroll ${label} back`} onClick={() => nudgeRef.current(-1)} className={cn(arrow, "left-2")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
            </button>

            <div ref={track} className="flex w-max p-2 will-change-transform">
                {Array.from({length: repeat}, (_, i) => (
                    <div
                        key={i}
                        ref={i === 0 ? firstCopy : undefined}
                        aria-hidden={i > 0 ? true : undefined}
                        className="flex shrink-0 gap-6 pr-6"
                    >
                        <CloneContext value={i > 0}>{children}</CloneContext>
                    </div>
                ))}
            </div>

            <button type="button" data-marquee-arrow aria-label={`Scroll ${label} forward`} onClick={() => nudgeRef.current(1)} className={cn(arrow, "right-2")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
            </button>
        </div>
    );
};
export default ScrollMarquee;