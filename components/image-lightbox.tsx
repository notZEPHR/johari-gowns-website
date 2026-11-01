'use client'

import {useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent} from "react";
import Image from "next/image";
import {Dialog} from "@base-ui/react/dialog";
import {RotateCcw, X, ZoomIn, ZoomOut} from "lucide-react";
import {cn} from "@/lib/utils";

type ImageLightboxProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onOpenChangeComplete?: (open: boolean) => void;
    src?: string;
    alt?: string;
};

const MIN_SCALE = 1;
const MAX_SCALE = 5;
const TAP_ZOOM = 2.5;
const TAP_SLOP = 5; // px a pointer may move and still count as a tap

const ImageLightbox = ({open, onOpenChange, onOpenChangeComplete, src, alt = ""}: ImageLightboxProps) => {
    const control =
        "grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition " +
        "hover:bg-white/20 disabled:opacity-40 disabled:hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange} onOpenChangeComplete={onOpenChangeComplete}>
            <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/85 transition-opacity duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0"/>
                <Dialog.Popup className="fixed inset-0 z-50 outline-none transition duration-200 data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-95 data-ending-style:opacity-0">
                    <Dialog.Title className="sr-only">{alt || "Image preview"}</Dialog.Title>
                    <Dialog.Description className="sr-only">
                        Click or tap the image to zoom in, drag to move around, scroll or pinch to change zoom.
                    </Dialog.Description>
                    {src && (
                        // keyed so the zoom resets whenever a different image is opened
                        <ZoomableImage key={src} src={src} alt={alt} controlClassName={control} onDismiss={() => onOpenChange(false)}/>
                    )}
                </Dialog.Popup>
            </Dialog.Portal>
        </Dialog.Root>
    );
};
export default ImageLightbox;

type View = {scale: number; x: number; y: number};
type Point = {x: number; y: number};

const clampNum = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

const ZoomableImage = ({src, alt, controlClassName, onDismiss}: {src: string; alt: string; controlClassName: string; onDismiss: () => void}) => {
    const [view, setView] = useState<View>({scale: 1, x: 0, y: 0});
    const [gesturing, setGesturing] = useState(false);
    const viewport = useRef<HTMLDivElement>(null);
    const img = useRef<HTMLImageElement>(null);

    // Active pointers and the state captured when the current gesture began.
    const pointers = useRef(new Map<number, Point>());
    const gesture = useRef<{view: View; mid: Point; dist: number; moved: number; onImage: boolean} | null>(null);

    // Keep the image covering the viewport edge-to-edge when zoomed; centered when it fits.
    const constrain = ({scale, x, y}: View): View => {
        const v = viewport.current, i = img.current;
        const s = clampNum(scale, MIN_SCALE, MAX_SCALE);
        if (!v || !i) return {scale: s, x, y};
        const maxX = Math.max(0, (i.offsetWidth * s - v.clientWidth) / 2);
        const maxY = Math.max(0, (i.offsetHeight * s - v.clientHeight) / 2);
        return {scale: s, x: clampNum(x, -maxX, maxX), y: clampNum(y, -maxY, maxY)};
    };

    // Client coords -> coords relative to the viewport centre (the transform origin).
    const toLocal = (clientX: number, clientY: number): Point => {
        const r = viewport.current!.getBoundingClientRect();
        return {x: clientX - (r.left + r.width / 2), y: clientY - (r.top + r.height / 2)};
    };

    // Zoom to `scale`, keeping the image point under `p` fixed on screen.
    const zoomAt = (from: View, scale: number, p: Point): View => {
        const s = clampNum(scale, MIN_SCALE, MAX_SCALE);
        const k = s / from.scale;
        return constrain({scale: s, x: p.x - (p.x - from.x) * k, y: p.y - (p.y - from.y) * k});
    };

    const zoomBy = (factor: number) => setView(v => zoomAt(v, v.scale * factor, {x: 0, y: 0}));
    const reset = () => setView({scale: 1, x: 0, y: 0});

    // Wheel needs a non-passive listener so the page behind doesn't scroll.
    const viewportRef = (node: HTMLDivElement | null) => {
        viewport.current = node;
        if (!node) return;
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            const p = toLocal(e.clientX, e.clientY);
            const factor = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.002)); // ctrlKey = trackpad pinch
            setView(v => zoomAt(v, v.scale * factor, p));
        };
        node.addEventListener("wheel", onWheel, {passive: false});
        return () => node.removeEventListener("wheel", onWheel);
    };

    const startGesture = (onImage: boolean) => {
        const pts = [...pointers.current.values()];
        const mid = pts.length > 1 ? {x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2} : pts[0];
        const dist = pts.length > 1 ? Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) : 0;
        gesture.current = {view, mid, dist, moved: gesture.current?.moved ?? 0, onImage};
    };

    const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        pointers.current.set(e.pointerId, toLocal(e.clientX, e.clientY));
        if (pointers.current.size === 1) gesture.current = null;
        startGesture(e.target === img.current);
        setGesturing(true);
    };

    const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
        const g = gesture.current;
        if (!g || !pointers.current.has(e.pointerId)) return;
        pointers.current.set(e.pointerId, toLocal(e.clientX, e.clientY));
        const pts = [...pointers.current.values()];

        if (pts.length > 1) {
            // pinch: scale by finger spread, and follow the midpoint
            const mid = {x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2};
            const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
            const s = clampNum(g.view.scale * (dist / (g.dist || 1)), MIN_SCALE, MAX_SCALE);
            const k = s / g.view.scale;
            g.moved = Infinity;
            setView(constrain({scale: s, x: mid.x - (g.mid.x - g.view.x) * k, y: mid.y - (g.mid.y - g.view.y) * k}));
        } else {
            const dx = pts[0].x - g.mid.x, dy = pts[0].y - g.mid.y;
            g.moved = Math.max(g.moved, Math.hypot(dx, dy));
            if (g.view.scale > 1) setView(constrain({scale: g.view.scale, x: g.view.x + dx, y: g.view.y + dy}));
        }
    };

    const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
        const g = gesture.current;
        if (!pointers.current.delete(e.pointerId)) return;

        if (pointers.current.size > 0) {
            startGesture(g?.onImage ?? false); // one finger lifted mid-pinch: continue as a pan
            return;
        }
        setGesturing(false);
        gesture.current = null;

        if (e.type === "pointercancel" || !g || g.moved > TAP_SLOP) return;
        if (g.onImage) {
            // tap on the image toggles zoom on the tapped spot
            const p = toLocal(e.clientX, e.clientY);
            setView(v => (v.scale > 1 ? {scale: 1, x: 0, y: 0} : zoomAt(v, TAP_ZOOM, p)));
        } else if (view.scale === 1) {
            onDismiss(); // tap on the empty area around the image closes
        }
    };

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "+" || e.key === "=") zoomBy(1.5);
        else if (e.key === "-") zoomBy(1 / 1.5);
        else if (e.key === "0") reset();
        else return;
        e.preventDefault();
    };

    const zoomed = view.scale > 1;

    return (
        <div className="absolute inset-0" onKeyDown={onKeyDown}>
            <div
                ref={viewportRef}
                className={cn(
                    "absolute inset-0 flex items-center justify-center overflow-hidden touch-none select-none",
                    zoomed ? (gesturing ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-out",
                )}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
            >
                <Image
                    ref={img}
                    src={src}
                    alt={alt}
                    width={1200}
                    height={1600}
                    sizes="100vw"
                    loading="eager"
                    draggable={false}
                    className={cn(
                        "h-auto max-h-[88vh] w-auto max-w-[92vw] rounded-md object-contain shadow-2xl will-change-transform",
                        !gesturing && "transition-transform duration-200 ease-out",
                        !zoomed && "cursor-zoom-in",
                    )}
                    style={{transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`}}
                />
            </div>

            <div className="absolute top-4 right-4 flex items-center gap-2">
                <button type="button" aria-label="Zoom out" className={controlClassName} disabled={!zoomed} onClick={() => zoomBy(1 / 1.5)}>
                    <ZoomOut size={18} aria-hidden="true"/>
                </button>
                <span className="min-w-12 text-center text-sm tabular-nums text-white/80" aria-live="polite">
                    {Math.round(view.scale * 100)}%
                </span>
                <button type="button" aria-label="Zoom in" className={controlClassName} disabled={view.scale >= MAX_SCALE} onClick={() => zoomBy(1.5)}>
                    <ZoomIn size={18} aria-hidden="true"/>
                </button>
                <button type="button" aria-label="Reset zoom" className={controlClassName} disabled={!zoomed} onClick={reset}>
                    <RotateCcw size={18} aria-hidden="true"/>
                </button>
                <Dialog.Close aria-label="Close" className={cn(controlClassName, "ml-2")}>
                    <X size={18} aria-hidden="true"/>
                </Dialog.Close>
            </div>
        </div>
    );
};
