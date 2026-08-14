import { z } from "zod";

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(80),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(20)
    .regex(/^[0-9+\-()\s]+$/, "Use digits and + - ( ) only."),
  date: z.string().refine((val) => !Number.isNaN(Date.parse(val)), "Choose a valid date."),
  time: z.string().min(1, "Choose a time."),
  partySize: z.coerce
    .number()
    .int()
    .min(1, "At least 1 guest.")
    .max(20, "For 20+ guests, call us directly."),
  message: z.string().trim().max(500).optional().or(z.literal("")),
  honeypot: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type ReservationInput = z.infer<typeof reservationSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  honeypot: z.string().max(0, "Spam detected.").optional().or(z.literal("")),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
