import { z } from "zod";
import type { StaticImageData } from "next/image";

export const MENU_CATEGORY_LIST = [
  "Coffee",
  "Shawarma & Wraps",
  "Burgers",
  "Rolls",
  "Pizza",
  "Tea",
  "Sauces",
] as const;

export const menuCategoriesSchema = z.array(z.enum(MENU_CATEGORY_LIST));

const staticImageSchema = z.custom<StaticImageData>(
  (value): value is StaticImageData =>
    typeof value === "object" &&
    value !== null &&
    "src" in value &&
    typeof value.src === "string" &&
    "width" in value &&
    typeof value.width === "number" &&
    "height" in value &&
    typeof value.height === "number",
  "Expected a statically imported image",
);

export const menuBadgeSchema = z.enum([
  "Signature",
  "Popular",
  "Chef's Choice",
  "House Blend",
]);

export const menuItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: z.enum(MENU_CATEGORY_LIST),
  description: z.string().min(12),
  price: z.number().int().positive(),
  badge: menuBadgeSchema.optional(),
  featured: z.boolean().optional(),
  image: staticImageSchema,
  imageAlt: z.string().min(8),
});

export const reviewSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  date: z.string().date(),
  displayDate: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  category: z.string().min(1),
  quote: z.string().min(1),
  isDemo: z.boolean(),
});

export const galleryImageSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(2),
  caption: z.string().min(8),
  category: z.enum(["Food", "Coffee & Tea", "Atmosphere", "Kitchen"]),
  aspect: z.enum(["landscape", "portrait", "square"]),
  image: staticImageSchema,
  alt: z.string().min(8),
});

export const cafeSchema = z.object({
  name: z.string().min(1),
  tagline: z.string().min(4),
  address: z.string().min(8),
  shortAddress: z.string().min(4),
  phone: z.string().min(7),
  whatsappUrl: z.string().url(),
  email: z.string().email(),
  openingHours: z.string().min(1),
  openHour24: z.number().int().min(0).max(23),
  closeHour24: z.number().int().min(0).max(23),
  mapsUrl: z.string().url(),
  announcement: z.string().min(5),
});

export const faqItemSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(5),
  answer: z.string().min(10),
  scope: z.enum(["general", "reservations"]),
});

export const reservationSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(20, "Enter a valid phone number."),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .or(z.literal(""))
    .optional(),
  date: z.string().date("Choose a valid date."),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a valid time."),
  partySize: z
    .number()
    .int()
    .min(1, "Party size must be at least 1.")
    .max(12, "For groups larger than 12, please call or WhatsApp us."),
  specialRequests: z
    .string()
    .trim()
    .max(400, "Special requests must be under 400 characters.")
    .optional(),
});

export const contactInquirySchema = z.object({
  kind: z.enum(["contact", "freelance"]).default("contact"),
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().max(24).optional(),
  subject: z.string().trim().min(2, "Select or enter a topic.").max(120),
  budgetRange: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least a brief message (10+ characters).")
    .max(1500),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
export type ContactInquiryInput = z.infer<typeof contactInquirySchema>;
