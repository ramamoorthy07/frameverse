import { ArrowDown } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { StaggerText } from "@/components/animations/StaggerText";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { studioPhotos } from "@/data/photos";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-svh items-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <FrameImage
          photo={studioPhotos.brideMirror}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="h-full"
          imageClassName="object-[30%_28%] motion-safe:animate-slow-zoom"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
      </div>

      <div className="container-luxe relative pb-24 pt-40 sm:pb-28 lg:pb-32">
        <Reveal y={12} className="mb-8">
          <p className="flex items-center gap-4 text-eyebrow uppercase text-gold">
            <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
            {site.tagline}
          </p>
        </Reveal>

        <h1 id="hero-title" className="max-w-5xl text-display-xl text-ivory">
          <StaggerText immediate delay={0.2} lines={["Life Moves Fast."]} />
          <StaggerText immediate delay={0.55} lines={["We Make It Timeless."]} lineClassName="block italic text-gold-soft" />
        </h1>

        <Reveal delay={0.9} y={16}>
          <p className="mt-8 max-w-xl text-lead text-ivory/80">
            Capturing authentic emotions, extraordinary moments, and stories that deserve to live forever.
          </p>
        </Reveal>

        <Reveal delay={1.1} y={16} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/portfolio" size="lg" magnetic>
            Explore Portfolio
          </Button>
          <Button href="/book" size="lg" variant="outline" magnetic>
            Book a Session
          </Button>
        </Reveal>
      </div>

      <a
        href="#featured-portfolio"
        className="absolute bottom-8 right-[var(--spacing-gutter)] hidden flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.3em] text-ivory/70 transition-colors hover:text-gold sm:flex"
        aria-label="Scroll to featured portfolio"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span aria-hidden="true" className="relative h-16 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-0 bg-gold motion-safe:animate-scroll-cue" />
        </span>
        <ArrowDown aria-hidden="true" className="size-3" />
      </a>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink" />
    </section>
  );
}
