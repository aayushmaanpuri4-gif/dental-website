import Link from "next/link";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { isPlaceholder } from "@/lib/site-data";

export function SiteFooter({
  clinicName,
  phone,
  email,
  address,
  openingHours,
  dentistName,
}: {
  clinicName: string;
  phone: string;
  email: string;
  address: string;
  openingHours: string;
  dentistName: string;
}) {
  const year = new Date().getFullYear();
  const displayName = isPlaceholder(clinicName) ? "Dental Clinic" : clinicName;

  return (
    <footer className="border-t border-border-soft bg-teal-900 text-cream">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        <div>
          <span className="font-display text-xl text-cream">{displayName}</span>
          <p className="mt-3 text-sm leading-relaxed text-cream/70">
            {dentistName} — trusted, experienced dental care.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-300">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/75">
            <li><Link href="/about" className="hover:text-cream">About the Dentist</Link></li>
            <li><Link href="/services" className="hover:text-cream">Services</Link></li>
            <li><Link href="/gallery" className="hover:text-cream">Gallery</Link></li>
            <li><Link href="/appointment" className="hover:text-cream">Book an Appointment</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-300">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/75">
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>{isPlaceholder(phone) ? "Phone number to be provided" : phone}</span>
            </li>
            <li className="flex gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>{isPlaceholder(email) ? "Email to be provided" : email}</span>
            </li>
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>{isPlaceholder(address) ? "Address to be provided" : address}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-300">Opening Hours</h3>
          <div className="mt-4 flex gap-2.5 text-sm text-cream/75">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
            <span className="whitespace-pre-line">
              {isPlaceholder(openingHours) ? "Opening hours to be provided" : openingHours}
            </span>
          </div>
        </div>
      </Container>

      <div className="border-t border-cream/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-cream/50 sm:flex-row">
          <p>&copy; {year} {displayName}. All rights reserved.</p>
          <Link href="/admin/login" className="hover:text-cream/80">
            Staff Login
          </Link>
        </Container>
      </div>
    </footer>
  );
}
