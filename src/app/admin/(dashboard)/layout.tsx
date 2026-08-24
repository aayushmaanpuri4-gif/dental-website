import { auth } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { AdminMobileNav } from "@/components/admin/admin-mobile-nav";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const userName = session?.user?.name ?? session?.user?.email ?? "Admin";

  return (
    <div className="flex min-h-screen bg-cream-deep">
      <div className="hidden lg:block">
        <AdminSidebar userName={userName} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminMobileNav userName={userName} />
        <main className="flex-1 p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
