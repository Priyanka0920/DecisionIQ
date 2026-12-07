import React from "react";
import Link from "next/link";
import {
  ChevronRight,
  CheckCircle2,
  Layers,
  ArrowLeftRight,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

const RISK_CATEGORIES = [
  { name: "Beverages", skus: 14, pct: 0, color: "#EF4444" },
  { name: "Frozen", skus: 10, pct: 0, color: "#F59E0B" },
  { name: "Dry Goods", skus: 8, pct: 46, color: "#F59E0B" },
  { name: "Household", skus: 5, pct: 29, color: "#10B981" },
];

const REORDER_ITEMS = [
  { sku: "BE-1042", name: "Oat Milk 1L", status: "Auto Placed" },
  { sku: "FR-8821", name: "Wild Berry Mix", status: "Awaiting Approval" },
  { sku: "PC-2219", name: "Daily Mineral", status: "Blocked" },
  { sku: "BK-4407", name: "Sourdough Loaf", status: "Auto Placed" },
  { sku: "PD-3092", name: "Baby Spinach 250g", status: "Awaiting Approval" },
];

const ACTIVITIES = [
  { label: "Purchase orders placed", count: 148, delta: "12", icon: Layers, bg: "bg-[#EEF2FF]", color: "text-[#4F46E5]" },
  { label: "Transfers suggested", count: 92, delta: "8", icon: ArrowLeftRight, bg: "bg-[#ECFDF5]", color: "text-[#10B981]" },
  { label: "Safety stock adjusted", count: 64, delta: "6", icon: ShieldCheck, bg: "bg-[#FFFBEB]", color: "text-[#F59E0B]" },
  { label: "Stockout alerts raised", count: 31, delta: "3", icon: AlertTriangle, bg: "bg-[#FEF2F2]", color: "text-[#EF4444]" },
];

export default function OperationsRow() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* Stock Risk by Category */}
      <div className="diq-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15.5px] font-bold text-[#111827]">Stock risk by category</h2>
            <Link href="/risk-analysis" className="text-[#9CA3AF] hover:text-[#111827]">
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {RISK_CATEGORIES.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between text-[13px] mb-1.5">
                  <span className="font-medium text-[#111827]">{item.name}</span>
                  <span className="font-bold text-[#111827] tabular-nums">
                    {item.skus} <span className="text-[11px] font-normal text-[#9CA3AF]">SKUs</span>
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
                  {item.pct > 0 && (
                    <div className="h-full rounded-full" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 mt-5 border-t border-[#F3F4F6] text-[12px]">
          <span className="text-[#6B7280]">Highest risk: Beverages</span>
          <span className="font-semibold text-[#EF4444] tabular-nums">37 total flagged</span>
        </div>
      </div>

      {/* Reorder Queue */}
      <div className="diq-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15.5px] font-bold text-[#111827]">Reorder queue</h2>
            <Link href="/inventory?tab=reorder" className="text-[#9CA3AF] hover:text-[#111827]">
              <ChevronRight className="w-4 h-4" />
            </Link>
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
          <Link href="/inventory?tab=reorder" className="font-semibold text-[#111827] hover:text-[#C25E28]">
            Process Batch →
          </Link>
        </div>
      </div>

      {/* Top Agent Activities */}
      <div className="diq-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[15.5px] font-bold text-[#111827]">Top agent activities</h2>
            <Link href="/what-if-analysis" className="text-[#9CA3AF] hover:text-[#111827]">
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-[#F3F4F6]">
            {ACTIVITIES.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.label} className="flex items-center justify-between py-2.5 gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`w-8 h-8 rounded-lg ${act.bg} ${act.color} flex items-center justify-center shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-[13px] font-medium text-[#111827] truncate">{act.label}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[13.5px] font-bold text-[#111827] tabular-nums">{act.count}</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[10.5px] font-semibold tabular-nums">
                      ↑ {act.delta}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 mt-3 border-t border-[#F3F4F6] text-[12px]">
          <span className="text-[#6B7280]">Autonomous policy execution</span>
          <span className="font-semibold text-[#059669] tabular-nums">99.4% precision</span>
        </div>
      </div>
    </div>
  );
}