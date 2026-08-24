import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Renders a real image when `src` is provided, otherwise a clearly labeled
 * placeholder so it's obvious in every environment (dev, staging, and even
 * production until real photos are uploaded) exactly what image is missing
 * and where it needs to be added via the admin dashboard.
 */
export function ImagePlaceholder({
  src,
  alt,
  label,
  aspect = "aspect-[4/3]",
  className,
  sizes,
  priority,
  tone = "light",
}: {
  src?: string | null;
  alt: string;
  label: string;
  aspect?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  tone?: "light" | "dark";
}) {
  if (src) {
    return (
      <div className={cn("relative overflow-hidden rounded-2xl", aspect, className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes ?? "(min-width: 1024px) 33vw, 100vw"}
          className="object-cover"
          priority={priority}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "relative flex flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed px-4 text-center",
        tone === "dark"
          ? "border-cream/25 bg-cream/[0.06]"
          : "border-teal-700/25 bg-teal-50",
        aspect,
        className
      )}
    >
      <ImageIcon
        className={cn("h-7 w-7", tone === "dark" ? "text-cream/40" : "text-teal-700/40")}
        strokeWidth={1.5}
      />
      <span
        className={cn(
          "text-xs font-semibold uppercase tracking-wider",
          tone === "dark" ? "text-cream/70" : "text-teal-800/60"
        )}
      >
        {label}
      </span>
      <span className={cn("text-[11px]", tone === "dark" ? "text-cream/40" : "text-teal-800/40")}>
        Awaiting official photograph
      </span>
    </div>
  );
}
