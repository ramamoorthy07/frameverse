import { readFile } from "node:fs/promises";
import path from "node:path";
import { getGallery } from "@/lib/server/galleries";
import { fail } from "@/lib/server/http";
import { getClientSession } from "@/lib/server/session";

export async function GET(_request: Request, { params }: RouteContext<"/api/client/download/[photoId]">) {
  const session = await getClientSession();
  if (!session) return fail("Please sign in to download photographs.", 401);

  const gallery = await getGallery(session.galleryId);
  if (!gallery) return fail("Gallery not found.", 404);
  if (!gallery.allowDownload) return fail("Downloads are not enabled for this gallery.", 403);

  const { photoId } = await params;
  const photo = gallery.photos.find((p) => p.id === photoId);
  if (!photo?.file) return fail("Photograph not found.", 404);

  const imagesRoot = path.join(process.cwd(), "public", "images");
  const resolved = path.resolve(path.join(process.cwd(), "public", photo.file));
  if (!resolved.startsWith(imagesRoot + path.sep)) return fail("Photograph not found.", 404);

  try {
    const file = await readFile(resolved);
    return new Response(file, {
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Disposition": `attachment; filename="vizha-studio-${photo.id}.jpg"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return fail("This photograph is not available for download right now.", 404);
  }
}
