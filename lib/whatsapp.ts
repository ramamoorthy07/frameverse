import { site } from "@/data/site";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const defaultEnquiryMessage = `Hello ${site.name}, I'd like to enquire about a photography session.`;
