import "server-only";

const hits = new Map<string, { count: number; reset: number }>();

/** Best-effort, per-instance limiter for form endpoints. Use a shared store in multi-instance deployments. */
export function rateLimit(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

export const clientKey = (request: Request, scope: string) =>
  `${scope}:${request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local"}`;
