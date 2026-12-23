import type { Photo } from "@/types";
import { cn } from "@/lib/cn";

/** Attribution for Unsplash stock photography, as requested by the Unsplash guidelines. */
export function PhotoCredit({ photo, className }: { photo: Photo; className?: string }) {
  if (!photo.credit) return null;
  return (
    <p className={cn("text-[0.65rem] tracking-wide text-ivory/60", className)}>
      Photo:{" "}
      <a href={photo.credit.url} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-gold hover:underline">
        {photo.credit.name}
      </a>{" "}
      on{" "}
      <a
        href="https://unsplash.com/?utm_source=vizhastudio&utm_medium=referral"
        target="_blank"
        rel="noopener noreferrer"
        className="underline-offset-2 hover:text-gold hover:underline"
      >
        Unsplash
      </a>
    </p>
  );
}
