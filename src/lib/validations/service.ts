import { z } from "zod";

export const createServiceSchema = z.object({
  name: z.string().trim().min(2).max(150),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(150)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug must be lowercase, alphanumeric, hyphen-separated."),
  description: z.string().trim().min(1).max(3000),
  isPublished: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export const updateServiceSchema = createServiceSchema.partial();

export const createServiceImageSchema = z.object({
  url: z.string().trim().min(1, "Image URL is required."),
  altText: z.string().trim().min(1, "Alt text is required for accessibility.").max(200),
  sortOrder: z.coerce.number().int().min(0).default(0),
});
