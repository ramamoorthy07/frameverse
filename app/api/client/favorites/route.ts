import { getFavorites, getGallery, setFavorites } from "@/lib/server/galleries";
import { fail, ok, parseBody, storageFailure } from "@/lib/server/http";
import { getClientSession } from "@/lib/server/session";
import { favoritesSchema } from "@/lib/validation";

export async function GET() {
  const session = await getClientSession();
  if (!session) return fail("Please sign in to view your gallery.", 401);
  try {
    return ok({ photoIds: await getFavorites(session.galleryId, session.email) });
  } catch (error) {
    return storageFailure(error);
  }
}

export async function PUT(request: Request) {
  const session = await getClientSession();
  if (!session) return fail("Your session has expired. Please sign in again.", 401);
  const gallery = await getGallery(session.galleryId);
  if (!gallery) return fail("Gallery not found.", 404);

  const parsed = await parseBody(request, favoritesSchema);
  if ("response" in parsed) return parsed.response;

  const allowed = new Set(gallery.photos.map((p) => p.id));
  const photoIds = [...new Set(parsed.data.photoIds)].filter((id) => allowed.has(id));

  try {
    await setFavorites(gallery.id, session.email, photoIds);
  } catch (error) {
    return storageFailure(error);
  }
  return ok({ photoIds });
}
