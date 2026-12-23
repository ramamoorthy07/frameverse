import type { StaticImageData } from "next/image";

export type CategorySlug =
  | "wedding"
  | "engagement"
  | "birthday"
  | "baby-shower"
  | "baby-shoot"
  | "maternity"
  | "corporate";

export interface Category {
  slug: CategorySlug;
  label: string;
  tagline: string;
}

export interface PhotoCredit {
  name: string;
  url: string;
}

export interface Photo {
  id: string;
  src: StaticImageData | string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: CategorySlug;
  /** Descriptive keywords used by search and the mock AI features. */
  tags: string[];
  /** Present for third-party stock images; studio work has no credit. */
  credit?: PhotoCredit;
  /** Path of the original file inside /public, used for authorised downloads. */
  file?: string;
}

export interface Story {
  slug: string;
  title: string;
  subtitle: string;
  category: CategorySlug;
  excerpt: string;
  body: string[];
  cover: Photo;
  photos: Photo[];
}

export interface ServicePackage {
  id: string;
  name: string;
  summary: string;
  inclusions: string[];
  /** Price in INR. Undefined means pricing is shared on enquiry. */
  priceFrom?: number;
}

export interface Service {
  slug: CategorySlug;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: Photo;
  packages: ServicePackage[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  occasion: string;
  portrait?: Photo;
  isPlaceholder: boolean;
}

export interface Achievement {
  value: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };
