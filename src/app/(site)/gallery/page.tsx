import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { AppointmentSection } from "@/components/sections/appointment-section";
import { galleryService } from "@/lib/services/gallery.service";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look inside the clinic — official photographs of our facility and team.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const images = await galleryService.listPublished();

  return (
    <>
      <section className="bg-cream py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Gallery"
            title="Inside the Clinic"
            description="Official photographs of our facility, equipment, and team."
            align="center"
            className="mx-auto"
          />
          <div className="mt-12">
            <GalleryGrid images={images} />
          </div>
        </Container>
      </section>
      <AppointmentSection compact />
    </>
  );
}
