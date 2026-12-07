"use client";

import React from "react";
import { RefreshCw, Download, Filter, ChevronDown, X } from "lucide-react";

interface DashboardHeaderProps {
  section?: string;
  pageTitle?: string;
  datasetLabel?: string;
  storeLabel?: string;
  dateRangeLabel?: string;
  onExport?: () => void;
}

export default function DashboardHeader({
  section = "Monitor",
  pageTitle = "Stock Health",
  datasetLabel = "Phase 1 Offline Dataset",
  storeLabel = "All Stores (4)",
  dateRangeLabel = "Aug 2022 - Sep 2024",
  onExport,
}: DashboardHeaderProps) {
  return (
    <header className="px-7 pt-5 pb-4">
      {/* Top Breadcrumb + Dataset Badge + Export */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 text-[12.5px]">
          <span className="text-[#77717b] font-medium">{section}</span>
          <span className="text-[#c6bdc8]">&gt;</span>
          <span className="text-[#321b35] font-bold">{pageTitle}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-2 h-8 px-3 rounded-lg bg-white border border-[#eee8ef] text-[12px]">
            <span className="w-2 h-2 rounded-full bg-[#f9bd20]" />
            <span className="font-bold tracking-wider text-[#b98200] uppercase text-[10.5px]">
              DATASET
            </span>
            <span className="text-[#eee8ef]">|</span>
            <span className="font-semibold text-[#321b35]">{datasetLabel}</span>
            <RefreshCw className="w-3 h-3 text-[#77717b] ml-0.5" />
          </div>

          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#321b35] hover:bg-[#f9bd20] text-white hover:text-[#321b35] text-[12.5px] font-bold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Page Title + Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[24px] font-extrabold tracking-tight text-[#321b35]">
          {pageTitle}
        </h1>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white border border-[#eee8ef] hover:bg-[#fff9e9] text-[12.5px] font-medium text-[#321b35] cursor-pointer"
          >
            <Filter className="w-3.5 h-3.5 text-[#b98200]" />
            <span>Filter</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 h-8 px-3 rounded-lg bg-white border border-[#eee8ef] hover:bg-[#fff9e9] text-[12.5px] font-medium text-[#321b35] cursor-pointer"
          >
            <span>{storeLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#77717b]" />
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 h-8 px-3 rounded-lg bg-white border border-[#eee8ef] hover:bg-[#fff9e9] text-[12.5px] font-medium text-[#321b35] cursor-pointer"
          >
            <span>{dateRangeLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#77717b]" />
          </button>

          <button
            type="button"
            aria-label="Reset filters"
            className="w-8 h-8 rounded-lg bg-white border border-[#eee8ef] hover:bg-[#fff9e9] text-[#77717b] hover:text-[#321b35] flex items-center justify-center cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}