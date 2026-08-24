import Link from "next/link";
import { CalendarClock, Stethoscope, Images, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

async function getStats() {
  const [pendingAppointments, totalAppointments, publishedServices, publishedGallery] =
    await Promise.all([
      prisma.appointment.count({ where: { status: "PENDING" } }),
      prisma.appointment.count(),
      prisma.service.count({ where: { isPublished: true } }),
      prisma.galleryImage.count({ where: { isPublished: true } }),
    ]);
  return { pendingAppointments, totalAppointments, publishedServices, publishedGallery };
}

export default async function AdminOverviewPage() {
  const stats = await getStats();

  const cards = [
    {
      label: "Pending Appointments",
      value: stats.pendingAppointments,
      href: "/admin/appointments?status=PENDING",
      icon: CalendarClock,
      highlight: stats.pendingAppointments > 0,
    },
    {
      label: "Total Appointments",
      value: stats.totalAppointments,
      href: "/admin/appointments",
      icon: CalendarClock,
    },
    {
      label: "Published Services",
      value: stats.publishedServices,
      href: "/admin/services",
      icon: Stethoscope,
    },
    {
      label: "Published Gallery Photos",
      value: stats.publishedGallery,
      href: "/admin/gallery",
      icon: Images,
    },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl text-ink">Overview</h1>
      <p className="mt-1 text-sm text-ink-soft">A quick summary of clinic activity.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group flex flex-col gap-3 rounded-2xl border border-border-soft bg-white p-6 shadow-sm shadow-teal-900/5 transition-shadow hover:shadow-md"
          >
            <span
              className={
                card.highlight
                  ? "flex h-10 w-10 items-center justify-center rounded-full bg-gold-100"
                  : "flex h-10 w-10 items-center justify-center rounded-full bg-teal-50"
              }
            >
              <card.icon
                className={card.highlight ? "h-5 w-5 text-gold-600" : "h-5 w-5 text-teal-700"}
                strokeWidth={1.5}
              />
            </span>
            <p className="text-3xl font-semibold text-ink">{card.value}</p>
            <p className="text-sm text-ink-soft">{card.label}</p>
            <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-teal-700 opacity-0 transition-opacity group-hover:opacity-100">
              View <ArrowRight className="h-3 w-3" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
