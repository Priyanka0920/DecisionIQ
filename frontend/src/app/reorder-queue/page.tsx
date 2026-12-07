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
                  <h2 className="text-[15.5px] font-bold text-[#111827]">Reorder queue</h2>
                  <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />
                </div>
                <div className="divide-y divide-[#F3F4F6]">
                  {REORDER_ITEMS.map((row) => (
                    <div key={row.sku} className="flex items-center justify-between py-2.5 gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="px-2 py-0.5 rounded-md bg-[#F3F4F6] text-[11px] font-semibold text-[#4B5563] font-mono shrink-0">
                          {row.sku}
                        </span>
                        <span className="text-[13px] font-semibold text-[#111827] truncate">{row.name}</span>
                      </div>
                      {row.status === "Auto Placed" && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-semibold shrink-0">
                          <CheckCircle2 className="w-3 h-3" />Auto Placed
                        </span>
                      )}
                      {row.status === "Awaiting Approval" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] text-[11px] font-semibold shrink-0">
                          Awaiting Approval
                        </span>
                      )}
                      {row.status === "Blocked" && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-[11px] font-semibold shrink-0">
                          Blocked
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#F3F4F6] text-[12px]">
                <span className="text-[#6B7280]">5 items queued for dispatch</span>
                <Link href="/purchase-orders" className="font-semibold text-[#111827] hover:text-[#C25E28]">
                  Process Batch →
                </Link>
              </div>
            </div>

            {/* Automated Policy Objectives */}
            <div className="diq-card p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-[15.5px] font-bold text-[#111827]">Automated Policy Objectives</h2>
                <p className="text-[12.5px] text-[#6B7280] mt-1">
                  Autonomous reorder policies execute based on real-time days-of-cover and supplier lead times.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6] text-[13px]">
                    <span className="text-[#4B5563]">Auto-Placed Ratio</span>
                    <span className="font-bold text-[#059669] tabular-nums">83.8%</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6] text-[13px]">
                    <span className="text-[#4B5563]">Awaiting Approval</span>
                    <span className="font-bold text-[#D97706] tabular-nums">2 items</span>
                  </div>
                  <div className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6] text-[13px]">
                    <span className="text-[#4B5563]">Blocked (Supplier Freeze)</span>
                    <span className="font-bold text-[#DC2626] tabular-nums">1 item</span>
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