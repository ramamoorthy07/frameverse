import "server-only";
import { studioPhotos as s } from "@/data/photos";
import type { Photo } from "@/types";
import { fileKeyValue } from "@/lib/server/store";

export interface ClientGallery {
  id: string;
  title: string;
  subtitle: string;
  isDemo: boolean;
  allowDownload: boolean;
  /** How many favourites the client is asked to choose for their album. */
  selectionTarget: number;
  albums: { id: string; title: string; photoIds: string[] }[];
  photos: Photo[];
}

const demoGallery: ClientGallery = {
  id: "demo",
  title: "Demo Collection",
  subtitle: "A sample private gallery showing how clients review and select photographs.",
  isDemo: true,
  allowDownload: true,
  selectionTarget: 8,
  albums: [
    { id: "ceremony", title: "The Ceremony", photoIds: [s.ceremonyLaughter.id, s.ceremonyMonochrome.id, s.ceremonyTriptych.id] },
    { id: "bride", title: "Bridal Portraits", photoIds: [s.brideRed.id, s.brideLavender.id, s.bridePattern.id, s.brideMirror.id, s.brideGorgeous.id, s.brideTree.id] },
    { id: "couple", title: "The Couple", photoIds: [s.coupleSilhouette.id, s.forehead.id, s.goldSofa.id, s.neonCorridor.id, s.hallway.id] },
    { id: "groom", title: "Groom Portraits", photoIds: [s.groomRoyal.id, s.groomWatch.id, s.groomStanding.id, s.groomSeated.id] },
  ],
  photos: Object.values(s),
};

const galleries: Record<string, ClientGallery> = { demo: demoGallery };

export async function getGallery(id: string): Promise<ClientGallery | null> {
  return galleries[id] ?? null;
}

const favorites = fileKeyValue<string[]>("favorites");
const favoritesKey = (galleryId: string, email: string) => `${galleryId}:${email.toLowerCase()}`;

export const getFavorites = async (galleryId: string, email: string) =>
  (await favorites.get(favoritesKey(galleryId, email))) ?? [];

export const setFavorites = (galleryId: string, email: string, photoIds: string[]) =>
  favorites.set(favoritesKey(galleryId, email), photoIds);
