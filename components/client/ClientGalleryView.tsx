"use client";

import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { Download, Heart, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { Lightbox } from "@/components/gallery/Lightbox";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { Alert, PlaceholderBadge, Spinner } from "@/components/ui/Feedback";
import { FrameImage } from "@/components/ui/FrameImage";
import { ShareButton } from "@/components/ui/ShareButton";
import { cn } from "@/lib/cn";
import { downloadUrl, saveFavorites, signOut } from "@/services/clientGallery";
import type { Photo } from "@/types";

export interface ClientGalleryData {
  title: string;
  subtitle: string;
  isDemo: boolean;
  allowDownload: boolean;
  selectionTarget: number;
  albums: { id: string; title: string; photoIds: string[] }[];
  photos: Photo[];
}

type View = "all" | "favorites" | string;
type SaveState = { kind: "idle" } | { kind: "saving" } | { kind: "saved" } | { kind: "error"; message: string };

export function ClientGalleryView({ gallery, email, initialFavorites }: { gallery: ClientGalleryData; email: string; initialFavorites: string[] }) {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(initialFavorites));
  const [view, setView] = useState<View>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [saveState, setSaveState] = useState<SaveState>({ kind: "idle" });
  const [signingOut, setSigningOut] = useState(false);
  const saveSeq = useRef(0);

  const photosById = useMemo(() => new Map(gallery.photos.map((p) => [p.id, p])), [gallery.photos]);
  const visible = useMemo(() => {
    if (view === "all") return gallery.photos;
    if (view === "favorites") return gallery.photos.filter((p) => favorites.has(p.id));
    const album = gallery.albums.find((a) => a.id === view);
    return album ? album.photoIds.map((id) => photosById.get(id)).filter((p): p is Photo => !!p) : [];
  }, [view, gallery, favorites, photosById]);

  const toggleFavorite = async (photoId: string) => {
    const previous = new Set(favorites);
    const next = new Set(favorites);
    if (next.has(photoId)) next.delete(photoId);
    else next.add(photoId);
    setFavorites(next);
    setSaveState({ kind: "saving" });
    const seq = ++saveSeq.current;
    const result = await saveFavorites([...next]);
    if (seq !== saveSeq.current) return;
    if (result.ok) {
      setSaveState({ kind: "saved" });
    } else {
      setFavorites(previous);
      setSaveState({ kind: "error", message: result.error });
      if (result.error.toLowerCase().includes("sign in")) router.replace("/client?expired=1");
    }
  };

  const onSignOut = async () => {
    setSigningOut(true);
    await signOut();
    router.replace("/client");
    router.refresh();
  };

  const progress = Math.min(100, Math.round((favorites.size / gallery.selectionTarget) * 100));

  const favoriteButton = (photo: Photo, compact = false) => {
    const active = favorites.has(photo.id);
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(photo.id)}
        aria-pressed={active}
        aria-label={active ? `Remove ${photo.caption} from favourites` : `Add ${photo.caption} to favourites`}
        className={cn(
          "inline-flex size-11 items-center justify-center transition-colors",
          compact ? "text-ivory hover:text-gold" : "rounded-full bg-ink/70 backdrop-blur hover:bg-ink",
          active ? "text-gold" : "text-ivory",
        )}
      >
        <Heart aria-hidden="true" className={cn("size-5", active && "fill-current")} strokeWidth={1.5} />
      </button>
    );
  };

  const downloadButton = (photo: Photo, compact = false) =>
    gallery.allowDownload && photo.file ? (
      <a
        href={downloadUrl(photo.id)}
        download
        aria-label={`Download ${photo.caption}`}
        className={cn(
          "inline-flex size-11 items-center justify-center text-ivory transition-colors hover:text-gold",
          !compact && "rounded-full bg-ink/70 backdrop-blur hover:bg-ink",
        )}
      >
        <Download aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </a>
    ) : null;

  const tabs: { id: View; label: string; count: number }[] = [
    { id: "all", label: "All photos", count: gallery.photos.length },
    { id: "favorites", label: "Favourites", count: favorites.size },
    ...gallery.albums.map((a) => ({ id: a.id, label: a.title, count: a.photoIds.length })),
  ];

  return (
    <div className="container-luxe pb-[var(--spacing-section)] pt-32 sm:pt-40">
      <header className="flex flex-col gap-8 border-b border-line pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-eyebrow uppercase text-gold">Private gallery</p>
            {gallery.isDemo && <PlaceholderBadge>Demo collection</PlaceholderBadge>}
          </div>
          <h1 className="mt-4 text-display-sm text-ivory sm:text-display">{gallery.title}</h1>
          <p className="mt-3 max-w-xl text-mist">{gallery.subtitle}</p>
          <p className="mt-2 text-xs text-mist">Signed in as {email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ShareButton title={`${gallery.title} | Vizha Studio`} url="/client" label="Share gallery link" />
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            className="inline-flex min-h-11 items-center gap-2 px-3 text-[0.75rem] uppercase tracking-[0.2em] text-ivory hover:text-gold disabled:opacity-50"
          >
            {signingOut ? <Spinner label="Signing out" /> : <LogOut aria-hidden="true" className="size-4" />} Sign out
          </button>
        </div>
      </header>

      <section aria-labelledby="selection-title" className="grid gap-6 py-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5">
          <h2 id="selection-title" className="font-display text-2xl text-ivory">
            Album selection
          </h2>
          <p className="mt-1 text-sm text-mist">
            Tap the heart on your favourite photographs. We suggest choosing {gallery.selectionTarget} for your album.
          </p>
        </div>
        <div className="md:col-span-7">
          <div className="flex items-baseline justify-between text-sm">
            <span className="text-ivory">
              <span className="font-display text-3xl text-gold">{favorites.size}</span> / {gallery.selectionTarget} selected
            </span>
            <span className="text-xs text-mist" aria-live="polite">
              {saveState.kind === "saving" && "Saving…"}
              {saveState.kind === "saved" && "All changes saved"}
            </span>
          </div>
          <div
            className="mt-3 h-1 bg-line"
            role="progressbar"
            aria-label="Album selection progress"
            aria-valuemin={0}
            aria-valuemax={gallery.selectionTarget}
            aria-valuenow={Math.min(favorites.size, gallery.selectionTarget)}
          >
            <motion.div className="h-full bg-gold" initial={false} animate={{ width: `${progress}%` }} transition={{ duration: 0.6 }} />
          </div>
        </div>
        {saveState.kind === "error" && (
          <Alert tone="error" title="Your favourites were not saved" className="md:col-span-12">
            {saveState.message}
          </Alert>
        )}
      </section>

      <section aria-labelledby="albums-title" className="pb-12">
        <h2 id="albums-title" className="mb-6 font-sans text-eyebrow uppercase text-mist">
          Albums
        </h2>
        <ul className="no-scrollbar -mx-[var(--spacing-gutter)] flex gap-4 overflow-x-auto px-[var(--spacing-gutter)] pb-2">
          {gallery.albums.map((album) => {
            const cover = photosById.get(album.photoIds[0]);
            return (
              <li key={album.id} className="w-52 shrink-0 sm:w-60">
                <button type="button" onClick={() => setView(album.id)} className="group block w-full text-left" aria-pressed={view === album.id}>
                  {cover && (
                    <FrameImage
                      photo={cover}
                      fill
                      hoverZoom
                      sizes="240px"
                      className={cn("aspect-[4/3] outline-offset-2", view === album.id && "outline outline-1 outline-gold")}
                    />
                  )}
                  <span className="mt-3 block font-display text-xl text-ivory group-hover:text-gold">{album.title}</span>
                  <span className="block text-xs text-mist">{album.photoIds.length} photographs</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <div role="group" aria-label="Gallery views" className="no-scrollbar -mx-[var(--spacing-gutter)] mb-10 overflow-x-auto px-[var(--spacing-gutter)]">
        <ul className="flex w-max gap-1 border-b border-line">
          {tabs.map((tab) => (
            <li key={tab.id}>
              <button
                type="button"
                onClick={() => setView(tab.id)}
                aria-pressed={view === tab.id}
                className={cn(
                  "relative inline-flex min-h-12 items-center gap-2 px-4 text-[0.75rem] uppercase tracking-[0.2em]",
                  view === tab.id ? "text-ivory" : "text-mist hover:text-ivory",
                )}
              >
                {tab.label} <sup className="text-[0.6rem] text-gold">{tab.count}</sup>
                {view === tab.id && <span className="absolute inset-x-3 -bottom-px h-px bg-gold" />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {visible.length === 0 ? (
        <p className="py-20 text-center text-mist">
          {view === "favorites" ? "You haven't chosen any favourites yet. Tap the heart on a photograph to add it." : "No photographs here yet."}
        </p>
      ) : (
        <MasonryGallery
          photos={visible}
          onOpen={setOpenIndex}
          columnsClassName="columns-2 lg:columns-3 xl:columns-4"
          showCaptions={false}
          renderOverlay={(photo) => (
            <div className="absolute right-3 top-3 flex gap-2">
              {favoriteButton(photo)}
              {downloadButton(photo)}
            </div>
          )}
        />
      )}

      <Lightbox
        photos={visible}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
        actions={(photo) => (
          <>
            {favoriteButton(photo, true)}
            {downloadButton(photo, true)}
          </>
        )}
      />
    </div>
  );
}
