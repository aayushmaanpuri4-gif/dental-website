import { Award, GraduationCap } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { isPlaceholder, type ClinicSettings } from "@/lib/site-data";

export function WhyChooseUs({ settings }: { settings: ClinicSettings }) {
  const points = [
    !isPlaceholder(settings.dentistExperience) && {
      icon: Award,
      title: settings.dentistExperience,
      description: `${settings.dentistName} brings decades of hands-on clinical practice to every appointment.`,
    },
    !isPlaceholder(settings.dentistPastPosition) && {
      icon: GraduationCap,
      title: settings.dentistPastPosition,
      description: "Academic leadership experience shaping the next generation of dental professionals.",
    },
  ].filter(Boolean) as { icon: typeof Award; title: string; description: string }[];

  if (points.length === 0) return null;

  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Verified Experience You Can Trust"
          align="center"
          className="mx-auto"
        />

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {points.map((point) => (
            <div
              key={point.title}
              className="flex flex-col items-start gap-4 rounded-2xl border border-border-soft bg-white p-8 shadow-sm shadow-teal-900/5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-teal-50">
                <point.icon className="h-6 w-6 text-teal-700" strokeWidth={1.5} />
              </span>
              <h3 className="font-display text-lg text-ink">{point.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{point.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
