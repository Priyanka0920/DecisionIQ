"use client";

import React, { useState } from "react";
import { AlertCircle } from "lucide-react";
import MetricCard from "./MetricCard";
import HealthAutonomyRow from "./HealthAutonomyRow";
import DemandChartsRow from "./DemandChartsRow";
import OperationsRow from "./OperationsRow";
import DataQualityWatchlist from "./DataQualityWatchlist";

const KPIS = [
  { label: "TOTAL DEMAND RECORDS", value: "7,432,685", delta: "+4.8%", subtitle: "Verified Phase 1 dataset volume", icon: "layers" as const },
  { label: "UNIQUE PRODUCTS", value: "28,182", subtitle: "Active retail catalog SKUs", icon: "box" as const },
  { label: "ACTIVE STORES", value: "4 Stores", subtitle: "Regional fulfillment nodes", icon: "store" as const },
  { label: "AVERAGE DEMAND", value: "18.4 units", delta: "+1.4%", subtitle: "Mean velocity per recorded transaction", icon: "trend" as const },
];

export default function DashboardOverview() {
  const [retrying, setRetrying] = useState(false);

  return (
    <div className="px-7 pb-10 space-y-5">
      {/* Backend Notice Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#FFFBEB] dark:bg-[#2a1d14] border border-[#FDE68A] dark:border-[#f9bd20]/35">
        <div className="flex items-center gap-2.5 text-[13px] text-[#92400E] dark:text-[#fcd34d]">
          <AlertCircle className="w-4 h-4 text-[#D97706] dark:text-[#f9bd20] shrink-0" />
          <span>
            <strong className="font-semibold">Backend Notice:</strong> FastAPI backend currently unreachable at{" "}
            <code className="font-mono text-[12px]">http://localhost:8000</code>. Displaying verified Phase 1 retail dataset.
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setRetrying(true);
            setTimeout(() => setRetrying(false), 700);
          }}
          className="px-3 py-1.5 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] dark:bg-[#3a2816] dark:hover:bg-[#4a331c] border border-[#F59E0B]/30 dark:border-[#f9bd20]/40 text-[12px] font-semibold text-[#92400E] dark:text-[#fcd34d] cursor-pointer"
        >
          {retrying ? "Checking..." : "Retry Connection"}
        </button>
      </div>

      <HealthAutonomyRow />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {KPIS.map((kpi) => (
          <MetricCard key={kpi.label} {...kpi} />
        ))}
      </div>

      <DemandChartsRow />
      <OperationsRow />
      <DataQualityWatchlist />
    </div>
  );
}