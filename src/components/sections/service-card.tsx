import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import type { Service, ServiceImage } from "@prisma/client";

type ServiceWithImages = Service & { images: ServiceImage[] };

export function ServiceCard({ service }: { service: ServiceWithImages }) {
  const primaryImage = service.images[0];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm shadow-teal-900/5 transition-shadow duration-300 hover:shadow-lg hover:shadow-teal-900/10">
      <ImagePlaceholder
        src={primaryImage?.url}
        alt={primaryImage?.altText ?? service.name}
        label={`${service.name} Image`}
        aspect="aspect-[4/3]"
        className="rounded-none rounded-t-2xl"
      />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl text-ink">{service.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft line-clamp-3">
          {service.description}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors group-hover:text-teal-800"
        >
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
