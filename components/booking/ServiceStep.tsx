import { FrameImage } from "@/components/ui/FrameImage";
import { services } from "@/data/services";
import { cn } from "@/lib/cn";
import type { StepProps } from "@/components/booking/types";

export function ServiceStep({ draft, errors, update }: StepProps) {
  return (
    <fieldset aria-describedby={errors.service ? "service-error" : undefined}>
      <legend className="font-display text-display-sm text-ivory">Which story are we telling?</legend>
      <p className="mt-3 text-mist">Choose the photography service you are interested in.</p>
      {errors.service && (
        <p id="service-error" className="mt-4 text-sm text-danger">
          {errors.service}
        </p>
      )}
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {services.map((service) => {
          const selected = draft.service === service.slug;
          return (
            <label
              key={service.slug}
              className={cn(
                "group relative block cursor-pointer outline-offset-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold",
              )}
            >
              <input
                type="radio"
                name="service"
                value={service.slug}
                checked={selected}
                onChange={() => {
                  update("service", service.slug);
                  if (!draft.packageId.startsWith(service.slug)) update("packageId", "");
                }}
                className="sr-only"
              />
              <FrameImage
                photo={service.image}
                fill
                hoverZoom
                sizes="(min-width: 1024px) 22vw, 45vw"
                className={cn("aspect-[3/4] transition-opacity duration-500", draft.service && !selected && "opacity-50")}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 border transition-colors duration-500",
                  selected ? "border-2 border-gold" : "border-transparent",
                )}
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12">
                <span className="block font-display text-xl text-ivory sm:text-2xl">{service.title}</span>
                <span className="mt-1 hidden text-xs text-mist sm:block">{service.shortDescription}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
