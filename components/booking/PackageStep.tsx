import { Check } from "lucide-react";
import { findService, PACKAGE_NOTE } from "@/data/services";
import { cn } from "@/lib/cn";
import type { StepProps } from "@/components/booking/types";

export function PackageStep({ draft, errors, update }: StepProps) {
  const service = draft.service ? findService(draft.service) : undefined;
  if (!service) return null;

  return (
    <fieldset aria-describedby={errors.packageId ? "package-error" : "package-note"}>
      <legend className="font-display text-display-sm text-ivory">Choose a {service.title.toLowerCase()} package</legend>
      <p id="package-note" className="mt-3 max-w-2xl text-mist">
        {PACKAGE_NOTE}
      </p>
      {errors.packageId && (
        <p id="package-error" className="mt-4 text-sm text-danger">
          {errors.packageId}
        </p>
      )}

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {service.packages.map((pkg, i) => {
          const selected = draft.packageId === pkg.id;
          return (
            <label
              key={pkg.id}
              className={cn(
                "relative flex cursor-pointer flex-col gap-4 border p-6 transition-colors duration-500 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-gold",
                selected ? "border-gold bg-gold/5" : "border-line hover:border-ivory/40",
              )}
            >
              <input
                type="radio"
                name="package"
                value={pkg.id}
                checked={selected}
                onChange={() => update("packageId", pkg.id)}
                className="sr-only"
              />
              <span className="flex items-center justify-between">
                <span className="text-eyebrow uppercase text-gold">Tier 0{i + 1}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-6 items-center justify-center rounded-full border",
                    selected ? "border-gold bg-gold text-ink" : "border-line",
                  )}
                >
                  {selected && <Check className="size-3.5" />}
                </span>
              </span>
              <span className="font-display text-3xl text-ivory">{pkg.name}</span>
              <span className="text-sm text-mist">{pkg.summary}</span>
              <ul className="space-y-2 text-sm text-ivory/80">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-2 text-xs uppercase tracking-[0.2em] text-gold">Pricing on request</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
