import { prisma } from "@/lib/db";
import type { AppointmentStatus, Prisma } from "@prisma/client";

export interface AppointmentListFilters {
  status?: AppointmentStatus;
  date?: string;
  search?: string;
  page: number;
  pageSize: number;
}

export const appointmentRepository = {
  create(data: {
    patientName: string;
    phone: string;
    email?: string;
    preferredDate: Date;
    preferredTime: string;
    reason: string;
  }) {
    return prisma.appointment.create({ data });
  },

  async findMany(filters: AppointmentListFilters) {
    const where: Prisma.AppointmentWhereInput = {};

    if (filters.status) where.status = filters.status;
    if (filters.date) {
      const start = new Date(filters.date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(end.getDate() + 1);
      where.preferredDate = { gte: start, lt: end };
    }
    if (filters.search) {
      where.OR = [
        { patientName: { contains: filters.search, mode: "insensitive" } },
        { phone: { contains: filters.search, mode: "insensitive" } },
        { email: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    const [items, total] = await Promise.all([
      prisma.appointment.findMany({
        where,
        orderBy: [{ preferredDate: "asc" }, { preferredTime: "asc" }],
        skip: (filters.page - 1) * filters.pageSize,
        take: filters.pageSize,
      }),
      prisma.appointment.count({ where }),
    ]);

    return { items, total };
  },

  findById(id: string) {
    return prisma.appointment.findUnique({ where: { id } });
  },

  update(id: string, data: Prisma.AppointmentUpdateInput) {
    return prisma.appointment.update({ where: { id }, data });
  },
};
