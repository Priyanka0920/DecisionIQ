import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DataQualityView from "@/components/dashboard/DataQualityView";

export default function DataQualityPage() {
  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Data & Metadata"
          pageTitle="Data Quality"
          datasetLabel="Just now"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 90 days"
        />
        <DataQualityView />
      </main>
    </div>
  );
}