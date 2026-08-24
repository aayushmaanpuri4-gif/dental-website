import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

/**
 * No verified patient reviews have been provided. Per policy, this section
 * never displays invented reviews or names — it stays as a clearly marked
 * empty state until the clinic supplies real, verified testimonials.
 */
export function ReviewsSection() {
  return (
    <section className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Patient Reviews" title="What Patients Say" align="center" className="mx-auto" />

        <div className="mx-auto mt-12 flex max-w-lg flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-teal-700/20 bg-cream-deep/60 py-16 text-center">
          <Quote className="h-8 w-8 text-teal-700/40" strokeWidth={1.5} />
          <p className="max-w-sm text-sm text-teal-800/60">
            Verified patient reviews will appear here once provided by the clinic. No reviews are
            invented or displayed without confirmation.
          </p>
        </div>
      </Container>
    </section>
  );
}
