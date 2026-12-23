"use client";

import { motion } from "motion/react";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";
import type { CategorySlug } from "@/types";

export type FilterValue = CategorySlug | "all";

interface CategoryFilterProps {
  value: FilterValue;
  onChange: (value: FilterValue) => void;
  counts: Record<FilterValue, number>;
}

export function CategoryFilter({ value, onChange, counts }: CategoryFilterProps) {
  const options: { value: FilterValue; label: string }[] = [
    { value: "all", label: "All work" },
    ...categories.map((c) => ({ value: c.slug, label: c.label })),
  ];

  return (
    <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-[var(--spacing-gutter)] overflow-x-auto px-[var(--spacing-gutter)]">
      <ul className="flex w-max gap-1 border-b border-line">
        {options.map((option) => {
          const active = option.value === value;
          return (
            <li key={option.value}>
              <button
                type="button"
                onClick={() => onChange(option.value)}
                aria-pressed={active}
                className={cn(
                  "relative inline-flex min-h-12 items-center gap-2 px-4 text-[0.75rem] uppercase tracking-[0.2em] transition-colors duration-300",
                  active ? "text-ivory" : "text-mist hover:text-ivory",
                )}
              >
                {option.label}
                <sup className="text-[0.6rem] text-gold">{counts[option.value] ?? 0}</sup>
                {active && (
                  <motion.span
                    layoutId="category-underline"
                    className="absolute inset-x-3 -bottom-px h-px bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 36 }}
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
