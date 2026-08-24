import { isPlaceholder, type ClinicSettings } from "@/lib/site-data";

/**
 * Builds Dentist/LocalBusiness structured data using only verified values.
 * Any field that is still a placeholder is omitted entirely rather than
 * filled with a guess, so we never publish fabricated structured data.
 */
export function buildDentistJsonLd(settings: ClinicSettings) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: isPlaceholder(settings.clinicName) ? settings.dentistName : settings.clinicName,
  };

  if (!isPlaceholder(settings.phone)) data.telephone = settings.phone;
  if (!isPlaceholder(settings.email)) data.email = settings.email;
  if (!isPlaceholder(settings.address)) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: settings.address,
    };
  }
  if (!isPlaceholder(settings.openingHours)) {
    data.openingHours = settings.openingHours;
  }

  data.employee = {
    "@type": "Person",
    name: settings.dentistName,
    ...(isPlaceholder(settings.dentistPastPosition)
      ? {}
      : { jobTitle: settings.dentistPastPosition }),
  };

  return data;
}
