import { z } from "zod";

export const SERVICE_OPTIONS = [
  "2D",
  "3D",
  "Construction",
  "Not sure",
] as const;

export const PROPERTY_TYPES = [
  "Apartment",
  "Villa",
  "Independent floor",
  "Commercial",
] as const;

export const BUDGET_RANGES = [
  "Under ₹8,00,000",
  "₹8,00,000 – ₹15,00,000",
  "₹15,00,000 – ₹30,00,000",
  "Above ₹30,00,000",
  "Design drawings only",
] as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/\D/g, ""))
    .refine((digits) => digits.length === 10 && /^[6-9]/.test(digits), {
      message: "Enter a valid 10-digit Indian mobile number.",
    }),
  city: z
    .string()
    .trim()
    .min(2, "Enter your city or locality.")
    .max(80, "City must be 80 characters or fewer."),
  service: z.enum(SERVICE_OPTIONS, {
    error: "Select what you need help with.",
  }),
  propertyType: z.string().trim().max(40).optional().default(""),
  budgetRange: z.string().trim().max(60).optional().default(""),
  message: z
    .string()
    .trim()
    .max(1500, "Details must be 1,500 characters or fewer.")
    .optional()
    .default(""),
  // Honeypot field: real users leave this blank
  website: z.string().max(0).optional().default(""),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactParsedValues = z.output<typeof contactSchema>;
