import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { connection } from "next/server";

export const SESSION_COOKIE = "fv_client_session";
const MAX_AGE_SECONDS = 60 * 60 * 8;

export interface ClientSession {
  email: string;
  galleryId: string;
  exp: number;
}

function secret() {
  const value = process.env.SESSION_SECRET;
  return value && value.length >= 32 ? value : null;
}

export const isSessionConfigured = () => secret() !== null;

const sign = (payload: string, key: string) => createHmac("sha256", key).update(payload).digest("base64url");

export function encodeSession(session: Omit<ClientSession, "exp">) {
  const key = secret();
  if (!key) throw new Error("SESSION_SECRET is not configured.");
  const payload = Buffer.from(
    JSON.stringify({ ...session, exp: Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS }),
  ).toString("base64url");
  return `${payload}.${sign(payload, key)}`;
}

export function decodeSession(token: string | undefined): ClientSession | null {
  const key = secret();
  if (!token || !key) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = Buffer.from(sign(payload, key));
  const actual = Buffer.from(signature);
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as ClientSession;
    return session.exp > Date.now() / 1000 ? session : null;
  } catch {
    return null;
  }
}

export async function getClientSession() {
  // Expiry is checked against the current time, which must be read per request rather than during prefetch.
  await connection();
  return decodeSession((await cookies()).get(SESSION_COOKIE)?.value);
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: MAX_AGE_SECONDS,
};
