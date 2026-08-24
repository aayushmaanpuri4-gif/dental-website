import { prisma } from "@/lib/db";
import type { Prisma } from "@prisma/client";

export const serviceRepository = {
  findManyPublished() {
    return prisma.service.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
  },

  findManyAll() {
    return prisma.service.findMany({
      orderBy: { sortOrder: "asc" },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
  },

  findBySlug(slug: string) {
    return prisma.service.findUnique({
      where: { slug },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
  },

  findById(id: string) {
    return prisma.service.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: "asc" } } },
    });
  },

  create(data: Prisma.ServiceCreateInput) {
    return prisma.service.create({ data });
  },

  update(id: string, data: Prisma.ServiceUpdateInput) {
    return prisma.service.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.service.delete({ where: { id } });
  },

  addImage(serviceId: string, data: { url: string; altText: string; sortOrder: number }) {
    return prisma.serviceImage.create({ data: { ...data, serviceId } });
  },

  deleteImage(imageId: string) {
    return prisma.serviceImage.delete({ where: { id: imageId } });
  },
};
