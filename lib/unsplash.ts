import type { CategorySlug, Photo } from "@/types";

/** Must match the `search` value allowed in next.config.ts remotePatterns. */
export const UNSPLASH_QUERY = "?fm=jpg&fit=max&w=2000&q=80";
const MAX_WIDTH = 2000;

interface UnsplashInput {
  id: string;
  base: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: CategorySlug;
  tags: string[];
  photographer: string;
  username: string;
}

export function unsplashPhoto(input: UnsplashInput): Photo {
  const scale = Math.min(1, MAX_WIDTH / input.width);
  return {
    id: input.id,
    src: `${input.base}${UNSPLASH_QUERY}`,
    width: Math.round(input.width * scale),
    height: Math.round(input.height * scale),
    alt: input.alt,
    caption: input.caption,
    category: input.category,
    tags: input.tags,
    credit: {
      name: input.photographer,
      url: `https://unsplash.com/@${input.username}?utm_source=vizhastudio&utm_medium=referral`,
    },
  };
}
