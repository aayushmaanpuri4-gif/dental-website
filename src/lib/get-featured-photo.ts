import { galleryRepository } from "@/lib/repositories/gallery.repository";

/** Returns the first published gallery photo in a category, if any. */
export async function getFeaturedPhoto(category: string): Promise<string | null> {
  const images = await galleryRepository.findManyPublished(category);
  return images[0]?.url ?? null;
}
