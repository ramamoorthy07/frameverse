import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ClientGalleryView } from "@/components/client/ClientGalleryView";
import { Spinner } from "@/components/ui/Feedback";
import { getFavorites, getGallery } from "@/lib/server/galleries";
import { getClientSession } from "@/lib/server/session";

export const metadata: Metadata = {
  title: "Your Gallery",
  robots: { index: false, follow: false },
};

async function GalleryLoader() {
  const session = await getClientSession();
  if (!session) redirect("/client?expired=1");

  const gallery = await getGallery(session.galleryId);
  if (!gallery) redirect("/client");

  let favorites: string[] = [];
  try {
    favorites = await getFavorites(gallery.id, session.email);
  } catch {
    favorites = [];
  }

  return (
    <ClientGalleryView
      email={session.email}
      initialFavorites={favorites}
      gallery={{
        title: gallery.title,
        subtitle: gallery.subtitle,
        isDemo: gallery.isDemo,
        allowDownload: gallery.allowDownload,
        selectionTarget: gallery.selectionTarget,
        albums: gallery.albums,
        photos: gallery.photos,
      }}
    />
  );
}

export default function ClientGalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="container-luxe flex min-h-svh items-center gap-3 text-mist">
          <Spinner label="Loading your gallery" /> Loading your gallery…
        </div>
      }
    >
      <GalleryLoader />
    </Suspense>
  );
}
