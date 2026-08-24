import { Phone, ShieldCheck, Award, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { isPlaceholder, type ClinicSettings } from "@/lib/site-data";

export function Hero({
  settings,
  dentistPhotoUrl,
}: {
  settings: ClinicSettings;
  dentistPhotoUrl?: string | null;
}) {
  const hasPhone = !isPlaceholder(settings.phone);

  return (
    <section className="relative overflow-hidden bg-teal-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #fbf8f3 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />

      <Container className="relative grid gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-28">
        <div className="max-w-xl">
          <span className="mb-6 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-gold-300">
            {isPlaceholder(settings.clinicName) ? "Premium Dental Care" : settings.clinicName}
          </span>

          <h1 className="font-display text-4xl leading-[1.1] tracking-tight text-cream sm:text-5xl lg:text-[3.25rem]">
            {isPlaceholder(settings.heroHeadline)
              ? "Trusted Dental Care, Backed by Decades of Experience"
              : settings.heroHeadline}
          </h1>

          <div className="mt-6 space-y-1">
            <p className="font-display text-xl text-cream">{settings.dentistName}</p>
            {!isPlaceholder(settings.dentistExperience) && (
              <p className="text-sm font-medium text-gold-300">{settings.dentistExperience}</p>
            )}
            {!isPlaceholder(settings.dentistPastPosition) && (
              <p className="text-sm text-cream/70">{settings.dentistPastPosition}</p>
            )}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/appointment" variant="secondary" size="lg">
              Book an Appointment
            </Button>
            {hasPhone ? (
              <Button href={`tel:${settings.phone.replace(/[^0-9+]/g, "")}`} variant="outline" size="lg">
                <Phone className="h-4 w-4" />
                Call the Clinic
              </Button>
            ) : (
              <Button href="/contact" variant="outline" size="lg">
                <Phone className="h-4 w-4" />
                Call the Clinic
              </Button>
            )}
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-cream/15 pt-8">
            <div className="flex flex-col gap-1.5">
              <Award className="h-5 w-5 text-gold-300" strokeWidth={1.5} />
              <dt className="text-xs text-cream/60">Experience</dt>
              <dd className="text-sm font-semibold text-cream">
                {isPlaceholder(settings.dentistExperience) ? "—" : settings.dentistExperience}
              </dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <ShieldCheck className="h-5 w-5 text-gold-300" strokeWidth={1.5} />
              <dt className="text-xs text-cream/60">Approach</dt>
              <dd className="text-sm font-semibold text-cream">Patient-First Care</dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <Clock className="h-5 w-5 text-gold-300" strokeWidth={1.5} />
              <dt className="text-xs text-cream/60">Hours</dt>
              <dd className="text-sm font-semibold text-cream">
                {isPlaceholder(settings.openingHours) ? "See Contact" : "As Listed"}
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-gold-300/20 via-transparent to-teal-500/20 blur-2xl" />
          <ImagePlaceholder
            src={dentistPhotoUrl}
            alt={settings.dentistName}
            label="Dentist Photo"
            aspect="aspect-[4/5]"
            tone="dark"
            className="shadow-2xl shadow-black/20"
            priority
          />
        </div>
      </Container>
    </section>
  );
}
