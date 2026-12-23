"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/tokens";

/**
 * Image-led service index. On desktop the large frame follows hover/focus;
 * on touch screens each service shows its own image inline, so nothing depends on hover.
 */
export function ServicesShowcase() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section aria-labelledby="services-title" className="section-y bg-ink">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Services"
          title={<span id="services-title">Crafted for every celebration</span>}
          description="Each service includes thoughtful direction, meticulous editing and a private online gallery. Choose a package or let us tailor one for you."
          className="mb-16 md:mb-24"
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: ease.luxe }}
                  >
                    <FrameImage photo={current.image} fill sizes="40vw" className="h-full" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="font-display text-xl italic text-ivory/80">{current.shortDescription}</p>
                <PhotoCredit photo={current.image} />
              </div>
            </div>
          </div>

          <ol className="lg:col-span-7">
            {services.map((service, i) => (
              <li
                key={service.slug}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group border-t border-line py-10 transition-colors duration-500 last:border-b",
                  active === i ? "lg:border-gold/60" : "",
                )}
              >
                <div className="mb-6 lg:hidden">
                  <FrameImage photo={service.image} fill sizes="100vw" className="aspect-[16/10]" />
                  <PhotoCredit photo={service.image} className="mt-2" />
                </div>

                <div className="flex items-baseline gap-6">
                  <span className="text-eyebrow text-gold">0{i + 1}</span>
                  <div className="flex-1">
                    <h3
                      className={cn(
                        "text-4xl transition-colors duration-500 sm:text-5xl",
                        active === i ? "text-ivory lg:text-gold-soft" : "text-ivory lg:text-ivory/60",
                      )}
                    >
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-xl text-mist">{service.description}</p>

                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-ivory/70">
                      {service.packages.map((pkg) => (
                        <li key={pkg.id} className="flex items-center gap-2">
                          <span aria-hidden="true" className="size-1 bg-gold" />
                          {pkg.name}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href={`/book?service=${service.slug}`} magnetic>
                        Enquire
                      </Button>
                      <Button href={`/services#${service.slug}`} variant="ghost">
                        Package details <span aria-hidden="true">→</span>
                      </Button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
