import { galleryRepository } from "@/lib/repositories/gallery.repository";
import { createGalleryImageSchema, updateGalleryImageSchema } from "@/lib/validations/gallery";
import { recordAuditLog } from "@/lib/audit";
import { ApiError } from "@/lib/api-utils";

export const galleryService = {
  listPublished(category?: string) {
    return galleryRepository.findManyPublished(category);
  },

  listAll() {
    return galleryRepository.findManyAll();
  },

  async create(rawInput: unknown, adminUserId: string) {
    const input = createGalleryImageSchema.parse(rawInput);
    const image = await galleryRepository.create(input);
    await recordAuditLog({
      userId: adminUserId,
      action: "GALLERY_IMAGE_CREATED",
      entityType: "GalleryImage",
      entityId: image.id,
    });
    return image;
  },

  async update(id: string, rawInput: unknown, adminUserId: string) {
    const input = updateGalleryImageSchema.parse(rawInput);
    const existing = await galleryRepository.findById(id);
    if (!existing) throw new ApiError(404, "Gallery image not found.");

    const updated = await galleryRepository.update(id, input);
    await recordAuditLog({
      userId: adminUserId,
      action: "GALLERY_IMAGE_UPDATED",
      entityType: "GalleryImage",
      entityId: id,
    });
    return updated;
  },

  async delete(id: string, adminUserId: string) {
    const existing = await galleryRepository.findById(id);
    if (!existing) throw new ApiError(404, "Gallery image not found.");

    await galleryRepository.delete(id);
    await recordAuditLog({
      userId: adminUserId,
      action: "GALLERY_IMAGE_DELETED",
      entityType: "GalleryImage",
      entityId: id,
    });
  },
};
