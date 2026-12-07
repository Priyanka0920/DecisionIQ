"use client";

import React, { useState } from "react";
import { CheckCircle2, Info, AlertTriangle, Download, ArrowUpDown } from "lucide-react";

const QUALITY_CARDS = [
  { title: "Negative Demand", value: "0", note: "Rows with demand < 0 (returns/errors)", icon: CheckCircle2, color: "text-[#10B981]" },
  { title: "Zero Demand Records", value: "1,420", note: "Stockout or inactive periods recorded", icon: Info, color: "text-[#3B82F6]" },
  { title: "Price Anomalies", value: "18", note: "Deviations > 3.5 std dev from SKU mean", icon: AlertTriangle, color: "text-[#F59E0B]" },
  { title: "Unmatched Metadata", value: "42", note: "Missing product category or brand link", icon: AlertTriangle, color: "text-[#F59E0B]" },
];

const WATCHLIST = [
  { sku: "BEV-1042", product: "Sourdough Loaf", warehouse: "WH-North", dateAdded: "Feb 1, 2026", stocks: 500, reorder: 100, daysOfCover: 4 },
  { sku: "PD-3092", product: "Baby Spinach 250g", warehouse: "WH-North", dateAdded: "Feb 3, 2026", stocks: 300, reorder: 120, daysOfCover: 11 },
  { sku: "FR-8821", product: "Wild Berry Mix", warehouse: "WH-North", dateAdded: "Feb 6, 2026", stocks: 250, reorder: 200, daysOfCover: 5 },
  { sku: "PC-2219", product: "Cat Food 1.5kg", warehouse: "WH-North", dateAdded: "Feb 11, 2026", stocks: 900, reorder: 689, daysOfCover: 12 },
  { sku: "PE-5512", product: "Basmati Rice 5kg", warehouse: "WH-North", dateAdded: "Feb 21, 2026", stocks: 100, reorder: 72, daysOfCover: 2 },
];

function CoverDots({ days }: { days: number }) {
  const filled = Math.min(6, Math.max(1, Math.round((days / 12) * 6)));
  const color = days <= 5 ? "bg-[#F59E0B]" : "bg-[#10B981]";
  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex items-center gap-1">
        {Array.from({ length: 6 }).map((_, idx) => (
          <span key={idx} className={`w-2.5 h-1.5 rounded-full ${idx < filled ? color : "bg-[#E5E7EB]"}`} />
        ))}
      </div>
      <span className="text-[12.5px] font-semibold text-[#111827] tabular-nums w-5">{days}</span>
    </div>
  );
}

export default function DataQualityWatchlist() {
  const [sortAsc, setSortAsc] = useState(true);
  const [queued, setQueued] = useState<Record<string, boolean>>({});

  const rows = [...WATCHLIST].sort((a, b) => (sortAsc ? a.daysOfCover - b.daysOfCover : b.daysOfCover - a.daysOfCover));

  const exportCsv = () => {
    const csv = "SKU,Product,Warehouse,Date Added,Stocks,Re-Order,Days of Cover\n" +
      rows.map((r) => `${r.sku},"${r.product}",${r.warehouse},"${r.dateAdded}",${r.stocks},${r.reorder},${r.daysOfCover}`).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "sku-watchlist.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Data Quality & Pipeline Integrity */}
      <div id="data-quality" className="diq-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-bold text-[#111827]">Data Quality & Pipeline Integrity</h2>
              <p className="text-[12.5px] text-[#6B7280]">
                Validated over 7.4M demand records • Score: <strong className="font-semibold text-[#059669]">98.6%</strong>
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-bold tracking-wider uppercase">
            HEALTHY PIPELINE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {QUALITY_CARDS.map((q) => {
            const Icon = q.icon;
            return (
              <div key={q.title} className="p-4 rounded-xl bg-[#FAFAFB] border border-[#F3F4F6]">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-semibold text-[#4B5563]">{q.title}</span>
                  <Icon className={`w-4 h-4 ${q.color}`} />
                </div>
                <div className="text-[22px] font-extrabold text-[#111827] tabular-nums mt-2">{q.value}</div>
                <div className="text-[11.5px] text-[#6B7280] mt-1">{q.note}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SKU Watchlist */}
      <div className="diq-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-[16px] font-bold text-[#111827]">SKU Watchlist</h2>
            <p className="text-[12.5px] text-[#6B7280] mt-0.5">8 items flagged for automated inventory balance & review</p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#141518] hover:bg-[#26282E] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
                <th className="py-3 pr-4">SKU</th>
                <th className="py-3 px-4">PRODUCT</th>
                <th className="py-3 px-4">WAREHOUSE</th>
                <th className="py-3 px-4">DATE ADDED</th>
                <th className="py-3 px-4">STOCKS</th>
                <th className="py-3 px-4">RE-ORDER</th>
                <th className="py-3 px-4">
                  <button type="button" onClick={() => setSortAsc(!sortAsc)} className="inline-flex items-center gap-1 hover:text-[#111827] cursor-pointer">
                    <span>DAYS OF COVER</span>
                    <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 pl-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-[13px]">
              {rows.map((r) => (
                <tr key={r.sku} className="hover:bg-[#FAFAFB]">
                  <td className="py-3.5 pr-4 font-mono text-[12px] text-[#4B5563]">{r.sku}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#111827]">{r.product}</td>
                  <td className="py-3.5 px-4 text-[#4B5563]">{r.warehouse}</td>
                  <td className="py-3.5 px-4 text-[#4B5563] tabular-nums">{r.dateAdded}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#111827] tabular-nums">{r.stocks}</td>
                  <td className="py-3.5 px-4 text-[#4B5563] tabular-nums">{r.reorder}</td>
                  <td className="py-3.5 px-4"><CoverDots days={r.daysOfCover} /></td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-semibold">
                      <CheckCircle2 className="w-3 h-3" />Auto Placed
                    </span>
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => setQueued((prev) => ({ ...prev, [r.sku]: !prev[r.sku] }))}
                      className="text-[12.5px] font-semibold text-[#111827] underline underline-offset-4 hover:text-[#C25E28] cursor-pointer"
                    >
                      {queued[r.sku] ? "Queued ✓" : "Auto re-order"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}