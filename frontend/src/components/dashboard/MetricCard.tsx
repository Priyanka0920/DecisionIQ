import React from "react";
import { Layers, Box, Store, TrendingUp } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string;
  subtitle: string;
  delta?: string;
  icon: "layers" | "box" | "store" | "trend";
}

const ICONS = {
  layers: Layers,
  box: Box,
  store: Store,
  trend: TrendingUp,
};

export default function MetricCard({ label, value, subtitle, delta, icon }: MetricCardProps) {
  const Icon = ICONS[icon];

  return (
    <div className="diq-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
          {label}
        </span>
        <span className="w-8 h-8 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center text-[#4B5563]">
          <Icon className="w-4 h-4" />
        </span>
      </div>

      <div className="flex items-center justify-between mt-3">
        <span className="text-[24px] font-extrabold tracking-tight text-[#111827] tabular-nums">
          {value}
        </span>
        {delta && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] text-[11px] font-semibold tabular-nums">
            ↑ {delta}
          </span>
        )}
      </div>

      <div className="text-[12px] text-[#6B7280] mt-2">{subtitle}</div>
    </div>
  );
}