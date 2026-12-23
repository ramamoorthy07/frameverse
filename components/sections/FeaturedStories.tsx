import Link from "next/link";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categoryLabel } from "@/data/categories";
import { stories } from "@/data/stories";
import { cn } from "@/lib/cn";

export function FeaturedStories({ limit = 3 }: { limit?: number }) {
  return (
    <section aria-labelledby="stories-title" className="section-y bg-ink-2">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Featured Stories"
          title={<span id="stories-title">Moments, held still</span>}
          description="Each story is a complete collection: the rituals, the in-between glances and the portraits that become heirlooms."
          className="mb-20 md:mb-28"
        />

        <div className="flex flex-col gap-24 md:gap-36">
          {stories.slice(0, limit).map((story, i) => {
            const flipped = i % 2 === 1;
            return (
              <article key={story.slug} className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
                <Link
                  href={`/stories/${story.slug}`}
                  className={cn("group block md:col-span-7", flipped && "md:order-2")}
                  aria-label={`Open the story: ${story.title}`}
                >
                  <Parallax className="aspect-[4/5] md:aspect-[5/6]" speed={0.14}>
                    <div className="relative h-full scale-[1.14]">
                      <FrameImage
                        photo={story.cover}
                        fill
                        hoverZoom
                        sizes="(min-width: 768px) 58vw, 100vw"
                        className="h-full"
                      />
                    </div>
                  </Parallax>
                </Link>

                <Reveal className={cn("md:col-span-5", flipped ? "md:order-1 md:pr-8" : "md:pl-8")}>
                  <p className="text-eyebrow uppercase text-gold">
                    Story 0{i + 1} · {categoryLabel(story.category)}
                  </p>
                  <h3 className="mt-5 text-display-sm text-ivory">{story.title}</h3>
                  <p className="mt-3 font-display text-xl italic text-ivory/70">{story.subtitle}</p>
                  <p className="mt-6 max-w-md text-mist">{story.excerpt}</p>
                  <Button href={`/stories/${story.slug}`} variant="ghost" className="mt-8 -ml-6">
                    View the collection <span aria-hidden="true">→</span>
                  </Button>
                </Reveal>
              </article>
            );
          })}
        </div>

        <div className="mt-24 flex justify-center">
          <Button href="/stories" variant="outline">
            All stories
          </Button>
        </div>
      </div>
    </section>
  );
}
