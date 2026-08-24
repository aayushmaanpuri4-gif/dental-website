import { prisma } from "@/lib/db";
import type { Prisma } from "@prisma/client";

export const galleryRepository = {
  findManyPublished(category?: string) {
    return prisma.galleryImage.findMany({
      where: { isPublished: true, ...(category ? { category } : {}) },
      orderBy: { sortOrder: "asc" },
    });
  },

  findManyAll() {
    return prisma.galleryImage.findMany({ orderBy: { sortOrder: "asc" } });
  },

  findById(id: string) {
    return prisma.galleryImage.findUnique({ where: { id } });
  },

  create(data: Prisma.GalleryImageCreateInput) {
    return prisma.galleryImage.create({ data });
  },

  update(id: string, data: Prisma.GalleryImageUpdateInput) {
    return prisma.galleryImage.update({ where: { id }, data });
  },

  delete(id: string) {
    return prisma.galleryImage.delete({ where: { id } });
  },
};
