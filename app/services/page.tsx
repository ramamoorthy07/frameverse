import { ImageReveal } from "@/components/animations/ImageReveal";
import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Button } from "@/components/ui/Button";
import { FrameImage } from "@/components/ui/FrameImage";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { PhotoCredit } from "@/components/ui/PhotoCredit";
import { PACKAGE_NOTE, services } from "@/data/services";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Services & Packages",
  description:
    "Wedding, engagement, birthday, baby shower, baby shoot, maternity and corporate event photography packages from Vizha Studio.",
  path: "/services",
});

const formatPrice = (value?: number) =>
  value === undefined
    ? "Pricing on request"
    : `From ${new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value)}`;

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title={["Photography for", "every milestone"]}
        description="Seven specialities, one standard of care. Explore what each service includes, then enquire to receive a tailored proposal."
      >
        <nav aria-label="Jump to service" className="flex flex-wrap gap-x-6 gap-y-2">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`} className="inline-flex min-h-11 items-center text-xs uppercase tracking-[0.2em] text-mist hover:text-gold">
              {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="flex flex-col">
        {services.map((service, i) => (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className={cn("scroll-mt-20 border-t border-line py-20 md:py-28", i % 2 === 1 && "bg-ink-2")}
          >
            <div className="container-luxe grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={cn("lg:col-span-5", i % 2 === 1 && "lg:order-2")}>
                <ImageReveal>
                  <FrameImage photo={service.image} fill sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" />
                </ImageReveal>
                <PhotoCredit photo={service.image} className="mt-2" />
              </div>

              <div className="lg:col-span-7">
                <Reveal>
                  <p className="text-eyebrow uppercase text-gold">0{i + 1} / Service</p>
                  <h2 id={`${service.slug}-title`} className="mt-4 text-display-sm text-ivory sm:text-display">
                    {service.title}
                  </h2>
                  <p className="mt-3 font-display text-2xl italic text-ivory/70">{service.shortDescription}</p>
                  <p className="mt-6 max-w-2xl text-lead text-mist">{service.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-ivory/80">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span aria-hidden="true" className="size-1 bg-gold" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <div className="mt-12 grid border-t border-line md:grid-cols-3">
                  {service.packages.map((pkg, p) => (
                    <Reveal
                      key={pkg.id}
                      delay={p * 0.08}
                      className={cn("flex flex-col gap-4 border-b border-line py-8 md:border-b-0 md:px-6 md:first:pl-0", p > 0 && "md:border-l")}
                    >
                      <h3 className="font-display text-3xl text-ivory">{pkg.name}</h3>
                      <p className="text-sm text-mist">{pkg.summary}</p>
                      <ul className="flex-1 space-y-2 text-sm text-ivory/80">
                        {pkg.inclusions.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-gold" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs uppercase tracking-[0.2em] text-gold">{formatPrice(pkg.priceFrom)}</p>
                      <Button href={`/book?service=${service.slug}&package=${pkg.id}`} variant="outline" className="w-full">
                        Enquire
                      </Button>
                    </Reveal>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button
                    href={whatsappLink(`Hello Vizha Studio, I'd like to know more about your ${service.title.toLowerCase()} photography packages.`)}
                    external
                    variant="ghost"
                    className="-ml-6"
                  >
                    <WhatsAppIcon size={16} /> Ask on WhatsApp
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <p className="container-luxe py-12 text-xs text-mist">{PACKAGE_NOTE}</p>
      <FinalCTA />
    </>
  );
}
