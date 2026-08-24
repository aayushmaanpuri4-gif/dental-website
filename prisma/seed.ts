import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

/**
 * Seeds only verified, non-invented data:
 *  - one admin account (dev credentials, from env)
 *  - clinic settings whose values come from the task brief (dentist name,
 *    experience, past position) or explicit "TO BE PROVIDED" placeholders
 *    for anything not supplied (address, phone, email, hours, bio).
 *
 * No services, gallery images, or reviews are seeded — the brief is
 * explicit that nothing should be published until the clinic confirms it.
 */
async function main() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@example.com";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "change-me";

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name: "Clinic Admin",
      email,
      passwordHash,
      role: "ADMIN",
    },
  });
  console.log(`Seeded admin user: ${email}`);

  const settings: Record<string, string> = {
    clinicName: "TO BE PROVIDED",
    dentistName: "Dr. Abhiney Puri",
    dentistExperience: "25+ Years of Experience",
    dentistPastPosition: "Ex-Principal, HIDS (Himachal Institute of Dental Sciences)",
    dentistBio: "TO BE PROVIDED",
    heroHeadline: "Trusted Dental Care, Backed by 25+ Years of Experience",
    phone: "TO BE PROVIDED",
    email: "TO BE PROVIDED",
    address: "TO BE PROVIDED",
    openingHours: "TO BE PROVIDED",
    mapEmbedUrl: "",
  };

  for (const [key, value] of Object.entries(settings)) {
    await prisma.clinicSetting.upsert({
      where: { key },
      update: {},
      create: { key, value },
    });
  }
  console.log("Seeded clinic settings placeholders.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
