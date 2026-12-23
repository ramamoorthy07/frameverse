"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const toISODate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromISODate = (value: string) => new Date(`${value}T00:00:00`);
const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

interface CalendarProps {
  value: string;
  onChange: (value: string) => void;
  onMonthChange?: (month: string) => void;
  unavailable?: string[];
  labelledBy: string;
  invalid?: boolean;
}

/** Accessible date grid: roving focus with arrow keys, Home/End for week bounds, PageUp/PageDown for months. */
export function Calendar({ value, onChange, onMonthChange, unavailable = [], labelledBy, invalid }: CalendarProps) {
  const today = useMemo(() => startOfToday(), []);
  const initial = value ? fromISODate(value) : today;
  const [view, setView] = useState(new Date(initial.getFullYear(), initial.getMonth(), 1));
  const [focusDate, setFocusDate] = useState(initial);
  const gridRef = useRef<HTMLTableElement>(null);
  const shouldFocus = useRef(false);
  const blocked = useMemo(() => new Set(unavailable), [unavailable]);

  const monthKey = `${view.getFullYear()}-${String(view.getMonth() + 1).padStart(2, "0")}`;
  useEffect(() => {
    onMonthChange?.(monthKey);
  }, [monthKey, onMonthChange]);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    gridRef.current?.querySelector<HTMLButtonElement>(`[data-date="${toISODate(focusDate)}"]`)?.focus();
  }, [focusDate]);

  const weeks = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(start, w * 7 + d)));
  }, [view]);

  const isDisabled = (d: Date) => d < today || blocked.has(toISODate(d));

  const moveFocus = (next: Date) => {
    if (next < today) next = today;
    shouldFocus.current = true;
    setFocusDate(next);
    if (next.getMonth() !== view.getMonth() || next.getFullYear() !== view.getFullYear()) {
      setView(new Date(next.getFullYear(), next.getMonth(), 1));
    }
  };

  const onKeyDown = (event: React.KeyboardEvent, d: Date) => {
    const map: Record<string, () => Date> = {
      ArrowRight: () => addDays(d, 1),
      ArrowLeft: () => addDays(d, -1),
      ArrowDown: () => addDays(d, 7),
      ArrowUp: () => addDays(d, -7),
      Home: () => addDays(d, -((d.getDay() + 6) % 7)),
      End: () => addDays(d, 6 - ((d.getDay() + 6) % 7)),
      PageDown: () => new Date(d.getFullYear(), d.getMonth() + 1, d.getDate()),
      PageUp: () => new Date(d.getFullYear(), d.getMonth() - 1, d.getDate()),
    };
    if (map[event.key]) {
      event.preventDefault();
      moveFocus(map[event.key]());
    }
  };

  const canGoBack = view > new Date(today.getFullYear(), today.getMonth(), 1);
  const monthLabel = view.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  return (
    <div className={cn("border p-4 sm:p-6", invalid ? "border-danger/60" : "border-line")}>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          disabled={!canGoBack}
          aria-label="Previous month"
          className="inline-flex size-11 items-center justify-center text-ivory hover:text-gold disabled:opacity-30"
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <p className="font-display text-2xl text-ivory" aria-live="polite">
          {monthLabel}
        </p>
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          aria-label="Next month"
          className="inline-flex size-11 items-center justify-center text-ivory hover:text-gold"
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      <table ref={gridRef} role="grid" aria-labelledby={labelledBy} className="w-full table-fixed border-collapse text-center">
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th key={day} scope="col" className="pb-2 text-[0.65rem] font-normal uppercase tracking-[0.15em] text-mist">
                <abbr title={day} className="no-underline">
                  {day.slice(0, 2)}
                </abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, w) => (
            <tr key={w}>
              {week.map((d) => {
                const iso = toISODate(d);
                const outside = d.getMonth() !== view.getMonth();
                const disabled = isDisabled(d);
                const selected = iso === value;
                const focusable = iso === toISODate(focusDate) || (!value && iso === toISODate(today));
                return (
                  <td key={iso} className="p-0.5">
                    <button
                      type="button"
                      data-date={iso}
                      tabIndex={focusable ? 0 : -1}
                      disabled={disabled}
                      aria-pressed={selected}
                      aria-label={d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      onClick={() => {
                        setFocusDate(d);
                        onChange(iso);
                      }}
                      onKeyDown={(e) => onKeyDown(e, d)}
                      className={cn(
                        "inline-flex aspect-square w-full min-h-10 items-center justify-center text-sm transition-colors duration-300",
                        selected && "bg-gold text-ink",
                        !selected && !disabled && "text-ivory hover:bg-ivory/10",
                        outside && !selected && "text-mist/50",
                        disabled && "cursor-not-allowed text-mist/25 line-through",
                        iso === toISODate(today) && !selected && "ring-1 ring-inset ring-gold/40",
                      )}
                    >
                      {d.getDate()}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
