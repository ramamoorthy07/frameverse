import Image from "next/image";
import type { Photo } from "@/types";
import { cn } from "@/lib/cn";

interface FrameImageProps {
  photo: Photo;
  sizes: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  /** Fill the parent box (parent must be positioned and sized). */
  fill?: boolean;
  hoverZoom?: boolean;
  quality?: 60 | 75 | 85;
}

/** next/image wrapper used for every photograph so sizing, blur placeholders and hover behaviour stay consistent. */
export function FrameImage({
  photo,
  sizes,
  className,
  imageClassName,
  priority = false,
  fill = false,
  hoverZoom = false,
  quality = 75,
}: FrameImageProps) {
  const isStatic = typeof photo.src !== "string";
  const common = {
    src: photo.src,
    alt: photo.alt,
    sizes,
    quality,
    preload: priority,
    ...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {}),
    placeholder: isStatic ? ("blur" as const) : ("empty" as const),
    className: cn(
      "object-cover",
      hoverZoom && "transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]",
      imageClassName,
    ),
  };

  return (
    <div className={cn("relative overflow-hidden bg-ink-2", className)}>
      {fill ? (
        <Image {...common} fill alt={photo.alt} />
      ) : (
        <Image {...common} width={photo.width} height={photo.height} alt={photo.alt} className={cn(common.className, "h-auto w-full")} />
      )}
    </div>
  );
}
