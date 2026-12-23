import { Suspense } from "react";
import { LoginForm } from "@/components/client/LoginForm";
import { ExpiredNotice } from "@/components/client/ExpiredNotice";
import { FrameImage } from "@/components/ui/FrameImage";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { studioPhotos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Client Gallery",
    description: "Sign in to view, favourite and download your private Vizha Studio photographs.",
    path: "/client",
  }),
  robots: { index: false, follow: false },
};

export default function ClientLoginPage() {
  return (
    <section aria-labelledby="client-title" className="grid min-h-svh lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <FrameImage photo={studioPhotos.brideTree} fill sizes="50vw" className="h-full" imageClassName="object-[30%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-transparent to-ink" />
      </div>
      <div className="container-luxe flex flex-col justify-center py-36 lg:max-w-xl lg:px-16">
        <Eyebrow>Private Client Gallery</Eyebrow>
        <h1 id="client-title" className="mt-6 text-display-sm text-ivory sm:text-display">
          Welcome <em className="text-gold-soft">back.</em>
        </h1>
        <p className="mt-6 text-lead text-mist">
          Sign in with the email and access code shared with you to view your collection, choose favourites for your album and
          download your photographs.
        </p>
        <div className="mt-12">
          <Suspense fallback={<LoginForm />}>
            <ExpiredNotice />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
