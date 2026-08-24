import { serviceRepository } from "@/lib/repositories/service.repository";
import {
  createServiceImageSchema,
  createServiceSchema,
  updateServiceSchema,
} from "@/lib/validations/service";
import { recordAuditLog } from "@/lib/audit";
import { ApiError } from "@/lib/api-utils";

export const dentalServiceService = {
  listPublished() {
    return serviceRepository.findManyPublished();
  },

  listAll() {
    return serviceRepository.findManyAll();
  },

  async create(rawInput: unknown, adminUserId: string) {
    const input = createServiceSchema.parse(rawInput);
    const service = await serviceRepository.create(input);
    await recordAuditLog({
      userId: adminUserId,
      action: "SERVICE_CREATED",
      entityType: "Service",
      entityId: service.id,
    });
    return service;
  },

  async update(id: string, rawInput: unknown, adminUserId: string) {
    const input = updateServiceSchema.parse(rawInput);
    const existing = await serviceRepository.findById(id);
    if (!existing) throw new ApiError(404, "Service not found.");

    const updated = await serviceRepository.update(id, input);
    await recordAuditLog({
      userId: adminUserId,
      action: "SERVICE_UPDATED",
      entityType: "Service",
      entityId: id,
    });
    return updated;
  },

  async delete(id: string, adminUserId: string) {
    const existing = await serviceRepository.findById(id);
    if (!existing) throw new ApiError(404, "Service not found.");

    await serviceRepository.delete(id);
    await recordAuditLog({
      userId: adminUserId,
      action: "SERVICE_DELETED",
      entityType: "Service",
      entityId: id,
    });
  },

  async addImage(serviceId: string, rawInput: unknown, adminUserId: string) {
    const input = createServiceImageSchema.parse(rawInput);
    const service = await serviceRepository.findById(serviceId);
    if (!service) throw new ApiError(404, "Service not found.");

    const image = await serviceRepository.addImage(serviceId, input);
    await recordAuditLog({
      userId: adminUserId,
      action: "SERVICE_IMAGE_ADDED",
      entityType: "ServiceImage",
      entityId: image.id,
    });
    return image;
  },

  async deleteImage(imageId: string, adminUserId: string) {
    await serviceRepository.deleteImage(imageId);
    await recordAuditLog({
      userId: adminUserId,
      action: "SERVICE_IMAGE_DELETED",
      entityType: "ServiceImage",
      entityId: imageId,
    });
  },
};
