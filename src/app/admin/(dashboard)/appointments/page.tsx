import { AppointmentsManager } from "@/components/admin/appointments-manager";

interface PageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function AdminAppointmentsPage({ searchParams }: PageProps) {
  const { status } = await searchParams;
  return <AppointmentsManager initialStatus={status ?? ""} />;
}
