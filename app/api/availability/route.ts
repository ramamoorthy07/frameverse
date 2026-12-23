import type { NextRequest } from "next/server";
import { fail, ok } from "@/lib/server/http";

/**
 * Availability is not connected to a calendar yet, so this endpoint reports that honestly.
 * Connect a calendar provider here and return `connected: true` with real unavailable dates.
 */
export async function GET(request: NextRequest) {
  const month = request.nextUrl.searchParams.get("month");
  if (month && !/^\d{4}-\d{2}$/.test(month)) return fail("Use the format YYYY-MM.", 400);
  return ok({ connected: false, month, unavailableDates: [] as string[] });
}
