import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { stockPhotos, studioPhotos } from "@/data/photos";
import { cn } from "@/lib/cn";
import type { CategorySlug, Photo } from "@/types";

interface Tile {
  slug: CategorySlug;
  photo: Photo;
  /** Grid placement and aspect ratio. Mobile is always a single column. */
  layout: string;
  aspect: string;
  focus?: string;
}

const tiles: Tile[] = [
  { slug: "wedding", photo: studioPhotos.brideRed, layout: "md:col-span-7", aspect: "aspect-[4/5]", focus: "object-[50%_40%]" },
  { slug: "engagement", photo: studioPhotos.forehead, layout: "md:col-span-5 md:mt-40", aspect: "aspect-[3/4]" },
  { slug: "baby-shower", photo: stockPhotos.showerSaree, layout: "md:col-span-4", aspect: "aspect-[3/4]" },
  { slug: "maternity", photo: stockPhotos.maternitySaree, layout: "md:col-span-4 md:mt-24", aspect: "aspect-[4/5]" },
  { slug: "baby-shoot", photo: stockPhotos.babyWrapped, layout: "md:col-span-4", aspect: "aspect-[3/4]" },
  { slug: "birthday", photo: stockPhotos.birthdayCandles, layout: "md:col-span-5", aspect: "aspect-[4/5]", focus: "object-[50%_60%]" },
  { slug: "corporate", photo: stockPhotos.corporateSpeaker, layout: "md:col-span-7 md:mt-32", aspect: "aspect-[16/11]" },
];

export function FeaturedPortfolio() {
  return (
    <section id="featured-portfolio" aria-labelledby="featured-portfolio-title" className="section-y scroll-mt-16 bg-ink">
      <div className="container-luxe">
        <div className="mb-16 flex flex-col justify-between gap-8 md:mb-24 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Featured Portfolio"
            title={
              <span id="featured-portfolio-title">
                Seven ways to tell <em className="text-gold-soft">your</em> story
              </span>
            }
            description="From sacred wedding rituals to a newborn's first week, every category is approached with the same editorial care."
          />
          <Button href="/portfolio" variant="outline" className="self-start md:self-auto">
            View full portfolio
          </Button>
        </div>

        <ul className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12 md:gap-y-20">
          {tiles.map((tile, i) => {
            const category = categories.find((c) => c.slug === tile.slug)!;
            return (
              <li key={tile.slug} className={tile.layout}>
                <Link href={`/portfolio?category=${tile.slug}`} className="group block focus-visible:outline-none">
                  <ImageReveal delay={(i % 2) * 0.1}>
                    <FrameImage
                      photo={tile.photo}
                      fill
                      hoverZoom
                      sizes="(min-width: 768px) 58vw, 100vw"
                      className={cn(tile.aspect, "group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-4 group-focus-visible:outline-gold")}
                      imageClassName={tile.focus}
                    />
                  </ImageReveal>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-eyebrow uppercase text-mist">
                        <span className="text-gold">0{i + 1}</span> / Category
                      </p>
                      <h3 className="mt-2 text-3xl text-ivory transition-colors duration-500 group-hover:text-gold sm:text-4xl">
                        {category.label}
                      </h3>
                      <p className="mt-1 text-sm text-mist">{category.tagline}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-6 inline-flex size-11 shrink-0 items-center justify-center border border-line text-ivory transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:text-gold"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
                <PhotoCredit photo={tile.photo} className="mt-2" />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
