import { Mail, MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { isPlaceholder, type ClinicSettings } from "@/lib/site-data";

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const missing = isPlaceholder(value);
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border-soft bg-white p-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50">
        <Icon className="h-5 w-5 text-teal-700" strokeWidth={1.5} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft/60">{label}</p>
        <p className={missing ? "mt-1 text-sm italic text-ink-soft/50" : "mt-1 whitespace-pre-line text-sm font-medium text-ink"}>
          {missing ? "To be provided" : value}
        </p>
      </div>
    </div>
  );
}

export function ContactSection({ settings, full = false }: { settings: ClinicSettings; full?: boolean }) {
  const hasPhone = !isPlaceholder(settings.phone);
  const hasAddress = !isPlaceholder(settings.address);
  const hasMap = !isPlaceholder(settings.mapEmbedUrl);

  return (
    <section className="bg-cream-deep py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Visit the Clinic"
          title={full ? "Contact Us" : "Get in Touch"}
          description="Reach out by phone, email, or stop by the clinic during opening hours."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <ContactRow icon={Phone} label="Phone" value={settings.phone} />
            <ContactRow icon={Mail} label="Email" value={settings.email} />
            <ContactRow icon={MapPin} label="Address" value={settings.address} />
            <ContactRow icon={Clock} label="Opening Hours" value={settings.openingHours} />
          </div>

          <div className="flex flex-col gap-6">
            {hasMap ? (
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border-soft shadow-sm">
                <iframe
                  src={settings.mapEmbedUrl}
                  className="h-full w-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Clinic location map"
                />
              </div>
            ) : (
              <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-teal-700/25 bg-white/60 text-center">
                <MapPin className="h-7 w-7 text-teal-700/40" strokeWidth={1.5} />
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-800/60">
                  Google Maps Location
                </span>
                <span className="text-[11px] text-teal-800/40">Awaiting official map link</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              {hasPhone && (
                <Button href={`tel:${settings.phone.replace(/[^0-9+]/g, "")}`} variant="primary" size="md">
                  <Phone className="h-4 w-4" />
                  Call Now
                </Button>
              )}
              {hasAddress && (
                <Button
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                  size="md"
                  className="border border-teal-700/20"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </Button>
              )}
              <Button href="/appointment" variant="secondary" size="md">
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
