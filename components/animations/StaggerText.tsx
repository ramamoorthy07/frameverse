"use client";

import { motion } from "motion/react";
import { duration, ease, stagger } from "@/lib/tokens";

interface StaggerTextProps {
  /** Each entry renders on its own line. */
  lines: string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

/** Reveals words from behind a mask, line by line. Screen readers get the plain text. */
export function StaggerText({ lines, className, lineClassName, delay = 0, immediate = false }: StaggerTextProps) {
  let wordIndex = 0;
  const trigger = immediate
    ? { animate: "visible" as const }
    : { whileInView: "visible" as const, viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <motion.span className={className} initial="hidden" {...trigger}>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => (
          <span key={lineIndex} className={lineClassName ?? "block"}>
            {line.split(" ").map((word, i) => {
              const index = wordIndex++;
              return (
                <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <motion.span
                    className="inline-block will-change-transform"
                    variants={{
                      hidden: { y: "110%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: { duration: duration.reveal, ease: ease.luxe, delay: delay + index * stagger.text },
                      },
                    }}
                  >
                    {word}
                  </motion.span>
                  {"\u00A0"}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </motion.span>
  );
}
