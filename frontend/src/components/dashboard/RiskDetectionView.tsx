"use client";

import React, { useState } from "react";
import { ShieldAlert, AlertTriangle, Layers, CheckCircle2, ArrowRight, ChevronDown } from "lucide-react";

type Severity = "CRITICAL RISK" | "HIGH SEVERITY" | "MEDIUM SEVERITY";

interface RiskAlert {
  id: string;
  severity: Severity;
  sku: string;
  product: string;
  store: string;
  cause: string;
  recommendation: string;
}

const INITIAL_ALERTS: RiskAlert[] = [
  {
    id: "1",
    severity: "CRITICAL RISK",
    sku: "PE-5512",
    product: "Basmati Rice 5kg",
    store: "Store 1 (WH-North)",
    cause: "Stock at 100 units with historical weekend run-rate of 60 units/day. Depletion expected within 48h.",
    recommendation: "Approve expedited emergency transfer of 350 units from Central Hub.",
  },
  {
    id: "2",
    severity: "HIGH SEVERITY",
    sku: "BEV-1042",
    product: "Sourdough Loaf (Daily Fresh)",
    store: "Store 3 (WH-East)",
    cause: "Demand increased 34% post promotional leaflet distribution with discount match active.",
    recommendation: "Increase bakery delivery batch for Thursday morning by 120 units.",
  },
  {
    id: "3",
    severity: "MEDIUM SEVERITY",
    sku: "FR-8821",
    product: "Wild Berry Mix Frozen 500g",
    store: "Store 2 (WH-South)",
    cause: "Sudden velocity shift detected (+22% vs 4-week seasonal baseline).",
    recommendation: "Confirm supplier lead time and queue purchase order trigger.",
  },
];

const SEVERITY_BADGE: Record<Severity, string> = {
  "CRITICAL RISK": "bg-[#FEE2E2] text-[#DC2626] dark:bg-red-500/20 dark:text-red-300",
  "HIGH SEVERITY": "bg-[#FEF3C7] text-[#D97706] dark:bg-amber-500/20 dark:text-amber-300",
  "MEDIUM SEVERITY": "bg-[#FEF9C3] text-[#CA8A04] dark:bg-yellow-500/20 dark:text-yellow-300",
};

export default function RiskDetectionView() {
  const [filter, setFilter] = useState<string>("All Severities");
  const [alerts, setAlerts] = useState<RiskAlert[]>(INITIAL_ALERTS);
  const [mitigated, setMitigated] = useState<Record<string, boolean>>({});

  const visibleAlerts =
    filter === "All Severities" ? alerts : alerts.filter((a) => a.severity === filter);

  return (
    <div className="px-7 pb-10 space-y-5">
      {/* 4 Tinted Risk Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="rounded-2xl bg-white dark:bg-[#221627] border border-[#FECACA] dark:border-red-500/35 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-bold tracking-wider text-[#DC2626] dark:text-red-400 uppercase">STOCKOUT IMMINENT</span>
            <ShieldAlert className="w-4 h-4 text-[#DC2626] dark:text-red-400" />
          </div>
          <div className="text-[28px] font-extrabold text-[#111827] dark:text-white tabular-nums mt-2">3 SKUs</div>
          <div className="text-[12px] text-[#6B7280] dark:text-[#b8adc0] mt-1.5">Days of cover ≤ 3 across Stores 1 & 3</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#221627] border border-[#FDE68A] dark:border-amber-500/35 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-bold tracking-wider text-[#D97706] dark:text-amber-400 uppercase">DEMAND SPIKES</span>
            <AlertTriangle className="w-4 h-4 text-[#D97706] dark:text-amber-400" />
          </div>
          <div className="text-[28px] font-extrabold text-[#111827] dark:text-white tabular-nums mt-2">12 SKUs</div>
          <div className="text-[12px] text-[#6B7280] dark:text-[#b8adc0] mt-1.5">Velocity &gt; 2.5x seasonal median</div>
        </div>

        <div className="diq-card p-5">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-bold tracking-wider text-[#4B5563] dark:text-[#cbbdd6] uppercase">PRICE DISCREPANCIES</span>
            <Layers className="w-4 h-4 text-[#6B7280] dark:text-[#b8adc0]" />
          </div>
          <div className="text-[28px] font-extrabold text-[#111827] dark:text-white tabular-nums mt-2">18 Events</div>
          <div className="text-[12px] text-[#6B7280] dark:text-[#b8adc0] mt-1.5">Catalog vs POS discount mismatch</div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#221627] border border-[#A7F3D0] dark:border-emerald-500/35 p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-[10.5px] font-bold tracking-wider text-[#059669] dark:text-emerald-400 uppercase">RESOLVED TODAY</span>
            <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-emerald-400" />
          </div>
          <div className="text-[28px] font-extrabold text-[#111827] dark:text-white tabular-nums mt-2">24 Actions</div>
          <div className="text-[12px] text-[#6B7280] dark:text-[#b8adc0] mt-1.5">Autonomous reorders dispatched</div>
        </div>
      </div>

      {/* Prioritized Anomaly & Stockout Risk Table Card */}
      <div className="diq-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F3F4F6] dark:border-[#36233e]">
          <div>
            <h2 className="text-[16px] font-bold text-[#111827] dark:text-white">Prioritized Anomaly & Stockout Risk Table</h2>
            <p className="text-[12.5px] text-[#6B7280] dark:text-[#b8adc0] mt-0.5">
              Real-time severity scoring based on velocity shift, lead time, and days of cover.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[12.5px]">
            <span className="text-[#6B7280] dark:text-[#b8adc0]">Filter Severity:</span>
            <div className="relative">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="appearance-none h-9 pl-3 pr-8 rounded-xl bg-white dark:bg-[#2a1b31] border border-[#E5E7EB] dark:border-[#402b4a] font-semibold text-[#111827] dark:text-[#f6f0f8] cursor-pointer focus:outline-none"
              >
                <option value="All Severities">All Severities</option>
                <option value="CRITICAL RISK">Critical Risk</option>
                <option value="HIGH SEVERITY">High Severity</option>
                <option value="MEDIUM SEVERITY">Medium Severity</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] dark:text-[#b8adc0] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        <div className="divide-y divide-[#F3F4F6] dark:divide-[#36233e]">
          {visibleAlerts.map((alert) => (
            <div key={alert.id} className="py-5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold tracking-wider uppercase ${SEVERITY_BADGE[alert.severity]}`}>
                    {alert.severity}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#F3F4F6] dark:bg-[#2d1e36] text-[11px] font-mono font-semibold text-[#4B5563] dark:text-[#e6def0]">
                    {alert.sku}
                  </span>
                  <span className="text-[14px] font-bold text-[#111827] dark:text-white">{alert.product}</span>
                  <span className="text-[12.5px] text-[#6B7280] dark:text-[#b8adc0]">• {alert.store}</span>
                </div>

                <p className="text-[13px] text-[#374151] dark:text-[#dcd2e4]">
                  <strong className="font-semibold text-[#111827] dark:text-white">Cause & Pattern:</strong> {alert.cause}
                </p>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EEF2FF]/70 dark:bg-[#2c213d] border border-[#E0E7FF] dark:border-[#4b3869] text-[12.5px] text-[#4338CA] dark:text-[#fde68a]">
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    <strong className="font-semibold">Recommended Action:</strong> {alert.recommendation}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMitigated((prev) => ({ ...prev, [alert.id]: true }))}
                  className={`h-9 px-4 rounded-xl text-[12.5px] font-semibold transition-colors cursor-pointer ${
                    mitigated[alert.id]
                      ? "bg-[#059669] text-white"
                      : "bg-[#141518] hover:bg-[#26282E] dark:bg-[#f9bd20] dark:hover:bg-[#e5aa12] text-white dark:text-[#241328]"
                  }`}
                >
                  {mitigated[alert.id] ? "Mitigation Executed ✓" : "Execute Mitigation"}
                </button>
                <button
                  type="button"
                  onClick={() => setAlerts((prev) => prev.filter((a) => a.id !== alert.id))}
                  className="h-9 px-3.5 rounded-xl bg-white dark:bg-[#2a1b31] border border-[#E5E7EB] dark:border-[#402b4a] hover:bg-[#F9FAFB] dark:hover:bg-[#35223e] text-[12.5px] font-medium text-[#374151] dark:text-[#f6f0f8] cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}