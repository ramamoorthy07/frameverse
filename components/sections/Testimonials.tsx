"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PlaceholderBadge } from "@/components/ui/Feedback";
import { FrameImage } from "@/components/ui/FrameImage";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = testimonials.length;
  const current = testimonials[index];
  const hasPlaceholders = testimonials.some((t) => t.isPlaceholder);

  const go = (next: number) => {
    setDirection(next > index || (index === total - 1 && next === 0) ? 1 : -1);
    setIndex((next + total) % total);
  };

  return (
    <section aria-labelledby="testimonials-title" aria-roledescription="carousel" className="section-y relative overflow-hidden bg-ink">
      <div className="container-luxe">
        <div className="flex flex-col items-center gap-6 text-center">
          <Eyebrow className="justify-center">Kind Words</Eyebrow>
          <h2 id="testimonials-title" className="text-display-sm text-ivory">
            In their words
          </h2>
          {hasPlaceholders && (
            <PlaceholderBadge>Sample testimonials · placeholders until genuine reviews are added</PlaceholderBadge>
          )}
        </div>

        <div className="relative mx-auto mt-16 min-h-[22rem] max-w-4xl sm:min-h-[18rem]" aria-live="polite">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.figure
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.7, ease: ease.luxe }}
              className="flex flex-col items-center text-center"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
            >
              <span aria-hidden="true" className="font-display text-7xl leading-none text-gold/60">
                “
              </span>
              <blockquote className="mt-2 font-display text-2xl leading-snug text-ivory sm:text-3xl md:text-4xl">
                {current.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                {current.portrait ? (
                  <FrameImage photo={current.portrait} fill sizes="56px" className="size-14 rounded-full" />
                ) : (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-14 items-center justify-center rounded-full border border-gold/50 font-display text-xl text-gold"
                  >
                    {current.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                )}
                <span className="text-left">
                  <span className="block text-sm text-ivory">
                    {current.name}
                    {current.isPlaceholder && <span className="text-mist"> (placeholder)</span>}
                  </span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-mist">{current.occasion}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous testimonial"
            className="inline-flex size-12 items-center justify-center border border-line text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <div className="flex gap-1" role="group" aria-label="Choose testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className="group inline-flex size-11 items-center justify-center"
              >
                <span className={cn("h-px transition-all duration-500", i === index ? "w-8 bg-gold" : "w-4 bg-ivory/30 group-hover:bg-ivory/60")} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next testimonial"
            className="inline-flex size-12 items-center justify-center border border-line text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
