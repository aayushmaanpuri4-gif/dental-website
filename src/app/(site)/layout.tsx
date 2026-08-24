import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getSiteSettings } from "@/lib/site-data";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <>
      <SiteHeader clinicName={settings.clinicName} phone={settings.phone} />
      <main className="flex-1">{children}</main>
      <SiteFooter
        clinicName={settings.clinicName}
        phone={settings.phone}
        email={settings.email}
        address={settings.address}
        openingHours={settings.openingHours}
        dentistName={settings.dentistName}
      />
    </>
  );
}
