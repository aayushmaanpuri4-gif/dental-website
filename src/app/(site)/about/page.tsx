import type { Metadata } from "next";
import { AboutDentist } from "@/components/sections/about-dentist";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { AppointmentSection } from "@/components/sections/appointment-section";
import { getSiteSettings } from "@/lib/site-data";
import { getFeaturedPhoto } from "@/lib/get-featured-photo";

export const metadata: Metadata = {
  title: "About the Dentist",
  description: "Learn about Dr. Abhiney Puri — 25+ years of experience, Ex-Principal, HIDS.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [settings, dentistPhotoUrl] = await Promise.all([
    getSiteSettings(),
    getFeaturedPhoto("DENTIST"),
  ]);

  return (
    <>
      <AboutDentist settings={settings} dentistPhotoUrl={dentistPhotoUrl} full />
      <WhyChooseUs settings={settings} />
      <AppointmentSection />
    </>
  );
}
