"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useScrollLock } from "@/components/animations/SmoothScroll";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { ShareButton } from "@/components/ui/ShareButton";
import { categoryLabel } from "@/data/categories";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useSwipe } from "@/hooks/useSwipe";
import { ease } from "@/lib/tokens";
import type { Photo } from "@/types";

interface LightboxProps {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
  /** Builds the share link for the current photo. */
  shareUrl?: (photo: Photo) => string;
  /** Extra controls rendered in the toolbar, e.g. favourite or download buttons. */
  actions?: (photo: Photo) => ReactNode;
}

const ZOOM = 2.2;

export function Lightbox({ photos, index, onClose, onIndexChange, shareUrl, actions }: LightboxProps) {
  const open = index !== null && photos[index] !== undefined;
  const photo = open ? photos[index] : null;
  const total = photos.length;

  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [direction, setDirection] = useState(0);
  const dragStart = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const moved = useRef(false);

  const trapRef = useFocusTrap<HTMLDivElement>(open, onClose);
  useScrollLock(open);

  const resetZoom = useCallback(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, []);

  const go = useCallback(
    (step: number) => {
      if (index === null || total < 2) return;
      resetZoom();
      setDirection(step);
      onIndexChange((index + step + total) % total);
    },
    [index, total, onIndexChange, resetZoom],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "+" || event.key === "=") setZoomed(true);
      else if (event.key === "-" || event.key === "0") resetZoom();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, resetZoom]);

  const swipe = useSwipe({ onSwipeLeft: () => go(1), onSwipeRight: () => go(-1), onSwipeDown: onClose, enabled: !zoomed });

  const toggleZoom = () => {
    if (moved.current) return;
    if (zoomed) resetZoom();
    else setZoomed(true);
  };

  const neighbours = open && total > 1 ? [photos[(index + 1) % total], photos[(index - 1 + total) % total]] : [];

  return (
    <AnimatePresence>
      {open && photo && (
        <motion.div
          ref={trapRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Image viewer: ${photo.caption}`}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/98 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          data-lenis-prevent
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-xs uppercase tracking-[0.25em] text-mist" aria-live="polite">
              <span className="text-ivory">{String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-1">
              {actions?.(photo)}
              {shareUrl && <ShareButton title={photo.caption} url={shareUrl(photo)} label="Share photo" iconOnly />}
              <button
                type="button"
                onClick={toggleZoom}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                aria-pressed={zoomed}
                className="inline-flex size-11 items-center justify-center text-ivory transition-colors hover:text-gold"
              >
                {zoomed ? <ZoomOut aria-hidden="true" className="size-5" /> : <ZoomIn aria-hidden="true" className="size-5" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image viewer"
                className="inline-flex size-11 items-center justify-center text-ivory transition-colors hover:text-gold"
              >
                <X aria-hidden="true" className="size-6" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          <div className="relative flex-1 overflow-hidden" {...swipe}>
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={photo.id}
                custom={direction}
                className="absolute inset-0 flex items-center justify-center px-2 sm:px-20"
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.55, ease: ease.luxe }}
              >
                <div
                  className={zoomed ? "relative h-full w-full cursor-grab touch-none active:cursor-grabbing" : "relative h-full w-full cursor-zoom-in"}
                  onClick={toggleZoom}
                  onPointerDown={(event) => {
                    moved.current = false;
                    if (!zoomed) return;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    dragStart.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y };
                  }}
                  onPointerMove={(event) => {
                    if (!zoomed || !dragStart.current) return;
                    const dx = event.clientX - dragStart.current.x;
                    const dy = event.clientY - dragStart.current.y;
                    if (Math.abs(dx) + Math.abs(dy) > 4) moved.current = true;
                    setPan({ x: dragStart.current.panX + dx / ZOOM, y: dragStart.current.panY + dy / ZOOM });
                  }}
                  onPointerUp={() => {
                    dragStart.current = null;
                  }}
                >
                  <motion.div
                    className="relative h-full w-full"
                    animate={{ scale: zoomed ? ZOOM : 1, x: zoomed ? pan.x : 0, y: zoomed ? pan.y : 0 }}
                    transition={{ duration: 0.45, ease: ease.luxe }}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="100vw"
                      quality={85}
                      className="object-contain"
                      draggable={false}
                      placeholder={typeof photo.src === "string" ? "empty" : "blur"}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center border border-line bg-ink/60 text-ivory transition-colors hover:border-gold hover:text-gold sm:inline-flex"
                >
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center border border-line bg-ink/60 text-ivory transition-colors hover:border-gold hover:text-gold sm:inline-flex"
                >
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div>
              <p className="text-eyebrow uppercase text-gold">{categoryLabel(photo.category)}</p>
              <p className="mt-1 font-display text-2xl text-ivory">{photo.caption}</p>
              <PhotoCredit photo={photo} className="mt-1" />
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="hidden text-xs text-mist lg:block">← → to navigate · + / − to zoom · Esc to close</p>
              {total > 1 && (
                <div className="flex gap-2 sm:hidden">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="inline-flex size-11 items-center justify-center border border-line text-ivory">
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next image" className="inline-flex size-11 items-center justify-center border border-line text-ivory">
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div aria-hidden="true" className="sr-only">
            {neighbours.map((p) => (
              <Image key={p.id} src={p.src} alt="" width={64} height={64} sizes="100vw" quality={85} loading="eager" />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
