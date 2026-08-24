import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-gold-300/60 bg-gold-100/60 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900",
        className
      )}
    >
      {children}
    </span>
  );
}
