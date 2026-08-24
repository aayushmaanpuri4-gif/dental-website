import { prisma } from "@/lib/db";

export const clinicSettingRepository = {
  async findAll() {
    const rows = await prisma.clinicSetting.findMany();
    return Object.fromEntries(rows.map((r) => [r.key, r.value])) as Record<string, string>;
  },

  upsert(key: string, value: string) {
    return prisma.clinicSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  },

  upsertMany(entries: { key: string; value: string }[]) {
    return prisma.$transaction(
      entries.map((e) =>
        prisma.clinicSetting.upsert({
          where: { key: e.key },
          update: { value: e.value },
          create: { key: e.key, value: e.value },
        })
      )
    );
  },
};
