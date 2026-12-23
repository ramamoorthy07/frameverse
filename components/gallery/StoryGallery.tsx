"use client";

import { useState } from "react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import type { Photo } from "@/types";

export function StoryGallery({ photos, slug }: { photos: Photo[]; slug: string }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <MasonryGallery photos={photos} onOpen={setIndex} columnsClassName="columns-1 sm:columns-2" showCaptions />
      <Lightbox
        photos={photos}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
        shareUrl={() => `/stories/${slug}`}
      />
    </>
  );
}
