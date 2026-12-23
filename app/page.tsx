import { AboutPhotographer } from "@/components/sections/AboutPhotographer";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { FeaturedStories } from "@/components/sections/FeaturedStories";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { InstagramGrid } from "@/components/sections/InstagramGrid";
import { ServicesShowcase } from "@/components/sections/ServicesShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { businessJsonLd, jsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(businessJsonLd())} />
      <Hero />
      <FeaturedPortfolio />
      <FeaturedStories />
      <AboutPhotographer />
      <ServicesShowcase />
      <BeforeAfter />
      <Testimonials />
      <InstagramGrid />
      <FinalCTA />
    </>
  );
}
