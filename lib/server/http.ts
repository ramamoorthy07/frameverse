import "server-only";
import type { z } from "zod";
import { fieldErrors } from "@/lib/validation";
import { StorageUnavailableError } from "@/lib/server/store";

export const ok = <T>(data: T, status = 200) => Response.json({ ok: true, data }, { status });

export const fail = (error: string, status: number, extra?: { fieldErrors?: Record<string, string> }) =>
  Response.json({ ok: false, error, ...extra }, { status });

export async function parseBody<S extends z.ZodType>(request: Request, schema: S) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { response: fail("The request body must be valid JSON.", 400) } as const;
  }
  const result = schema.safeParse(body);
  if (!result.success) {
    return {
      response: fail("Please check the highlighted fields.", 422, { fieldErrors: fieldErrors(result.error) }),
    } as const;
  }
  return { data: result.data as z.infer<S> } as const;
}

export function storageFailure(error: unknown) {
  if (error instanceof StorageUnavailableError) {
    console.error("[storage]", error.cause ?? error);
    return fail(
      "We couldn't save your request right now. Please try again shortly, or reach us on WhatsApp or by phone.",
      503,
    );
  }
  throw error;
}
