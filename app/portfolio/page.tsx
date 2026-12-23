import { Suspense } from "react";
import { FeaturedCollections } from "@/components/gallery/FeaturedCollections";
import { GalleryExplorer } from "@/components/gallery/GalleryExplorer";
import { PortfolioGallery } from "@/components/gallery/PortfolioGallery";
import { PageHeader } from "@/components/layout/PageHeader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { portfolioPhotos } from "@/data/photos";
import { galleryJsonLd, jsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Portfolio",
  description:
    "An exhibition of wedding, engagement, maternity, baby, birthday and corporate photography by Vizha Studio.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(galleryJsonLd("Vizha Studio Portfolio", portfolioPhotos, "/portfolio"))}
      />
      <PageHeader
        eyebrow="Portfolio"
        title={["A gallery of", "unrepeatable moments"]}
        description="Wander through our work by category. Select any photograph to view it full screen, zoom into the details, and share it."
      />

      <section aria-label="Photo gallery" className="container-luxe pb-[var(--spacing-section)]">
        <Suspense fallback={<GalleryExplorer photos={portfolioPhotos} />}>
          <PortfolioGallery photos={portfolioPhotos} />
        </Suspense>
        <p className="mt-12 text-xs text-mist">
          Studio photographs © Vizha Studio. Birthday, baby shower, baby shoot, maternity and corporate imagery is licensed
          stock from Unsplash, credited on each image, shown until our own galleries in these categories are published.
        </p>
      </section>

      <FeaturedCollections />
      <FinalCTA />
    </>
  );
}
