import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import RiskDetectionView from "@/components/dashboard/RiskDetectionView";

export default function RiskAnalysisPage() {
  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Monitor"
          pageTitle="Risk Detection"
          datasetLabel="Continuous Scan"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 90 days"
        />
        <RiskDetectionView />
      </main>
    </div>
  );
}