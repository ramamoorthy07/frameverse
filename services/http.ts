import type { Result } from "@/types";

/** Fetch wrapper that never throws and never reports success unless the server confirmed it. */
export async function request<T>(url: string, init?: RequestInit & { json?: unknown }): Promise<Result<T>> {
  const { json, ...rest } = init ?? {};
  try {
    const response = await fetch(url, {
      ...rest,
      headers: { Accept: "application/json", ...(json !== undefined ? { "Content-Type": "application/json" } : {}), ...rest.headers },
      body: json !== undefined ? JSON.stringify(json) : rest.body,
    });
    const body = (await response.json().catch(() => null)) as
      | { ok: true; data: T }
      | { ok: false; error: string; fieldErrors?: Record<string, string> }
      | null;

    if (response.ok && body?.ok) return { ok: true, data: body.data };
    return {
      ok: false,
      error: body && !body.ok ? body.error : `The server responded with an error (${response.status}). Please try again.`,
      fieldErrors: body && !body.ok ? body.fieldErrors : undefined,
    };
  } catch {
    return { ok: false, error: "We couldn't reach the server. Check your connection and try again." };
  }
}
