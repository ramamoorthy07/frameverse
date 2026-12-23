import type { CategorySlug } from "@/types";

export interface BookingDraft {
  service: CategorySlug | "";
  date: string;
  flexibleDates: boolean;
  packageId: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  message: string;
  consent: boolean;
}

export type BookingErrors = Partial<Record<keyof BookingDraft | "form", string>>;

export interface StepProps {
  draft: BookingDraft;
  errors: BookingErrors;
  update: <K extends keyof BookingDraft>(key: K, value: BookingDraft[K]) => void;
}

export const emptyDraft: BookingDraft = {
  service: "",
  date: "",
  flexibleDates: false,
  packageId: "",
  name: "",
  email: "",
  phone: "",
  location: "",
  message: "",
  consent: false,
};
