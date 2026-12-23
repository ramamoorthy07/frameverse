import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface BookingProgressProps {
  steps: string[];
  current: number;
  onStepClick: (index: number) => void;
}

export function BookingProgress({ steps, current, onStepClick }: BookingProgressProps) {
  return (
    <nav aria-label="Booking progress">
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-mist sm:hidden">
        Step {current + 1} of {steps.length}: <span className="text-ivory">{steps[current]}</span>
      </p>
      <div className="relative mb-6 h-px bg-line sm:hidden">
        <div className="absolute inset-y-0 left-0 bg-gold transition-all duration-700" style={{ width: `${((current + 1) / steps.length) * 100}%` }} />
      </div>
      <ol className="hidden grid-cols-5 gap-2 sm:grid">
        {steps.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => onStepClick(i)}
                disabled={i > current}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "group flex w-full flex-col gap-3 border-t pt-4 text-left transition-colors duration-500 disabled:cursor-default",
                  active ? "border-gold" : done ? "border-gold/50" : "border-line",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-7 items-center justify-center rounded-full border text-[0.7rem]",
                    active ? "border-gold text-gold" : done ? "border-gold/50 bg-gold/10 text-gold" : "border-line text-mist",
                  )}
                >
                  {done ? <Check aria-hidden="true" className="size-3.5" /> : i + 1}
                </span>
                <span className={cn("text-[0.7rem] uppercase tracking-[0.2em]", active ? "text-ivory" : "text-mist")}>
                  {label}
                  {done && <span className="sr-only"> (completed)</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
