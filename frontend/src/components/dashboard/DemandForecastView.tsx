"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

type Horizon = "7 Days" | "14 Days" | "30 Days";

const HORIZON_DATA: Record<
  Horizon,
  {
    mape: string;
    rmse: string;
    r2: string;
    labels: string[];
    actual: (number | null)[];
    forecast: number[];
    upper: number[];
    lower: number[];
  }
> = {
  "7 Days": {
    mape: "4.12%",
    rmse: "162.8 units",
    r2: "0.946",
    labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7"],
    actual: [12.4, 13.1, 12.9, 14.2, null, null, null],
    forecast: [12.3, 12.9, 13.0, 14.0, 14.8, 15.5, 15.1],
    upper: [13.1, 13.8, 13.9, 15.0, 16.1, 17.0, 16.6],
    lower: [11.5, 12.0, 12.1, 13.0, 13.5, 14.0, 13.6],
  },
  "14 Days": {
    mape: "4.82%",
    rmse: "184.2 units",
    r2: "0.934",
    labels: [
      "Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7",
      "Day 8", "Day 9", "Day 10", "Day 11", "Day 12", "Day 13", "Day 14",
    ],
    actual: [12.4, 13.1, 12.9, 14.2, 15.6, 14.8, 13.5, null, null, null, null, null, null, null],
    forecast: [12.3, 12.8, 13.0, 13.9, 15.2, 14.7, 13.6, 13.9, 14.3, 15.0, 16.2, 15.8, 14.5, 14.1],
    upper: [13.0, 13.6, 13.8, 14.8, 16.2, 15.7, 14.6, 15.1, 15.7, 16.6, 18.1, 17.8, 16.6, 16.3],
    lower: [11.6, 12.0, 12.2, 13.0, 14.2, 13.7, 12.6, 12.7, 12.9, 13.4, 14.3, 13.8, 12.4, 11.9],
  },
  "30 Days": {
    mape: "5.45%",
    rmse: "210.5 units",
    r2: "0.918",
    labels: ["D1", "D4", "D7", "D10", "D13", "D16", "D19", "D22", "D25", "D28", "D30"],
    actual: [12.4, 14.2, 13.5, 15.1, 14.6, null, null, null, null, null, null],
    forecast: [12.3, 13.9, 13.6, 14.9, 14.5, 15.4, 16.3, 15.9, 16.8, 17.2, 16.9],
    upper: [13.1, 14.9, 14.7, 16.2, 15.9, 17.0, 18.2, 17.9, 19.0, 19.5, 19.2],
    lower: [11.5, 12.9, 12.5, 13.6, 13.1, 13.8, 14.4, 13.9, 14.6, 14.9, 14.6],
  },
};

export default function DemandForecastView() {
  const [horizon, setHorizon] = useState<Horizon>("14 Days");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const data = HORIZON_DATA[horizon];

  const chartW = 860;
  const chartH = 265;
  const padL = 42;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;
  const maxVal = 20;

  const toCoords = (vals: number[]) =>
    vals.map((v, i) => ({
      x: padL + (i / (vals.length - 1)) * plotW,
      y: padT + plotH - (v / maxVal) * plotH,
    }));

  const smooth = (pts: { x: number; y: number }[]) =>
    pts.reduce(
      (acc, p, i, arr) =>
        i === 0
          ? `M ${p.x} ${p.y}`
          : `${acc} C ${(arr[i - 1].x + p.x) / 2} ${arr[i - 1].y}, ${(arr[i - 1].x + p.x) / 2} ${p.y}, ${p.x} ${p.y}`,
      ""
    );

  const forecastPts = toCoords(data.forecast);
  const upperPts = toCoords(data.upper);
  const lowerPts = toCoords(data.lower);
  const actualPts = data.actual
    .map((v, i) =>
      v !== null
        ? { x: padL + (i / (data.labels.length - 1)) * plotW, y: padT + plotH - (v / maxVal) * plotH }
        : null
    )
    .filter((p): p is { x: number; y: number } => p !== null);

  const bandPath = `${smooth(upperPts)} L ${lowerPts[lowerPts.length - 1].x} ${lowerPts[lowerPts.length - 1].y} ${smooth([...lowerPts].reverse()).replace(/^M/, "L")} Z`;
  const areaPath = `${smooth(forecastPts)} L ${forecastPts[forecastPts.length - 1].x} ${padT + plotH} L ${forecastPts[0].x} ${padT + plotH} Z`;

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * chartW;
    const clampedX = Math.max(padL, Math.min(padL + plotW, relX));
    const idx = Math.round(((clampedX - padL) / plotW) * (data.labels.length - 1));
    setHoverIdx(idx);
  };

  const activeHover = hoverIdx !== null && hoverIdx < data.labels.length ? hoverIdx : null;
  const hoverPt = activeHover !== null ? forecastPts[activeHover] : null;
  const hoverActualPt =
    activeHover !== null && data.actual[activeHover] !== null ? actualPts[activeHover] : null;
  const hoverUpperPt = activeHover !== null ? upperPts[activeHover] : null;

  return (
    <div className="px-7 pb-10 space-y-5">
      {/* Forecast Configuration Bar */}
      <div className="diq-card p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-[15.5px] font-bold text-[#111827]">Demand Forecast Configuration</h2>
          <p className="text-[12.5px] text-[#6B7280] mt-0.5">
            Multi-horizon demand inference trained on 7.4M historical retail records
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB]">
            <span className="px-2.5 text-[12px] font-medium text-[#6B7280]">Horizon:</span>
            {(["7 Days", "14 Days", "30 Days"] as Horizon[]).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => {
                  setHorizon(h);
                  setHoverIdx(null);
                }}
                className={`px-3 py-1 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer ${
                  horizon === h ? "bg-white text-[#111827] shadow-2xs" : "text-[#6B7280] hover:text-[#111827]"
                }`}
              >
                {h}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded-xl bg-white border border-[#E5E7EB] text-[12.5px] font-medium text-[#111827]"
          >
            <span>All Stores (4)</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 h-9 px-3.5 rounded-xl bg-white border border-[#E5E7EB] text-[12.5px] font-medium text-[#111827]"
          >
            <span>All Categories</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
          </button>
        </div>
      </div>

      {/* 4 Accuracy Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="diq-card p-5">
          <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
            MEAN ABSOLUTE PCT ERROR (MAPE)
          </div>
          <div className="text-[26px] font-extrabold text-[#111827] tabular-nums mt-2">{data.mape}</div>
          <div className="text-[12px] font-semibold text-[#059669] mt-1.5">• High Accuracy Tier</div>
        </div>

        <div className="diq-card p-5">
          <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
            ROOT MEAN SQUARED ERROR (RMSE)
          </div>
          <div className="text-[26px] font-extrabold text-[#111827] tabular-nums mt-2">{data.rmse}</div>
          <div className="text-[12px] text-[#6B7280] mt-1.5">Within 0.5 std deviation</div>
        </div>

        <div className="diq-card p-5">
          <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
            MODEL FIT (R² SCORE)
          </div>
          <div className="text-[26px] font-extrabold text-[#111827] tabular-nums mt-2">{data.r2}</div>
          <div className="text-[12px] font-semibold text-[#059669] mt-1.5">Excellent trend capture</div>
        </div>

        <div className="diq-card p-5">
          <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
            CONFIDENCE INTERVAL
          </div>
          <div className="text-[26px] font-extrabold text-[#111827] tabular-nums mt-2">95% Bands</div>
          <div className="text-[12px] font-semibold text-[#4F46E5] mt-1.5">Bayesian Uncertainty</div>
        </div>
      </div>

      {/* Main Forecast Chart Card */}
      <div className="diq-card p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
          <div>
            <h2 className="text-[15.5px] font-bold text-[#111827]">
              Actual Demand vs. {horizon.replace(" Days", "-Day")} Model Forecast
            </h2>
            <p className="text-[12.5px] text-[#6B7280] mt-0.5">
              Solid blue represents verified historical demand; dashed green indicates model inference with 95% uncertainty envelope.
            </p>
          </div>

          <div className="flex items-center gap-5 text-[12px] font-semibold text-[#111827]">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-1 rounded-full bg-[#4F46E5]" />
              Historical Actuals
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-1 rounded-full bg-[#10B981]" />
              Forecasted Demand
            </span>
          </div>
        </div>

        <div className="relative w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoverIdx(null)}
            className="w-full h-[275px] min-w-[600px] cursor-crosshair"
          >
            {[0, 5, 10, 15, 20].map((tick) => {
              const y = padT + plotH - (tick / maxVal) * plotH;
              return (
                <g key={tick}>
                  <line x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#F3F4F6" strokeWidth="1" />
                  <text x={padL - 10} y={y + 4} textAnchor="end" className="fill-[#9CA3AF] text-[11px] tabular-nums">
                    {tick}k
                  </text>
                </g>
              );
            })}

            {/* Shaded Uncertainty & Forecast Area */}
            <path d={areaPath} fill="#10B981" fillOpacity="0.08" />
            <path d={bandPath} fill="#10B981" fillOpacity="0.12" />

            {/* Smooth Vertical Hover Guide Line */}
            {hoverPt && (
              <line
                x1={hoverPt.x}
                y1={padT}
                x2={hoverPt.x}
                y2={padT + plotH}
                stroke="#D1D5DB"
                strokeWidth="1.2"
                className="transition-all duration-150 ease-out"
              />
            )}

            {/* Forecast Dashed Line */}
            <path d={smooth(forecastPts)} fill="none" stroke="#10B981" strokeWidth="2.4" strokeDasharray="4 4" />

            {/* Historical Solid Indigo Line */}
            <path d={smooth(actualPts)} fill="none" stroke="#4F46E5" strokeWidth="2.6" />

            {/* Data Points & X-Axis Labels */}
            {forecastPts.map((pt, idx) => {
              const isHovered = activeHover === idx;
              return (
                <g key={idx}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? 5 : 3.5}
                    fill="#10B981"
                    stroke={isHovered ? "#FFFFFF" : "none"}
                    strokeWidth="1.5"
                    className="transition-all duration-150"
                  />
                  {actualPts[idx] && (
                    <circle
                      cx={actualPts[idx].x}
                      cy={actualPts[idx].y}
                      r={isHovered ? 5.5 : 4}
                      fill="#4F46E5"
                      stroke="#FFFFFF"
                      strokeWidth="1.5"
                      className="transition-all duration-150"
                    />
                  )}
                  <text
                    x={pt.x}
                    y={chartH - 6}
                    textAnchor="middle"
                    className={`text-[10.5px] font-medium transition-colors ${
                      isHovered ? "fill-[#111827] font-bold" : "fill-[#9CA3AF]"
                    }`}
                  >
                    {data.labels[idx]}
                  </text>
                </g>
              );
            })}

            {hoverUpperPt && (
              <circle
                cx={hoverUpperPt.x}
                cy={hoverUpperPt.y}
                r="4.2"
                fill="#10B981"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="transition-all duration-150 ease-out"
              />
            )}

            {hoverActualPt && (
              <circle
                cx={hoverActualPt.x}
                cy={hoverActualPt.y}
                r="5.5"
                fill="#4F46E5"
                stroke="#FFFFFF"
                strokeWidth="2"
                className="transition-all duration-150 ease-out"
              />
            )}
          </svg>

          {/* Smooth Floating Dark Tooltip Card */}
          {hoverPt && activeHover !== null && (
            <div
              className="hidden md:block absolute top-1/2 -translate-y-1/4 bg-[#181C24] text-white rounded-xl px-4 py-3 shadow-lg border border-white/10 pointer-events-none transition-all duration-150 ease-out"
              style={{
                left:
                  activeHover > data.labels.length - 4
                    ? `${Math.max(4, (hoverPt.x / chartW) * 100 - 27)}%`
                    : `${(hoverPt.x / chartW) * 100 + 1.8}%`,
              }}
            >
              <div className="text-[12.5px] font-bold text-white mb-1.5">{data.labels[activeHover]}</div>
              <div className="text-[12px] font-semibold text-[#10B981] tabular-nums">
                Uncertainty Range : {(data.upper[activeHover] * 1000).toLocaleString()} units
              </div>
              {data.actual[activeHover] !== null && (
                <div className="text-[12px] font-semibold text-[#818CF8] tabular-nums mt-1">
                  Actual Historical Demand : {(data.actual[activeHover]! * 1000).toLocaleString()} units
                </div>
              )}
              <div className="text-[12px] font-semibold text-[#10B981] tabular-nums mt-1">
                Predicted Demand : {(data.forecast[activeHover] * 1000).toLocaleString()} units
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}