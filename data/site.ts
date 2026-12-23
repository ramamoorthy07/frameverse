import type { Achievement, NavLink } from "@/types";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918124740426";

export const site = {
  name: "Vizha Studio",
  tagline: "Every Frame. A Timeless Story.",
  description:
    "Vizha Studio is a photography studio capturing weddings, engagements, maternity, baby, birthday and corporate stories with a cinematic, editorial eye.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_IN",
  copyrightYear: 2026,
  contact: {
    phoneDisplay: "+91 81247 40426",
    phoneHref: "tel:+918124740426",
    email: "vizhastudio11@gmail.com",
    whatsappNumber,
  },
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/vizha_studio",
  },
} as const;

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Stories", href: "/stories" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavLink[] = [
  ...mainNav.slice(1),
  { label: "Book a Session", href: "/book" },
  { label: "Client Gallery", href: "/client" },
  { label: "Discover (AI preview)", href: "/discover" },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

/** Shown in the About section. Only list facts you can stand behind. */
export const achievements: Achievement[] = [
  { value: "07", label: "Photography specialities" },
  { value: "Candid + Editorial", label: "Storytelling style" },
  { value: "Heirloom", label: "Albums designed for every story" },
];
