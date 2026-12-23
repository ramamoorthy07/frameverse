import { findService } from "@/data/services";
import type { BookingRequestInput, EnquiryInput } from "@/lib/validation";
import { request } from "@/services/http";
import type { Result } from "@/types";

export interface BookingReceipt {
  reference: string;
  status: "pending";
}

export interface Availability {
  connected: boolean;
  unavailableDates: string[];
}

const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

async function postWeb3Forms(fields: Record<string, string | boolean | undefined>): Promise<Result<true>> {
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: web3FormsKey,
        from_name: "Vizha Studio Website",
        ...fields,
      }),
    });
    const body = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (response.ok && body?.success) return { ok: true, data: true };
    return {
      ok: false,
      error: body?.message || "We couldn't send your request right now. Please try again or reach us on WhatsApp.",
    };
  } catch {
    return {
      ok: false,
      error: "We couldn't reach the mail service. Check your connection and try again, or message us on WhatsApp.",
    };
  }
}

export async function submitBookingRequest(input: BookingRequestInput): Promise<Result<BookingReceipt>> {
  if (web3FormsKey) {
    const service = findService(input.service);
    const pkg = service?.packages.find((p) => p.id === input.packageId);
    const reference = `VS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    const sent = await postWeb3Forms({
      subject: `Booking request ${reference} — ${service?.title ?? input.service} (${input.date})`,
      reference,
      service: service?.title ?? input.service,
      package: pkg?.name ?? input.packageId,
      date: input.date,
      flexibleDates: input.flexibleDates ? "Yes" : "No",
      name: input.name,
      email: input.email,
      phone: input.phone,
      location: input.location || "Not provided",
      message: input.message || "None",
    });
    if (!sent.ok) return sent;
    return { ok: true, data: { reference, status: "pending" } };
  }
  return request<BookingReceipt>("/api/bookings", { method: "POST", json: input });
}

export const fetchAvailability = (month: string) =>
  request<Availability>(`/api/availability?month=${encodeURIComponent(month)}`);

export async function submitEnquiry(input: EnquiryInput): Promise<Result<{ received: true }>> {
  if (web3FormsKey) {
    const sent = await postWeb3Forms({
      subject: `New enquiry from ${input.name}`,
      name: input.name,
      email: input.email,
      phone: input.phone || "Not provided",
      service: input.service || "Not sure yet",
      message: input.message,
    });
    if (!sent.ok) return sent;
    return { ok: true, data: { received: true } };
  }
  return request<{ received: true }>("/api/enquiry", { method: "POST", json: input });
}
