import Link from "next/link";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";
import DataQualityWatchlist from "@/components/dashboard/DataQualityWatchlist";

const REORDER_ITEMS = [
  { sku: "BE-1042", name: "Oat Milk 1L", status: "Auto Placed" },
  { sku: "FR-8821", name: "Wild Berry Mix", status: "Awaiting Approval" },
  { sku: "PC-2219", name: "Daily Mineral", status: "Blocked" },
  { sku: "BK-4407", name: "Sourdough Loaf", status: "Auto Placed" },
  { sku: "PD-3092", name: "Baby Spinach 250g", status: "Awaiting Approval" },
];

export default function ReorderQueuePage() {
  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Act"
          pageTitle="Reorder Queue"
          datasetLabel="Live Queue"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 30 days"
        />

        <div className="px-7 pb-10 space-y-5">
          {/* Top 2-Column Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Reorder Queue List */}
            <div className="diq-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[15.5px] font-bold text-[#111827] dark:text-white">Reorder queue</h2>
                  <ChevronRight className="w-4 h-4 text-[#9CA3AF] dark:text-[#b8adc0]" />
                </div>
                <div className="divide-y divide-[#F3F4F6] dark:divide-[#36233e]">
                  {REORDER_ITEMS.map((row) => (
                    <div key={row.sku} className="flex items-center justify-between py-2.5 gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded-md bg-[#F3F4F6] dark:bg-[#2d1e36] text-[11px] font-semibold text-[#4B5563] dark:text-[#e6def0] font-mono shrink-0">
                          {row.sku}
                        </span>
                        <span className="text-[13px] font-semibold text-[#111827] dark:text-white truncate">{row.name}</span>
                      </div>
                      {row.status === "Auto Placed" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-500/20 border border-[#A7F3D0] dark:border-emerald-500/35 text-[#059669] dark:text-emerald-300 text-[11px] font-semibold shrink-0">
                          <CheckCircle2 className="w-3 h-3" />Auto Placed
                        </span>
                      )}
                      {row.status === "Awaiting Approval" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFFBEB] dark:bg-amber-500/20 border border-[#FDE68A] dark:border-amber-500/35 text-[#D97706] dark:text-amber-300 text-[11px] font-semibold shrink-0">
                          Awaiting Approval
                        </span>
                      )}
                      {row.status === "Blocked" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FEF2F2] dark:bg-red-500/20 border border-[#FECACA] dark:border-red-500/35 text-[#DC2626] dark:text-red-300 text-[11px] font-semibold shrink-0">
                          Blocked
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#F3F4F6] dark:border-[#36233e] text-[12px]">
                <span className="text-[#6B7280] dark:text-[#b8adc0]">5 items queued for dispatch</span>
                <Link href="/purchase-orders" className="font-semibold text-[#111827] dark:text-[#f9bd20] hover:text-[#C25E28]">
                  Process Batch →
                </Link>
              </div>
            </div>

            {/* Automated Policy Objectives */}
            <div className="diq-card p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-[15.5px] font-bold text-[#111827] dark:text-white">Automated Policy Objectives</h2>
                <p className="text-[12.5px] text-[#6B7280] dark:text-[#b8adc0] mt-1">
                  Autonomous reorder policies execute based on real-time days-of-cover and supplier lead times.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a] text-[13px]">
                    <span className="text-[#4B5563] dark:text-[#e6def0]">Auto-Placed Ratio</span>
                    <span className="font-bold text-[#059669] dark:text-emerald-400 tabular-nums">83.8%</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a] text-[13px]">
                    <span className="text-[#4B5563] dark:text-[#e6def0]">Awaiting Approval</span>
                    <span className="font-bold text-[#D97706] dark:text-amber-400 tabular-nums">2 items</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a] text-[13px]">
                    <span className="text-[#4B5563] dark:text-[#e6def0]">Blocked (Supplier Freeze)</span>
                    <span className="font-bold text-[#DC2626] dark:text-red-400 tabular-nums">1 item</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SKU Watchlist Table */}
          <DataQualityWatchlist />
        </div>
      </main>
    </div>
  );
}