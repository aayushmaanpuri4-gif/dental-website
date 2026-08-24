import type { Metadata } from "next";
import { AppointmentSection } from "@/components/sections/appointment-section";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Book a dental appointment online — the clinic will confirm your visit.",
};

export const dynamic = "force-dynamic";

export default function AppointmentPage() {
  return <AppointmentSection />;
}
