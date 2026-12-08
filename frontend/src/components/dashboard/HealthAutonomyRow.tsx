import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const GAUGE_ITEMS = [
  { label: "AUTO-EXECUTED", value: "2,820", pct: 82, color: "#10B981" },
  { label: "APPROVED", value: "420", pct: 54, color: "#F59E0B" },
  { label: "MODIFIED", value: "170", pct: 65, color: "#10B981" },
  { label: "REJECTED", value: "100", pct: 28, color: "#EF4444" },
];

const TURN_BARS = [
  { h: "55%", c: "bg-[#10B981]" },
  { h: "90%", c: "bg-[#10B981]" },
  { h: "70%", c: "bg-[#10B981]" },
  { h: "45%", c: "bg-[#F59E0B]" },
  { h: "40%", c: "bg-[#EF4444]" },
  { h: "78%", c: "bg-[#10B981]" },
  { h: "95%", c: "bg-[#10B981]" },
];

function MiniGauge({ percent, color }: { percent: number; color: string }) {
  const rad = Math.PI * (1 - percent / 100);
  const nx = 30 + 18 * Math.cos(rad);
  const ny = 34 - 18 * Math.sin(rad);

  return (
    <svg viewBox="0 0 60 38" className="w-[54px] h-[34px] shrink-0 overflow-visible">
      <path
        d="M 8 34 A 22 22 0 0 1 52 34"
        fill="none"
        className="stroke-[#E5E7EB] dark:stroke-[#463052]"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M 8 34 A 22 22 0 0 1 52 34"
        fill="none"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray="69.1"
        strokeDashoffset={69.1 * (1 - percent / 100)}
      />
      <line
        x1="30"
        y1="34"
        x2={nx}
        y2={ny}
        className="stroke-[#111827] dark:stroke-[#f7f2f9]"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="30" cy="34" r="2.8" className="fill-[#111827] dark:fill-[#f7f2f9]" />
    </svg>
  );
}

export default function HealthAutonomyRow() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
      {/* Inventory Health */}
      <div className="diq-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#111827] dark:text-white">Inventory health</h2>
              <p className="text-[12.5px] text-[#6B7280] dark:text-[#b8adc0] mt-0.5">
                Service level, days of cover, and inventory turns across the tracked period.
              </p>
            </div>
            <Link href="/inventory" className="text-[#9CA3AF] hover:text-[#111827] dark:text-[#b8adc0] dark:hover:text-white">
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-5">
            <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] dark:text-[#b8adc0] uppercase">INVENTORY TURNS</div>
            <div className="flex items-center gap-2.5 mt-1">
              <span className="text-[30px] font-extrabold tracking-tight text-[#111827] dark:text-white tabular-nums leading-none">91.6%</span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-500/20 text-[#059669] dark:text-emerald-300 text-[11.5px] font-semibold tabular-nums">↑ 3.2%</span>
            </div>

            <div className="w-full h-2 rounded-full bg-[#F3F4F6] dark:bg-[#34213d] flex items-center gap-1 overflow-hidden mt-4">
              <div className="h-full bg-[#10B981] rounded-full w-[66%]" />
              <div className="h-full bg-[#F59E0B] rounded-full w-[22%]" />
              <div className="h-full bg-[#0EA5E9] rounded-full w-[12%]" />
            </div>

            <div className="flex flex-wrap items-center gap-5 mt-3 text-[12px] text-[#4B5563] dark:text-[#d5cadf]">
              <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#10B981]" />Fulfilled</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#F59E0B]" />Backordered</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />Substituted</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6">
          <div className="p-4 rounded-xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a]">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-bold tracking-wider text-[#6B7280] dark:text-[#b8adc0] uppercase">SERVICE LEVEL</span>
              <span className="text-[16px] font-bold text-[#111827] dark:text-white tabular-nums">24.8</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#E5E7EB] dark:bg-[#3c2746] mt-3 overflow-hidden">
              <div className="h-full bg-[#0EA5E9] rounded-full w-[84%]" />
            </div>
            <Link href="/inventory" className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#6B7280] hover:text-[#111827] dark:text-[#b8adc0] dark:hover:text-white mt-3">
              <span>View service level details</span>
              <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a]">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-bold tracking-wider text-[#6B7280] dark:text-[#b8adc0] uppercase">INVENTORY TURNS</span>
              <span className="text-[16px] font-bold text-[#111827] dark:text-white tabular-nums">6.4x</span>
            </div>
            <div className="flex items-end gap-1.5 h-5 mt-2.5">
              {TURN_BARS.map((b, i) => (
                <span key={i} className={`w-2.5 rounded-xs ${b.c}`} style={{ height: b.h }} />
              ))}
            </div>
            <div className="text-[11.5px] text-[#6B7280] dark:text-[#b8adc0] mt-2.5">Across 4 store hubs</div>
          </div>
        </div>
      </div>

      {/* Agent Autonomy */}
      <div className="diq-card p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#111827] dark:text-white">Agent autonomy</h2>
              <p className="text-[12.5px] text-[#6B7280] dark:text-[#b8adc0] mt-0.5">
                2,940 of 3,510 replenishment decisions executed without human review
              </p>
            </div>
            <Link href="/what-if-analysis" className="text-[#9CA3AF] hover:text-[#111827] dark:text-[#b8adc0] dark:hover:text-white">
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-5">
            <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] dark:text-[#b8adc0] uppercase">AUTONOMY RATE</div>
            <div className="flex items-center gap-2.5 mt-1">
              <span className="text-[30px] font-extrabold tracking-tight text-[#111827] dark:text-white tabular-nums leading-none">83.8%</span>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] dark:bg-emerald-500/20 text-[#059669] dark:text-emerald-300 text-[11.5px] font-semibold tabular-nums">↑ 3.2%</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-5">
            {GAUGE_ITEMS.map((g) => (
              <div key={g.label} className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a]">
                <MiniGauge percent={g.pct} color={g.color} />
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#6B7280] dark:text-[#b8adc0] uppercase">{g.label}</div>
                  <div className="text-[17px] font-bold text-[#111827] dark:text-white tabular-nums mt-0.5">{g.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 mt-4 border-t border-[#F3F4F6] dark:border-[#36233e] text-[12px]">
          <span className="text-[#6B7280] dark:text-[#b8adc0]">Autonomous policy threshold: 95%</span>
          <span className="font-semibold text-[#059669] dark:text-emerald-400">Active Engine</span>
        </div>
      </div>
    </div>
  );
}