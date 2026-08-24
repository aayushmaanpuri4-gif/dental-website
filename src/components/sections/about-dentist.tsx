import { GraduationCap, Award } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";
import { isPlaceholder, type ClinicSettings } from "@/lib/site-data";

export function AboutDentist({
  settings,
  dentistPhotoUrl,
  full = false,
}: {
  settings: ClinicSettings;
  dentistPhotoUrl?: string | null;
  full?: boolean;
}) {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <ImagePlaceholder
            src={dentistPhotoUrl}
            alt={settings.dentistName}
            label="Dentist Photo"
            aspect="aspect-[4/5]"
            className="shadow-xl shadow-teal-900/5"
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        </div>

        <div>
          <SectionHeading eyebrow="About the Dentist" title={settings.dentistName} />

          <ul className="mt-6 space-y-4">
            {!isPlaceholder(settings.dentistExperience) && (
              <li className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" strokeWidth={1.5} />
                <span className="text-base text-ink-soft">{settings.dentistExperience}</span>
              </li>
            )}
            {!isPlaceholder(settings.dentistPastPosition) && (
              <li className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" strokeWidth={1.5} />
                <span className="text-base text-ink-soft">{settings.dentistPastPosition}</span>
              </li>
            )}
          </ul>

          <div className="mt-8 rounded-2xl border border-dashed border-teal-700/25 bg-teal-50 p-6">
            {isPlaceholder(settings.dentistBio) ? (
              <p className="text-sm text-teal-800/70">
                <span className="font-semibold uppercase tracking-wide text-teal-800/80">
                  Biography placeholder —
                </span>{" "}
                the official biography for {settings.dentistName} will appear here once provided.
                No details are invented in the meantime.
              </p>
            ) : (
              <p className="whitespace-pre-line text-base leading-relaxed text-ink-soft">
                {settings.dentistBio}
              </p>
            )}
          </div>

          {!full && (
            <div className="mt-8">
              <Button href="/about" variant="ghost" size="md" className="border border-teal-700/20">
                More About Dr. {settings.dentistName.replace(/^Dr\.?\s*/i, "")}
              </Button>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
