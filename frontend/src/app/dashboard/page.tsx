import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DashboardOverview from "@/components/dashboard/DashboardOverview";

export default function DashboardPage() {
  return (
    <div className="diq-shell flex h-screen overflow-hidden">
      <DashboardSidebar />

      <main className="min-w-0 flex-1 h-full overflow-y-auto">
        <DashboardHeader />
        <DashboardOverview />
      </main>
    </div>
  );
}