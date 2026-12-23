import { NextResponse, type NextRequest } from "next/server";

const SESSION_COOKIE = "fv_client_session";

/**
 * Optimistic routing only: sends visitors without a session cookie to the sign-in page.
 * The gallery page and API routes still verify the signed session before returning any data.
 */
export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has(SESSION_COOKIE);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/client/gallery") && !hasSession) {
    return NextResponse.redirect(new URL("/client", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/client/gallery/:path*"],
};
