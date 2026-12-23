import type { MetadataRoute } from "next";
import { stories } from "@/data/stories";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/portfolio", "/stories", "/services", "/about", "/book", "/contact", "/discover", "/privacy", "/terms"];
  return [
    ...pages.map((path) => ({
      url: absoluteUrl(path || "/"),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "/privacy" || path === "/terms" ? 0.3 : 0.8,
    })),
    ...stories.map((story) => ({ url: absoluteUrl(`/stories/${story.slug}`), changeFrequency: "yearly" as const, priority: 0.7 })),
  ];
}
