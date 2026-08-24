import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact-section";
import { getSiteSettings } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the clinic — phone, email, address, and opening hours.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return <ContactSection settings={settings} full />;
}
