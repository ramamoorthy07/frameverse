"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { FrameImage } from "@/components/ui/FrameImage";
import { categoryLabel } from "@/data/categories";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";
import type { Photo } from "@/types";

interface MasonryGalleryProps {
  photos: Photo[];
  onOpen: (index: number) => void;
  /** Optional overlay per tile, e.g. a favourite toggle. */
  renderOverlay?: (photo: Photo, index: number) => ReactNode;
  columnsClassName?: string;
  showCaptions?: boolean;
}

export function MasonryGallery({
  photos,
  onOpen,
  renderOverlay,
  columnsClassName = "columns-1 sm:columns-2 lg:columns-3",
  showCaptions = true,
}: MasonryGalleryProps) {
  return (
    <ul className={cn("gap-4 md:gap-6", columnsClassName)}>
      {photos.map((photo, i) => (
        <motion.li
          key={photo.id}
          className="relative mb-4 break-inside-avoid md:mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -5% 0px" }}
          transition={{ duration: 0.9, ease: ease.luxe, delay: (i % 3) * 0.06 }}
        >
          <figure>
            <button
              type="button"
              onClick={() => onOpen(i)}
              className="group relative block w-full text-left"
              aria-label={`Open image: ${photo.caption}`}
            >
              <FrameImage
                photo={photo}
                hoverZoom
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 right-4 translate-y-2 text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                <span className="block text-eyebrow uppercase text-gold">{categoryLabel(photo.category)}</span>
                <span className="mt-1 block font-display text-xl">{photo.caption}</span>
              </span>
            </button>
            {renderOverlay?.(photo, i)}
            {showCaptions && (
              <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-xs text-mist">
                <span>{photo.caption}</span>
                <span className="shrink-0 uppercase tracking-[0.18em] text-ivory/50">{categoryLabel(photo.category)}</span>
              </figcaption>
            )}
          </figure>
        </motion.li>
      ))}
    </ul>
  );
}
