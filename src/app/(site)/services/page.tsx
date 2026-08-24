import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/services-section";
import { AppointmentSection } from "@/components/sections/appointment-section";
import { dentalServiceService } from "@/lib/services/service.service";

export const metadata: Metadata = {
  title: "Dental Services",
  description: "Explore the dental treatments and services offered at the clinic.",
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await dentalServiceService.listPublished();

  return (
    <>
      <ServicesSection services={services} />
      <AppointmentSection />
    </>
  );
}
