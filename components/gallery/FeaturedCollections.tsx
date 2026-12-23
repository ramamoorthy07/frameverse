import Link from "next/link";
import { HorizontalScroll } from "@/components/animations/HorizontalScroll";
import { FrameImage } from "@/components/ui/FrameImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryLabel } from "@/data/categories";
import { stories } from "@/data/stories";

export function FeaturedCollections() {
  return (
    <HorizontalScroll
      label="Featured collections"
      header={
        <div className="container-luxe">
          <SectionHeading eyebrow="Featured Collections" title="Complete stories, frame by frame" />
        </div>
      }
    >
      {stories.map((story, i) => (
        <div role="listitem" key={story.slug} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[34vw] xl:w-[28vw]">
          <Link href={`/stories/${story.slug}`} className="group block">
            <FrameImage
              photo={story.cover}
              fill
              hoverZoom
              sizes="(min-width: 1024px) 34vw, 78vw"
              className="aspect-[3/4]"
            />
            <div className="mt-5 flex items-baseline justify-between gap-4">
              <h3 className="text-3xl text-ivory transition-colors duration-500 group-hover:text-gold">{story.title}</h3>
              <span className="text-eyebrow text-gold">0{i + 1}</span>
            </div>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-mist">
              {categoryLabel(story.category)} · {story.photos.length} frames
            </p>
          </Link>
        </div>
      ))}
    </HorizontalScroll>
  );
}
