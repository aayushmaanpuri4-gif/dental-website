import { z } from "zod";

export const GALLERY_CATEGORIES = [
  "CLINIC_EXTERIOR",
  "RECEPTION",
  "TREATMENT_ROOM",
  "EQUIPMENT",
  "DENTIST",
  "TEAM",
  "SERVICES",
] as const;

export const createGalleryImageSchema = z.object({
  url: z.string().trim().min(1, "Image URL is required."),
  altText: z.string().trim().min(1, "Alt text is required for accessibility.").max(200),
  category: z.enum(GALLERY_CATEGORIES),
  caption: z.string().trim().max(300).optional(),
  isPublished: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export const updateGalleryImageSchema = createGalleryImageSchema.partial();
