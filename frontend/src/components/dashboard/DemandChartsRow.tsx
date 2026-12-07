"use client";

import React, { useState } from "react";
import { Tag, CheckCircle2 } from "lucide-react";

type Granularity = "Month" | "Week" | "Day";

const SERIES: Record<Granularity, { labels: string[]; actual: number[]; forecast: number[]; max: number }> = {
  Month: {
    labels: ["Aug '22", "Nov '22", "Feb '23", "May '23", "Aug '23", "Nov '23", "Feb '24", "May '24", "Sep '24"],
    actual: [288, 315, 300, 329, 342, 368, 342, 379, 398],
    forecast: [284, 310, 302, 324, 344, 365, 346, 376, 394],
    max: 400,
  },
  Week: {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9"],
    actual: [74, 79, 76, 84, 88, 92, 87, 95, 99],
    forecast: [73, 78, 77, 83, 89, 91, 88, 94, 98],
    max: 100,
  },
  Day: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue"],
    actual: [11.2, 12.1, 11.8, 12.9, 14.4, 15.1, 13.8, 12.6, 13.4],
    forecast: [11.0, 11.9, 12.0, 12.7, 14.1, 14.9, 13.6, 12.8, 13.2],
    max: 16,
  },
};

const DISCOUNTS = [
  { name: "Beverages", value: 485, color: "#4F46E5" },
  { name: "Frozen Foods", value: 378, color: "#06B6D4" },
  { name: "Dry Goods & Staples", value: 342, color: "#10B981" },
  { name: "Household Care", value: 198, color: "#F59E0B" },
  { name: "Snacks & Confectionery", value: 118, color: "#8B5CF6" },
];

export default function DemandChartsRow() {
  const [granularity, setGranularity] = useState<Granularity>("Month");
  const { labels, actual, forecast, max } = SERIES[granularity];

  const toPts = (vals: number[]) =>
    vals.map((v, i) => ({
      x: 38 + (i / (vals.length - 1)) * 586,
      y: 16 + 166 - (v / max) * 166,
    }));

  const smoothPath = (pts: { x: number; y: number }[]) =>
    pts.reduce(
      (acc, p, i, arr) =>
        i === 0 ? `M ${p.x} ${p.y}` : `${acc} C ${(arr[i - 1].x + p.x) / 2} ${arr[i - 1].y}, ${(arr[i - 1].x + p.x) / 2} ${p.y}, ${p.x} ${p.y}`,
      ""
    );

  const actualPts = toPts(actual);
  const forecastPts = toPts(forecast);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
      {/* Historical Demand Trend */}
      <div className="diq-card p-6 xl:col-span-8 flex flex-col justify-between">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-[15.5px] font-bold text-[#111827]">Historical Demand Trend & Forecast</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold">Phase 1 Actuals</span>
            </div>
            <p className="text-[12.5px] text-[#6B7280] mt-0.5">
              Historical demand from Aug 2022 to Sep 2024 across 4 store locations
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F9FAFB] text-[12px] font-medium text-[#374151]">
              By Store View
            </button>
            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F3F4F6] border border-[#E5E7EB]">
              {(["Month", "Week", "Day"] as Granularity[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setGranularity(tab)}
                  className={`px-2.5 py-1 rounded-md text-[12px] font-semibold transition-colors cursor-pointer ${
                    granularity === tab ? "bg-white text-[#111827] shadow-2xs" : "text-[#6B7280] hover:text-[#111827]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-5 mt-4 mb-1 text-[12px] font-medium text-[#374151]">
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]" />Actual Demand</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />Model Forecast</span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 640 210" className="w-full h-[225px] min-w-[500px]">
            {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
              const y = 16 + 166 - r * 166;
              return (
                <g key={i}>
                  <line x1="38" y1={y} x2="624" y2={y} stroke="#F3F4F6" strokeWidth="1" />
                  <text x="30" y={y + 4} textAnchor="end" className="fill-[#9CA3AF] text-[10.5px] font-medium tabular-nums">
                    {Math.round(r * max)}k
                  </text>
                </g>
              );
            })}
            <path d={smoothPath(forecastPts)} fill="none" stroke="#10B981" strokeWidth="2.2" strokeDasharray="4 4" />
            <path d={smoothPath(actualPts)} fill="none" stroke="#4F46E5" strokeWidth="2.4" />
            {actualPts.map((pt, idx) => (
              <g key={idx}>
                <circle cx={pt.x} cy={pt.y} r="3.8" fill="#4F46E5" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x={pt.x} y="204" textAnchor="middle" className="fill-[#9CA3AF] text-[10.5px] font-medium">
                  {labels[idx]}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Discount Record Coverage */}
      <div className="diq-card p-6 xl:col-span-4 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-[15.5px] font-bold text-[#111827]">Discount Record Coverage</h2>
                <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-semibold tabular-nums">0.0% Matched</span>
              </div>
              <p className="text-[12px] text-[#6B7280] mt-1">0 of 7,432,685 demand rows matched to discount events</p>
            </div>
            <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
              <Tag className="w-4 h-4" />
            </span>
          </div>

          <div className="w-full h-2 rounded-full bg-[#F3F4F6] mt-4" />

          <div className="flex items-center justify-between mt-2.5 text-[12px] text-[#4B5563]">
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#4F46E5]" /><strong className="text-[#111827] tabular-nums">0</strong> Matched</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#D1D5DB]" /><strong className="text-[#111827] tabular-nums">0</strong> Unmatched</span>
          </div>

          <div className="mt-5">
            <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-3">MATCHED DISCOUNTS BY CATEGORY</div>
            <div className="space-y-3">
              {DISCOUNTS.map((cat) => (
                <div key={cat.name} className="grid grid-cols-12 items-center gap-2.5">
                  <span className="col-span-4 text-[11.5px] font-medium text-[#4B5563] text-right leading-tight">{cat.name}</span>
                  <div className="col-span-8">
                    <div className="h-4 rounded-sm" style={{ width: `${(cat.value / 600) * 100}%`, backgroundColor: cat.color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-12 mt-2">
              <div className="col-span-4" />
              <div className="col-span-8 flex justify-between text-[10.5px] text-[#9CA3AF] tabular-nums">
                <span>0k</span><span>150k</span><span>300k</span><span>450k</span><span>600k</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3.5 mt-4 border-t border-[#F3F4F6] text-[12px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#059669]">
            <CheckCircle2 className="w-3.5 h-3.5" />Discount feature pipeline validated
          </span>
          <span className="text-[#9CA3AF]">Phase 1 Pipeline</span>
        </div>
      </div>
    </div>
  );
}