"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryImage } from "@prisma/client";

const CATEGORY_LABELS: Record<string, string> = {
  CLINIC_EXTERIOR: "Clinic Exterior",
  RECEPTION: "Reception",
  TREATMENT_ROOM: "Treatment Rooms",
  EQUIPMENT: "Equipment",
  DENTIST: "Dentist",
  TEAM: "Team",
  SERVICES: "Services",
};

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const present = new Set(images.map((image) => image.category));
    return ["ALL", ...Array.from(present)];
  }, [images]);

  const filtered = useMemo(
    () => (activeCategory === "ALL" ? images : images.filter((i) => i.category === activeCategory)),
    [images, activeCategory]
  );

  if (images.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-teal-700/20 bg-white/60 py-20 text-center">
        <ImageOff className="h-8 w-8 text-teal-700/40" strokeWidth={1.5} />
        <p className="max-w-md text-sm text-teal-800/60">
          The gallery will appear here once official clinic photographs are uploaded by the admin.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
              activeCategory === category
                ? "border-teal-700 bg-teal-700 text-cream"
                : "border-border-soft bg-white text-ink-soft hover:border-teal-700/40"
            )}
          >
            {category === "ALL" ? "All Photos" : (CATEGORY_LABELS[category] ?? category)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setLightboxIndex(index)}
            className="group relative aspect-square overflow-hidden rounded-xl border border-border-soft bg-teal-50"
          >
            <Image
              src={image.url}
              alt={image.altText}
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightboxIndex(null)}
          >
            <X className="h-6 w-6" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
                }}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));
                }}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="relative h-[80vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[lightboxIndex].url}
              alt={filtered[lightboxIndex].altText}
              fill
              sizes="100vw"
              className="object-contain"
            />
            {filtered[lightboxIndex].caption && (
              <p className="absolute -bottom-10 left-0 right-0 text-center text-sm text-white/70">
                {filtered[lightboxIndex].caption}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
