"use client";

import React, { useState } from "react";
import { Play, SlidersHorizontal, CheckCircle2, ArrowRight } from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

export default function InventoryOptimizationPage() {
  const [serviceLevel, setServiceLevel] = useState("95% (Standard Retail SLA)");
  const [penaltyWeight, setPenaltyWeight] = useState("1.0x (Balanced Baseline)");
  const [budget, setBudget] = useState("250000");
  const [leadBuffer, setLeadBuffer] = useState("2");
  const [hasRun, setHasRun] = useState(false);

  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Act"
          pageTitle="Inventory Optimization"
          datasetLabel="Optimization Ready"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 30 days"
        />

        <div className="px-7 pb-10 space-y-5">
          {/* Scenario Optimizer Card */}
          <div className="diq-card p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-[16px] font-bold text-[#111827]">
                  Multi-Echelon Inventory Scenario Optimizer
                </h2>
                <p className="text-[12.5px] text-[#6B7280] mt-0.5">
                  Calculate economic order quantities (EOQ), reorder points (ROP), and safety stock buffers based on 7.4M demand points.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setHasRun(true)}
                className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-[#141518] hover:bg-[#26282E] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Optimization</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  TARGET SERVICE LEVEL
                </label>
                <select
                  value={serviceLevel}
                  onChange={(e) => setServiceLevel(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] font-medium text-[#111827] focus:outline-none"
                >
                  <option>95% (Standard Retail SLA)</option>
                  <option>98% (High Priority SLA)</option>
                  <option>92% (Cost-Optimized SLA)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  HOLDING COST PENALTY WEIGHT
                </label>
                <select
                  value={penaltyWeight}
                  onChange={(e) => setPenaltyWeight(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] font-medium text-[#111827] focus:outline-none"
                >
                  <option>1.0x (Balanced Baseline)</option>
                  <option>1.5x (Lean Inventory)</option>
                  <option>0.75x (Buffer Heavy)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  CAPITAL BUDGET CONSTRAINT ($)
                </label>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] font-medium text-[#111827] tabular-nums focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  LEAD TIME BUFFER (DAYS)
                </label>
                <input
                  type="number"
                  value={leadBuffer}
                  onChange={(e) => setLeadBuffer(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] font-medium text-[#111827] tabular-nums focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Bottom Output Card */}
          {!hasRun ? (
            <div className="diq-card py-16 px-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-[#F3F4F6] text-[#6B7280] flex items-center justify-center mb-4">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3 className="text-[15.5px] font-bold text-[#111827]">
                Ready to compute optimization scenario
              </h3>
              <p className="text-[12.5px] text-[#6B7280] max-w-md mt-1.5 leading-relaxed">
                Configure parameters above and click &quot;Run Optimization&quot; to simulate multi-echelon replenishment policies against the Phase 1 dataset.
              </p>
            </div>
          ) : (
            <div className="diq-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#059669] font-semibold text-[13.5px]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Scenario Computed • Budget Utilized: ${Number(budget).toLocaleString()} ({serviceLevel})</span>
                </div>
                <span className="text-[12px] text-[#6B7280]">Lead Buffer: +{leadBuffer} days</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6]">
                  <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">PROJECTED STOCKOUT REDUCTION</div>
                  <div className="text-[24px] font-extrabold text-[#111827] tabular-nums mt-1.5">-64.2%</div>
                  <div className="text-[12px] text-[#059669] mt-1">Across 4 regional store hubs</div>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6]">
                  <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">RECOMMENDED REORDERS</div>
                  <div className="text-[24px] font-extrabold text-[#111827] tabular-nums mt-1.5">142 SKUs</div>
                  <div className="text-[12px] text-[#6B7280] mt-1">Aligned with {penaltyWeight}</div>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6]">
                  <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">ESTIMATED WORKING CAPITAL</div>
                  <div className="text-[24px] font-extrabold text-[#111827] tabular-nums mt-1.5">$218,450</div>
                  <div className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#4F46E5] mt-1">
                    <span>Within budget cap</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}