"use client";

import { useSearchParams } from "next/navigation";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { isCategorySlug } from "@/data/categories";
import type { Photo } from "@/types";

/** Reads ?category= and ?photo= so filtered views and individual photos can be deep-linked. */
export function PortfolioGallery({ photos }: { photos: Photo[] }) {
  const params = useSearchParams();
  const category = params.get("category");
  return (
    <GalleryExplorer
      photos={photos}
      initialCategory={isCategorySlug(category) ? category : "all"}
      initialPhotoId={params.get("photo")}
    />
  );
}
