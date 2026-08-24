"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/admin", label: "Overview", exact: true },
  { href: "/admin/appointments", label: "Appointments" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/gallery", label: "Gallery" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminMobileNav({ userName }: { userName: string }) {
  const pathname = usePathname();

  return (
    <header className="border-b border-border-soft bg-teal-900 text-cream lg:hidden">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="font-display text-base leading-tight">Clinic Admin</p>
          <p className="text-xs text-cream/60">{userName}</p>
        </div>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center gap-1.5 rounded-full bg-cream/10 px-3 py-1.5 text-xs font-medium"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3">
        {LINKS.map((link) => {
          const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                active ? "bg-cream text-teal-900" : "bg-cream/10 text-cream/80"
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
