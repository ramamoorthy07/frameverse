import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { StaggerText } from "@/components/animations/StaggerText";
import { StoryGallery } from "@/components/gallery/StoryGallery";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { ShareButton } from "@/components/ui/ShareButton";
import { categoryLabel } from "@/data/categories";
import { findStory, stories } from "@/data/stories";
import { jsonLd, photoUrl, storyJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: PageProps<"/stories/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.excerpt,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: {
      type: "article",
      title: story.title,
      description: story.excerpt,
      images: [{ url: photoUrl(story.cover), alt: story.cover.alt }],
    },
  };
}

export default async function StoryPage({ params }: PageProps<"/stories/[slug]">) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();

  const index = stories.findIndex((s) => s.slug === story.slug);
  const next = stories[(index + 1) % stories.length];

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(storyJsonLd(story))} />

      <header className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <FrameImage
            photo={story.cover}
            fill
            priority
            quality={85}
            sizes="100vw"
            className="h-full"
            imageClassName="object-[50%_30%] motion-safe:animate-slow-zoom"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/30" />
        </div>
        <div className="container-luxe pb-20 pt-40">
          <Link
            href="/stories"
            className="mb-10 inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.2em] text-ivory/70 hover:text-gold"
          >
            <ArrowLeft aria-hidden="true" className="size-4" /> All stories
          </Link>
          <p className="text-eyebrow uppercase text-gold">{categoryLabel(story.category)} · Collection</p>
          <h1 className="mt-6 max-w-5xl text-display text-ivory md:text-display-xl">
            <StaggerText immediate lines={[story.title]} />
          </h1>
          <p className="mt-6 font-display text-2xl italic text-ivory/80">{story.subtitle}</p>
        </div>
      </header>

      <section aria-label="About this story" className="container-luxe grid gap-10 py-24 md:grid-cols-12">
        <Reveal className="md:col-span-4">
          <p className="text-eyebrow uppercase text-mist">{story.photos.length} frames</p>
          <ShareButton title={`${story.title} | Vizha Studio`} text={story.excerpt} className="mt-4" />
        </Reveal>
        <Reveal delay={0.1} className="space-y-6 text-lead text-ivory/85 md:col-span-8">
          {story.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </section>

      <section aria-label="Collection" className="container-luxe pb-24">
        <StoryGallery photos={story.photos} slug={story.slug} />
      </section>

      <nav aria-label="Next story" className="border-t border-line">
        <Link href={`/stories/${next.slug}`} className="group container-luxe flex flex-col gap-4 py-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-eyebrow uppercase text-mist">Next story</p>
            <p className="mt-4 font-display text-display-sm text-ivory transition-colors duration-500 group-hover:text-gold">
              {next.title}
            </p>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-gold">View collection →</span>
        </Link>
      </nav>

      <div className="container-luxe flex justify-center pb-20">
        <Button href={`/book?service=${story.category}`} size="lg" magnetic>
          Book a {categoryLabel(story.category).toLowerCase()} session
        </Button>
      </div>

      <FinalCTA />
    </article>
  );
}
