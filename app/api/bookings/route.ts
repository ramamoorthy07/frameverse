import { randomUUID } from "node:crypto";
import { findService } from "@/data/services";
import { fileCollection } from "@/lib/server/store";
import { fail, ok, parseBody, storageFailure } from "@/lib/server/http";
import { clientKey, rateLimit } from "@/lib/server/rateLimit";
import { isWeb3FormsConfigured, sendViaWeb3Forms } from "@/lib/server/web3forms";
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
  const pkg = service?.packages.find((p) => p.id === input.packageId);
  if (!service || !pkg) {
    return fail("The selected package does not belong to this service.", 422, {
      fieldErrors: { packageId: "Choose a package for the selected service" },
    });
  }

  const id = randomUUID();
  const record: StoredBookingRequest = {
    ...input,
    id,
    reference: `VS-${id.slice(0, 8).toUpperCase()}`,
    status: "pending",
    createdAt: new Date().toISOString(),
  };

  if (isWeb3FormsConfigured()) {
    const sent = await sendViaWeb3Forms({
      subject: `Booking request ${record.reference} — ${service.title} (${input.date})`,
      reference: record.reference,
      service: service.title,
      package: pkg.name,
      date: input.date,
      flexibleDates: input.flexibleDates ? "Yes" : "No",
      name: input.name,
      email: input.email,
      replyto: input.email,
      phone: input.phone,
      location: input.location || "Not provided",
      message: input.message || "None",
    });
    if (!sent.ok) return fail(sent.error, 502);
    return ok({ reference: record.reference, status: record.status }, 201);
  }

  try {
    await bookings.insert(record);
  } catch (error) {
    return storageFailure(error);
  }

  return ok({ reference: record.reference, status: record.status }, 201);
}
