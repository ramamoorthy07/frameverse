import { cookies } from "next/headers";
import { clientAuth } from "@/lib/server/auth";
import { fail, ok, parseBody } from "@/lib/server/http";
import { clientKey, rateLimit } from "@/lib/server/rateLimit";
import { encodeSession, isSessionConfigured, SESSION_COOKIE, sessionCookieOptions } from "@/lib/server/session";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!clientAuth.configured || !isSessionConfigured()) {
    return fail("Client galleries are not enabled on this site yet. Please contact the studio for access.", 503);
  }
  if (!rateLimit(clientKey(request, "login"), 6)) {
    return fail("Too many attempts. Please wait a minute and try again.", 429);
  }

  const parsed = await parseBody(request, loginSchema);
  if ("response" in parsed) return parsed.response;

  const result = await clientAuth.verify(parsed.data.email, parsed.data.accessCode);
  if (!result) return fail("That email and access code combination was not recognised.", 401);

  (await cookies()).set(
    SESSION_COOKIE,
    encodeSession({ email: parsed.data.email.toLowerCase(), galleryId: result.galleryId }),
    sessionCookieOptions,
  );
  return ok({ galleryId: result.galleryId });
}
