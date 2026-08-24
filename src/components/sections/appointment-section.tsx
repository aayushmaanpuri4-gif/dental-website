import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { AppointmentForm } from "@/components/forms/appointment-form";

export function AppointmentSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="book" className="relative overflow-hidden bg-teal-800 py-20 sm:py-28">
      <div className="pointer-events-none absolute -left-24 -bottom-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
      <Container className="relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Book a Visit"
            title={compact ? "Ready to Get Started?" : "Book an Appointment"}
            description="Fill in your details and preferred time — the clinic will confirm your appointment by phone or email."
            light
          />
          <ul className="mt-8 space-y-3 text-sm text-cream/70">
            <li>• Your information is only visible to clinic staff.</li>
            <li>• You will receive a confirmation call or email.</li>
            <li>• Please arrive 10 minutes before your scheduled time.</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-cream p-6 shadow-2xl shadow-black/20 sm:p-8">
          <AppointmentForm />
        </div>
      </Container>
    </section>
  );
}
