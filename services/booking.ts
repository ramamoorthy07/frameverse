import type { BookingRequestInput, EnquiryInput } from "@/lib/validation";
import { request } from "@/services/http";

export interface BookingReceipt {
  reference: string;
  status: "pending";
}

export interface Availability {
  connected: boolean;
  unavailableDates: string[];
}

export const submitBookingRequest = (input: BookingRequestInput) =>
  request<BookingReceipt>("/api/bookings", { method: "POST", json: input });

export const fetchAvailability = (month: string) =>
  request<Availability>(`/api/availability?month=${encodeURIComponent(month)}`);

export const submitEnquiry = (input: EnquiryInput) =>
  request<{ received: true }>("/api/enquiry", { method: "POST", json: input });
