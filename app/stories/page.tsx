import Link from "next/link";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FrameImage } from "@/components/ui/FrameImage";
import { categoryLabel } from "@/data/categories";
import { stories } from "@/data/stories";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Stories",
  description: "Complete photography collections from weddings, engagements and portrait sessions by Vizha Studio.",
  path: "/stories",
});

export default function StoriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Stories"
        title={["Every collection,", "a chapter"]}
        description="Open a story to experience the full collection, from the first quiet frame to the last."
      />
      <section aria-label="All stories" className="container-luxe pb-[var(--spacing-section)]">
        <ul className="grid gap-x-8 gap-y-20 md:grid-cols-2">
          {stories.map((story, i) => (
            <li key={story.slug} className={cn(i % 2 === 1 && "md:mt-32")}>
              <Link href={`/stories/${story.slug}`} className="group block">
                <ImageReveal>
                  <FrameImage photo={story.cover} fill hoverZoom sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/5]" />
                </ImageReveal>
                <p className="mt-6 text-eyebrow uppercase text-gold">
                  {categoryLabel(story.category)} · {story.photos.length} frames
                </p>
                <h2 className="mt-3 text-display-sm text-ivory transition-colors duration-500 group-hover:text-gold">{story.title}</h2>
                <p className="mt-2 font-display text-xl italic text-ivory/70">{story.subtitle}</p>
                <p className="mt-4 max-w-md text-mist">{story.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCTA />
    </>
  );
}
