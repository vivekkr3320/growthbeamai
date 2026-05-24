import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { isDemoMode } from "@/lib/runtime-config";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const demo = isDemoMode();

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <DashboardSidebar demo={demo} />
      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-6xl p-4 sm:p-8">{children}</div>
      </main>
    </div>
  );
}
