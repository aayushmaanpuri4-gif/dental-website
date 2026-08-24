import { Stethoscope } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/sections/service-card";
import type { Service, ServiceImage } from "@prisma/client";

type ServiceWithImages = Service & { images: ServiceImage[] };

export function ServicesSection({
  services,
  preview = false,
}: {
  services: ServiceWithImages[];
  preview?: boolean;
}) {
  const items = preview ? services.slice(0, 6) : services;

  return (
    <section className="bg-cream-deep py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Dental Services"
            title="Care Tailored to Every Smile"
            description="Every treatment offered at the clinic, confirmed and described by the practice."
          />
          {preview && items.length > 0 && (
            <Button href="/services" variant="ghost" size="md" className="border border-teal-700/20">
              View All Services
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-12 flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-teal-700/20 bg-white/60 py-16 text-center">
            <Stethoscope className="h-8 w-8 text-teal-700/40" strokeWidth={1.5} />
            <p className="max-w-md text-sm text-teal-800/60">
              Services will be listed here once confirmed by the clinic. Nothing is published
              until it is verified.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
