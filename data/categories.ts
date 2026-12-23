import type { Category, CategorySlug } from "@/types";

export const categories: Category[] = [
  { slug: "wedding", label: "Wedding", tagline: "Rituals, laughter and vows, told in full." },
  { slug: "engagement", label: "Engagement", tagline: "The first chapter, beautifully lit." },
  { slug: "birthday", label: "Birthday", tagline: "Candles, chaos and pure joy." },
  { slug: "baby-shower", label: "Baby Shower", tagline: "Blessings, garlands and gentle anticipation." },
  { slug: "baby-shoot", label: "Baby Shoot", tagline: "Tiny hands, fleeting moments." },
  { slug: "maternity", label: "Maternity", tagline: "Celebrating the wait with grace." },
  { slug: "corporate", label: "Corporate Events", tagline: "Conferences, launches and leadership." },
];

export const categoryLabel = (slug: CategorySlug) =>
  categories.find((c) => c.slug === slug)?.label ?? slug;

export const isCategorySlug = (value: string | null | undefined): value is CategorySlug =>
  !!value && categories.some((c) => c.slug === value);
