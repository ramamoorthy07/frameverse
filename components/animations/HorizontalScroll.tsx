"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalScrollProps {
  children: ReactNode;
  header?: ReactNode;
  label: string;
}

/**
 * Pins the section and converts vertical scroll into horizontal travel on large screens.
 * On touch devices, small screens and reduced motion it falls back to a native swipeable row.
 */
export function HorizontalScroll({ children, header, label }: HorizontalScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px) and (hover: hover)");
  const pinned = isDesktop && !reducedMotion;

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!pinned || !section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
    }, section);
    return () => ctx.revert();
  }, [pinned]);

  return (
    <section ref={sectionRef} aria-label={label} className="relative overflow-hidden bg-ink">
      <div className={pinned ? "flex h-svh flex-col justify-center gap-10" : "section-y flex flex-col gap-10"}>
        {header}
        <div
          ref={trackRef}
          className={
            pinned
              ? "flex w-max gap-6 px-[var(--spacing-gutter)] will-change-transform"
              : "no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-2"
          }
          tabIndex={pinned ? undefined : 0}
          role="list"
        >
          {children}
        </div>
      </div>
    </section>
  );
}
