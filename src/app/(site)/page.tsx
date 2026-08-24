import { Hero } from "@/components/sections/hero";
import { AboutDentist } from "@/components/sections/about-dentist";
import { ServicesSection } from "@/components/sections/services-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { AppointmentSection } from "@/components/sections/appointment-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { getSiteSettings } from "@/lib/site-data";
import { getFeaturedPhoto } from "@/lib/get-featured-photo";
import { dentalServiceService } from "@/lib/services/service.service";
import { buildDentistJsonLd } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settings, dentistPhotoUrl, services] = await Promise.all([
    getSiteSettings(),
    getFeaturedPhoto("DENTIST"),
    dentalServiceService.listPublished(),
  ]);

  const jsonLd = buildDentistJsonLd(settings);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero settings={settings} dentistPhotoUrl={dentistPhotoUrl} />
      <AboutDentist settings={settings} dentistPhotoUrl={dentistPhotoUrl} />
      <ServicesSection services={services} preview />
      <WhyChooseUs settings={settings} />
      <AppointmentSection compact />
      <ContactSection settings={settings} />
      <ReviewsSection />
    </>
  );
}
