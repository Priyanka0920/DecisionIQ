"use client";

import React, { useState } from "react";
import { RefreshCw, CheckCircle2, AlertTriangle } from "lucide-react";

const SUMMARY_CARDS = [
  { label: "NEGATIVE DEMAND ROWS", value: "0", note: "100% Validated", noteColor: "text-[#059669]", showCheck: true },
  { label: "ZERO DEMAND POINTS", value: "1,420", note: "0.019% of total volume", noteColor: "text-[#6B7280]" },
  { label: "PRICE ANOMALIES", value: "18", note: "Outlier threshold: > 3.5 std dev", noteColor: "text-[#D97706]" },
  { label: "UNMATCHED METADATA", value: "42", note: "99.85% catalog linkage", noteColor: "text-[#D97706]" },
];

const VALIDATION_RULES = [
  {
    code: "R1",
    title: "Non-Negative Demand Validation",
    logic: "Rule Logic: demand >= 0",
    scanned: "7,432,685",
    violations: "0",
    status: "PASSED" as const,
  },
  {
    code: "R2",
    title: "Zero Demand Stockout Auditing",
    logic: "Rule Logic: demand == 0 with active inventory",
    scanned: "7,432,685",
    violations: "1420",
    status: "AUDITED" as const,
  },
  {
    code: "R3",
    title: "Price & Discount Anomaly Detector",
    logic: "Rule Logic: |price - sku_mean_price| > 3.5 * std_dev",
    scanned: "1,518,961",
    violations: "18",
    status: "AUDITED" as const,
  },
  {
    code: "R4",
    title: "Product Dimension & Store Metadata Linkage",
    logic: "Rule Logic: product_id in dim_products AND store_id in dim_stores",
    scanned: "7,432,685",
    violations: "42",
    status: "AUDITED" as const,
  },
];

export default function DataQualityView() {
  const [auditing, setAuditing] = useState(false);

  return (
    <div className="px-7 pb-10 space-y-5">
      {/* Header Assurance Banner */}
      <div className="diq-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-[16px] font-bold text-[#111827]">
              Data Quality Health & Pipeline Assurance
            </h2>
            <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-bold tracking-wider uppercase tabular-nums">
              SCORE: 98.6%
            </span>
          </div>
          <p className="text-[12.5px] text-[#6B7280] mt-1">
            Automated telemetry over 7,432,685 demand rows, 28,182 products, and 1,518,961 matched discount events.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setAuditing(true);
            setTimeout(() => setAuditing(false), 800);
          }}
          className="inline-flex items-center gap-2 h-9 px-4 rounded-xl bg-[#141518] hover:bg-[#26282E] text-white text-[12.5px] font-semibold cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${auditing ? "animate-spin" : ""}`} />
          <span>{auditing ? "Running Audit..." : "Trigger Full Quality Audit"}</span>
        </button>
      </div>

      {/* 4 Quality KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {SUMMARY_CARDS.map((card) => (
          <div key={card.label} className="diq-card p-5">
            <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
              {card.label}
            </div>
            <div className="text-[28px] font-extrabold text-[#111827] tabular-nums mt-2">
              {card.value}
            </div>
            <div className={`inline-flex items-center gap-1.5 text-[12px] font-medium mt-1.5 ${card.noteColor}`}>
              {card.showCheck && <CheckCircle2 className="w-3.5 h-3.5" />}
              <span>{card.note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pipeline Validation Rules & Telemetry */}
      <div className="diq-card p-6">
        <div className="pb-4 border-b border-[#F3F4F6]">
          <h2 className="text-[16px] font-bold text-[#111827]">
            Pipeline Validation Rules & Telemetry
          </h2>
          <p className="text-[12.5px] text-[#6B7280] mt-0.5">
            Enforced during ingestion and model feature preparation
          </p>
        </div>

        <div className="divide-y divide-[#F3F4F6]">
          {VALIDATION_RULES.map((rule) => (
            <div key={rule.code} className="py-5 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded-md bg-[#F3F4F6] text-[11px] font-mono font-bold text-[#374151]">
                    {rule.code}
                  </span>
                  <span className="text-[14px] font-bold text-[#111827]">{rule.title}</span>
                </div>
                <div className="font-mono text-[12px] text-[#6B7280]">{rule.logic}</div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-[10px] font-bold tracking-wider text-[#9CA3AF] uppercase">SCANNED</div>
                  <div className="text-[13px] font-bold text-[#111827] tabular-nums">{rule.scanned}</div>
                </div>

                <div className="text-right w-16">
                  <div className="text-[10px] font-bold tracking-wider text-[#9CA3AF] uppercase">VIOLATIONS</div>
                  <div className="text-[13px] font-bold text-[#111827] tabular-nums">{rule.violations}</div>
                </div>

                {rule.status === "PASSED" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[11px] font-bold tracking-wider uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    PASSED
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFBEB] border border-[#FDE68A] text-[#D97706] text-[11px] font-bold tracking-wider uppercase">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    AUDITED
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}