"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { CategoryFilter, type FilterValue } from "@/components/gallery/CategoryFilter";
import { Lightbox } from "@/components/gallery/Lightbox";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { ShareButton } from "@/components/ui/ShareButton";
import { categories, categoryLabel } from "@/data/categories";
import type { Photo } from "@/types";

interface GalleryExplorerProps {
  photos: Photo[];
  initialCategory?: FilterValue;
  initialPhotoId?: string | null;
}

/** Keeps the URL in sync without a server round-trip so filters and open photos are shareable. */
function syncUrl(category: FilterValue, photoId: string | null) {
  const url = new URL(window.location.href);
  if (category === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", category);
  if (photoId) url.searchParams.set("photo", photoId);
  else url.searchParams.delete("photo");
  window.history.replaceState(null, "", url);
}

export function GalleryExplorer({ photos, initialCategory = "all", initialPhotoId = null }: GalleryExplorerProps) {
  const [category, setCategory] = useState<FilterValue>(initialCategory);
  const [urlCategory, setUrlCategory] = useState(initialCategory);
  if (initialCategory !== urlCategory) {
    setUrlCategory(initialCategory);
    setCategory(initialCategory);
  }
  const filtered = useMemo(
    () => (category === "all" ? photos : photos.filter((p) => p.category === category)),
    [photos, category],
  );
  const [openIndex, setOpenIndex] = useState<number | null>(() => {
    if (!initialPhotoId) return null;
    const index = filtered.findIndex((p) => p.id === initialPhotoId);
    return index >= 0 ? index : null;
  });

  const counts = useMemo(() => {
    const result = { all: photos.length } as Record<FilterValue, number>;
    for (const c of categories) result[c.slug] = photos.filter((p) => p.category === c.slug).length;
    return result;
  }, [photos]);

  const changeCategory = (value: FilterValue) => {
    setCategory(value);
    setOpenIndex(null);
    syncUrl(value, null);
  };

  const openAt = useCallback(
    (index: number | null) => {
      setOpenIndex(index);
      syncUrl(category, index === null ? null : filtered[index]?.id ?? null);
    },
    [category, filtered],
  );

  const shareTitle = category === "all" ? "Vizha Studio portfolio" : `${categoryLabel(category)} photography | Vizha Studio`;

  return (
    <div>
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <CategoryFilter value={category} onChange={changeCategory} counts={counts} />
        <ShareButton title={shareTitle} text="Explore this photography collection" className="shrink-0 self-start md:self-auto" />
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? "photograph" : "photographs"}
        {category !== "all" ? ` in ${categoryLabel(category)}` : ""}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={category}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <MasonryGallery photos={filtered} onOpen={openAt} />
        </motion.div>
      </AnimatePresence>

      <Lightbox
        photos={filtered}
        index={openIndex}
        onClose={() => openAt(null)}
        onIndexChange={openAt}
        shareUrl={(photo) => `/portfolio?${category !== "all" ? `category=${category}&` : ""}photo=${photo.id}`}
      />
    </div>
  );
}
