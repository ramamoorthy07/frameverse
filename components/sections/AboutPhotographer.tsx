import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { PlaceholderBadge } from "@/components/ui/Feedback";
import { FrameImage } from "@/components/ui/FrameImage";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { stockPhotos } from "@/data/photos";
import { achievements } from "@/data/site";

export function AboutPhotographer({ showCta = true }: { showCta?: boolean }) {
  return (
    <section aria-labelledby="about-title" className="relative bg-ink">
      <div className="grid lg:min-h-svh lg:grid-cols-2">
        <div className="relative lg:sticky lg:top-0 lg:h-svh">
          <ImageReveal className="h-full">
            <FrameImage
              photo={stockPhotos.photographer}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/5] h-full lg:aspect-auto"
              imageClassName="object-[50%_35%]"
            />
          </ImageReveal>
          <div className="absolute bottom-4 left-4 flex flex-col items-start gap-2">
            <PlaceholderBadge>Placeholder portrait</PlaceholderBadge>
            <PhotoCredit photo={stockPhotos.photographer} />
          </div>
        </div>

        <div className="container-luxe flex flex-col justify-center gap-10 py-24 lg:max-w-none lg:px-20 xl:px-28">
          <Reveal>
            <Eyebrow>About the Photographer</Eyebrow>
            <h2 id="about-title" className="mt-6 text-display-sm text-ivory sm:text-display">
              I photograph feelings, <em className="text-gold-soft">not poses.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 text-lead text-mist">
            <p>
              Hello, and welcome to Vizha Studio. Behind every gallery here is a simple belief: the photographs you treasure most
              are rarely the perfect ones. They are the honest ones.
            </p>
            <p>
              Whether it is a Tamil wedding full of rituals and laughter, a quiet maternity session, or a first birthday that
              descends into happy chaos, I work patiently and unobtrusively so your story can unfold naturally.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <blockquote className="border-l border-gold pl-6 font-display text-2xl italic leading-snug text-ivory sm:text-3xl">
              “Light, patience and trust. Everything else is just equipment.”
            </blockquote>
            <p className="mt-3 pl-6 text-eyebrow uppercase text-mist">Photography philosophy</p>
          </Reveal>

          {achievements.length > 0 && (
            <Reveal delay={0.2}>
              <dl className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
                {achievements.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <dt className="text-xs uppercase tracking-[0.2em] text-mist">{item.label}</dt>
                    <dd className="order-first mb-2 font-display text-3xl text-gold">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}

          {showCta && (
            <Reveal delay={0.25} className="flex flex-wrap gap-4">
              <Button href="/about" variant="outline">
                More about us
              </Button>
              <Button href="/contact" variant="ghost">
                Say hello <span aria-hidden="true">→</span>
              </Button>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
