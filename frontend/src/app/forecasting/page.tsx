import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DemandForecastView from "@/components/dashboard/DemandForecastView";

export default function ForecastingPage() {
  return (
    <div className="diq-shell flex h-screen overflow-hidden">
      <DashboardSidebar />
      <main className="min-w-0 flex-1 h-full overflow-y-auto">
        <DashboardHeader
          section="Monitor"
          pageTitle="Demand Forecasting"
          datasetLabel="Phase 1 ML Models"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 90 days"
        />
        <DemandForecastView />
      </main>
    </div>
  );
}