import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { InstagramIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { studioPhotos as s } from "@/data/photos";
import { site } from "@/data/site";

const grid = [s.groomWatch, s.brideLavender, s.coupleSilhouette, s.bridePattern, s.groomStanding, s.forehead];

export function InstagramGrid() {
  return (
    <section aria-labelledby="instagram-title" className="section-y bg-ink-2">
      <div className="container-luxe">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="On Instagram"
            title={<span id="instagram-title">Follow the frames</span>}
            description="Recent work, behind-the-scenes moments and new stories, shared first on Instagram."
          />
          <Button href={site.social.instagram} external variant="outline" className="self-start md:self-auto">
            <InstagramIcon size={16} /> Follow on Instagram
          </Button>
        </div>

        <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
          {grid.map((photo, i) => (
            <Reveal as="li" key={photo.id} delay={i * 0.05}>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
                aria-label={`View on Instagram: ${photo.caption}`}
              >
                <FrameImage photo={photo} fill hoverZoom sizes="(min-width: 1024px) 16vw, (min-width: 768px) 33vw, 50vw" className="aspect-square" />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-ink/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-ink/50 group-hover:opacity-100 group-focus-visible:bg-ink/50 group-focus-visible:opacity-100"
                >
                  <InstagramIcon size={28} />
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
