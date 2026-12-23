import { Parallax } from "@/components/animations/Parallax";
import { StaggerText } from "@/components/animations/StaggerText";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { studioPhotos } from "@/data/photos";
import { defaultEnquiryMessage, whatsappLink } from "@/lib/whatsapp";

export function FinalCTA() {
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden">
      <Parallax className="absolute inset-0 -z-10" speed={0.2}>
        <div className="relative h-full scale-125">
          <FrameImage photo={studioPhotos.coupleSilhouette} fill sizes="100vw" className="h-full" imageClassName="object-[50%_62%]" />
        </div>
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/70" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-transparent to-ink" />

      <div className="container-luxe flex min-h-[85svh] flex-col items-center justify-center py-32 text-center">
        <p className="text-eyebrow uppercase text-gold">Your story starts here</p>
        <h2 id="cta-title" className="mt-8 max-w-5xl text-display-xl text-ivory">
          <StaggerText lines={["Let's Create", "Something Timeless."]} lineClassName="block last:italic last:text-gold-soft" />
        </h2>
        <Reveal delay={0.3} className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <Button href="/book" size="lg" magnetic>
            Book Your Session
          </Button>
          <Button href={whatsappLink(defaultEnquiryMessage)} external size="lg" variant="outline" magnetic>
            <WhatsAppIcon size={16} /> WhatsApp us
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
