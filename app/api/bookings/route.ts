import { randomUUID } from "node:crypto";
import { findService } from "@/data/services";
import { fileCollection } from "@/lib/server/store";
import { fail, ok, parseBody, storageFailure } from "@/lib/server/http";
import { clientKey, rateLimit } from "@/lib/server/rateLimit";
import { bookingRequestSchema, type BookingRequestInput } from "@/lib/validation";

interface StoredBookingRequest extends BookingRequestInput {
  id: string;
  reference: string;
  status: "pending";
  createdAt: string;
}

const bookings = fileCollection<StoredBookingRequest>("booking-requests");

export async function POST(request: Request) {
  if (!rateLimit(clientKey(request, "bookings"), 5)) {
    return fail("Too many requests. Please wait a minute and try again.", 429);
  }

  const parsed = await parseBody(request, bookingRequestSchema);
  if ("response" in parsed) return parsed.response;
  const input = parsed.data;

  const service = findService(input.service);
  if (!service?.packages.some((p) => p.id === input.packageId)) {
    return fail("The selected package does not belong to this service.", 422, {
      fieldErrors: { packageId: "Choose a package for the selected service" },
    });
  }

  const id = randomUUID();
  const record: StoredBookingRequest = {
    ...input,
    id,
    reference: `FV-${id.slice(0, 8).toUpperCase()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  try {
    await bookings.insert(record);
  } catch (error) {
    return storageFailure(error);
  }

  return ok({ reference: record.reference, status: record.status }, 201);
}
