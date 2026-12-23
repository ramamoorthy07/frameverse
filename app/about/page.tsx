import { Reveal } from "@/components/animations/Reveal";
import { PageHeader } from "@/components/layout/PageHeader";
import { AboutPhotographer } from "@/components/sections/AboutPhotographer";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Testimonials } from "@/components/sections/Testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: "Meet Vizha Studio: an approach to photography built on light, patience and trust.",
  path: "/about",
});

const principles = [
  {
    title: "Presence over performance",
    text: "We blend into the day so you can live it. The best frames happen when nobody is posing.",
  },
  {
    title: "Light as a language",
    text: "From temple sunlight to a single spotlight, light is shaped deliberately to tell your story.",
  },
  {
    title: "Made to last",
    text: "Restrained, true-to-life editing that will still feel beautiful in thirty years.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={["Every frame,", "a timeless story"]}
        description="Vizha Studio exists for the moments that move too fast: the glance, the laugh, the hand that reaches for another."
      />
      <AboutPhotographer showCta={false} />

      <section aria-labelledby="principles-title" className="section-y bg-ink-2">
        <div className="container-luxe">
          <h2 id="principles-title" className="max-w-3xl font-display text-display-sm text-ivory">
            How we work
          </h2>
          <ol className="mt-16 grid gap-12 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.1} className="border-t border-line pt-8">
                <span className="text-eyebrow text-gold">0{i + 1}</span>
                <h3 className="mt-4 text-3xl text-ivory">{p.title}</h3>
                <p className="mt-4 text-mist">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Testimonials />
      <FinalCTA />
    </>
  );
}
