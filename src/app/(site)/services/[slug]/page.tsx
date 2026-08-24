import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { AppointmentSection } from "@/components/sections/appointment-section";
import { serviceRepository } from "@/lib/repositories/service.repository";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await serviceRepository.findBySlug(slug);
  if (!service || !service.isPublished) return { title: "Service" };
  return {
    title: service.name,
    description: service.description.slice(0, 155),
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await serviceRepository.findBySlug(slug);

  if (!service || !service.isPublished) notFound();

  const images = service.images.length > 0 ? service.images : [null];

  return (
    <>
      <section className="bg-cream py-16 sm:py-24">
        <Container>
          <Link
            href="/services"
            className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 hover:text-teal-800"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="grid gap-4 sm:grid-cols-2">
              {images.map((image, index) => (
                <ImagePlaceholder
                  key={image?.id ?? index}
                  src={image?.url}
                  alt={image?.altText ?? service.name}
                  label={`${service.name} Image`}
                  aspect="aspect-[4/3]"
                  className={images.length === 1 ? "sm:col-span-2" : ""}
                />
              ))}
            </div>

            <div>
              <h1 className="font-display text-3xl text-ink sm:text-4xl">{service.name}</h1>
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-ink-soft">
                {service.description}
              </p>
              <div className="mt-8">
                <Button href="/appointment" variant="primary" size="lg">
                  Book an Appointment
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <AppointmentSection compact />
    </>
  );
}
