import { z } from "zod";
import { categories } from "@/data/categories";

const categorySlugs = categories.map((c) => c.slug) as [string, ...string[]];

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s-]{8,16}$/, "Enter a valid phone number");

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date");

export const serviceStepSchema = z.object({
  service: z.enum(categorySlugs, { error: "Choose a photography service" }),
});

export const dateStepSchema = z.object({
  date: isoDate.refine((value) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(`${value}T00:00:00`) >= today;
  }, "Choose a date in the future"),
  flexibleDates: z.boolean(),
});

export const packageStepSchema = z.object({
  packageId: z.string().min(1, "Choose a package"),
});

export const detailsStepSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.email("Enter a valid email address"),
  phone,
  location: z.string().trim().max(120).optional().or(z.literal("")),
  message: z.string().trim().max(1000, "Keep your message under 1000 characters").optional().or(z.literal("")),
  consent: z.literal(true, { error: "Please agree so we can contact you about this request" }),
});

export const bookingRequestSchema = serviceStepSchema
  .extend(dateStepSchema.shape)
  .extend(packageStepSchema.shape)
  .extend(detailsStepSchema.shape);

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.email("Enter a valid email address"),
  phone: phone.optional().or(z.literal("")),
  service: z.enum(categorySlugs).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(2000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const loginSchema = z.object({
  email: z.email("Enter the email address your gallery was shared with"),
  accessCode: z.string().trim().min(4, "Enter your access code").max(64),
});

export const favoritesSchema = z.object({
  photoIds: z.array(z.string().max(80)).max(500),
});

export const aiQuerySchema = z.object({
  query: z.string().trim().min(2, "Type a little more").max(300),
});

/** Turns a zod error into a flat field → message map for form display. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    out[key] ??= issue.message;
  }
  return out;
}
