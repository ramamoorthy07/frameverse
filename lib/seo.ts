import type { Metadata } from "next";
import { site } from "@/data/site";
import type { Photo, Story } from "@/types";

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url: path },
    twitter: { title: `${title} | ${site.name}`, description },
  };
}

export const photoUrl = (photo: Photo) =>
  typeof photo.src === "string" ? photo.src : absoluteUrl(photo.src.src);

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.contact.phoneDisplay,
    email: site.contact.email,
    image: absoluteUrl("/opengraph-image.jpg"),
    sameAs: [site.social.instagram],
    knowsAbout: [
      "Wedding photography",
      "Engagement photography",
      "Birthday photography",
      "Baby shower photography",
      "Newborn and baby photography",
      "Maternity photography",
      "Corporate event photography",
    ],
  };
}

export function galleryJsonLd(name: string, photos: Photo[], path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name,
    url: absoluteUrl(path),
    image: photos.slice(0, 20).map((p) => ({
      "@type": "ImageObject",
      contentUrl: photoUrl(p),
      description: p.alt,
      ...(p.credit ? { creator: { "@type": "Person", name: p.credit.name } } : {}),
    })),
  };
}

export function storyJsonLd(story: Story) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: story.title,
    headline: story.subtitle,
    abstract: story.excerpt,
    url: absoluteUrl(`/stories/${story.slug}`),
    image: photoUrl(story.cover),
    creator: { "@type": "Organization", name: site.name },
  };
}

/** Serialises JSON-LD safely for inline <script> tags. */
export const jsonLd = (data: unknown) => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});
