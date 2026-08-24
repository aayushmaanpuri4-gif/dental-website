"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isPlaceholder } from "@/lib/site-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ clinicName, phone }: { clinicName: string; phone: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const hasPhone = !isPlaceholder(phone);
  const displayName = isPlaceholder(clinicName) ? "Dental Clinic" : clinicName;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled || open
          ? "border-border-soft bg-cream/95 backdrop-blur-md"
          : "border-transparent bg-cream/70 backdrop-blur-sm"
      )}
    >
      <Container className="flex h-18 items-center justify-between py-3">
        <Link href="/" className="font-display text-xl font-medium tracking-tight text-teal-900">
          {displayName}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium tracking-wide text-ink-soft transition-colors hover:text-teal-800",
                pathname === link.href && "text-teal-800"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {hasPhone && (
            <Button href={`tel:${phone.replace(/[^0-9+]/g, "")}`} variant="ghost" size="md">
              <Phone className="h-4 w-4" />
              {phone}
            </Button>
          )}
          <Button href="/appointment" variant="primary" size="md">
            Book an Appointment
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-teal-900 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-border-soft bg-cream lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-3 text-base font-medium text-ink-soft hover:bg-teal-50 hover:text-teal-800",
                  pathname === link.href && "bg-teal-50 text-teal-800"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 px-3">
              {hasPhone && (
                <Button href={`tel:${phone.replace(/[^0-9+]/g, "")}`} variant="ghost" size="md" className="justify-center border border-teal-700/20">
                  <Phone className="h-4 w-4" />
                  Call {phone}
                </Button>
              )}
              <Button href="/appointment" variant="primary" size="md" className="justify-center">
                Book an Appointment
              </Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
