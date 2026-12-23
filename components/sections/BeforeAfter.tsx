"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import afterImage from "@/public/images/compare/after.jpg";
import beforeImage from "@/public/images/compare/before.jpg";

const clamp = (value: number) => Math.min(100, Math.max(0, value));

export function BeforeAfter() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPosition(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const step = event.shiftKey ? 10 : 2;
    const keys: Record<string, number> = {
      ArrowLeft: position - step,
      ArrowDown: position - step,
      ArrowRight: position + step,
      ArrowUp: position + step,
      PageDown: position - 10,
      PageUp: position + 10,
      Home: 0,
      End: 100,
    };
    if (event.key in keys) {
      event.preventDefault();
      setPosition(clamp(keys[event.key]));
    }
  };

  return (
    <section aria-labelledby="compare-title" className="section-y bg-ink-2">
      <div className="container-luxe grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="The Craft"
            title={<span id="compare-title">Where the magic is finished</span>}
            description="Every image is individually colour graded and retouched by hand: balanced skin tones, sculpted light and rich, true-to-life colour that will not date."
          />
          <ul className="mt-10 space-y-3 text-sm text-mist">
            {["Colour grading & tonal balance", "Natural skin retouching", "Light shaping & detail recovery"].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs leading-relaxed text-mist/80">
            Drag the handle, or focus it and use the arrow keys. The “before” frame is a simulated unedited version of the final
            photograph, created for demonstration.
          </p>
        </div>

        <Reveal className="lg:col-span-7">
          <div
            ref={containerRef}
            className="relative aspect-[4/5] touch-pan-y select-none overflow-hidden bg-ink sm:aspect-[5/6]"
            onPointerDown={(event) => {
              dragging.current = true;
              event.currentTarget.setPointerCapture(event.pointerId);
              updateFromClientX(event.clientX);
            }}
            onPointerMove={(event) => dragging.current && updateFromClientX(event.clientX)}
            onPointerUp={() => (dragging.current = false)}
            onPointerCancel={() => (dragging.current = false)}
          >
            <Image
              src={afterImage}
              alt="After: the finished, colour-graded bridal portrait with rich violet tones"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              placeholder="blur"
              className="object-cover"
              draggable={false}
            />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
              <Image
                src={beforeImage}
                alt="Before: the same portrait with flat, muted colour as it might look straight from the camera"
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                placeholder="blur"
                className="object-cover"
                draggable={false}
              />
            </div>

            <span className="pointer-events-none absolute left-4 top-4 bg-ink/70 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.25em] text-ivory backdrop-blur">
              Before · simulated
            </span>
            <span className="pointer-events-none absolute right-4 top-4 bg-ink/70 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.25em] text-gold backdrop-blur">
              After
            </span>

            <div className="absolute inset-y-0 w-px bg-ivory/80" style={{ left: `${position}%` }}>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Before and after comparison"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                aria-valuetext={`${Math.round(position)}% showing the before image`}
                onKeyDown={onKeyDown}
                className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-ivory/70 bg-ink/60 text-ivory backdrop-blur transition-colors hover:border-gold hover:text-gold focus-visible:border-gold focus-visible:text-gold"
              >
                <ChevronsLeftRight aria-hidden="true" className="size-5" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
