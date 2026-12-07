"use client";

import React, { useState } from "react";
import { Search, ChevronDown, Download, ChevronLeft, ChevronRight } from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

const EXPLORER_ROWS = [
  { sku: "BEV-1042", name: "Oat Milk 1L Barista Edition", category: "Beverages", hub: "Store 1", demand: "1,420 units", price: "$3.80", discount: "Yes (15%)" },
  { sku: "FR-8821", name: "Wild Berry Organic Mix 500g", category: "Frozen", hub: "Store 2", demand: "980 units", price: "$4.95", discount: "Yes (20%)" },
  { sku: "PC-2219", name: "Daily Mineral Sparkling 750ml", category: "Beverages", hub: "Store 3", demand: "2,150 units", price: "$2.40", discount: "No" },
  { sku: "BK-4407", name: "Artisan Sourdough Loaf 700g", category: "Bakery", hub: "Store 1", demand: "3,100 units", price: "$5.50", discount: "Yes (10%)" },
  { sku: "PD-3092", name: "Baby Spinach Pre-Washed 250g", category: "Produce", hub: "Store 4", demand: "1,850 units", price: "$2.99", discount: "No" },
  { sku: "PE-5512", name: "Royal Basmati Rice 5kg Bag", category: "Dry Goods", hub: "Store 1", demand: "870 units", price: "$14.20", discount: "Yes (25%)" },
  { sku: "DRY-3310", name: "Whole Wheat Flour Stone Ground 2kg", category: "Dry Goods", hub: "Store 2", demand: "640 units", price: "$4.50", discount: "No" },
  { sku: "HH-9014", name: "Eco Dishwashing Liquid 1L", category: "Household", hub: "Store 3", demand: "1,120 units", price: "$6.20", discount: "Yes (12%)" },
];

export default function DataExplorerPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [page, setPage] = useState(1);

  const filtered = EXPLORER_ROWS.filter((r) => {
    const matchesQuery =
      r.sku.toLowerCase().includes(query.toLowerCase()) ||
      r.name.toLowerCase().includes(query.toLowerCase());
    const matchesCat = category === "All Categories" || r.category === category;
    return matchesQuery && matchesCat;
  });

  const exportCsv = () => {
    const csv =
      "SKU,Product Name,Category,Store Hub,Demand (Aug '24),Unit Price,Discount Link\n" +
      filtered
        .map((r) => `${r.sku},"${r.name}",${r.category},${r.hub},"${r.demand}",${r.price},"${r.discount}"`)
        .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "demand_features_p1.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Data & Metadata"
          pageTitle="Data Explorer"
          datasetLabel="Phase 1 Records"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 90 days"
        />

        <div className="px-7 pb-10 space-y-5">
          {/* Search & Category Filter Card */}
          <div className="diq-card p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[260px] max-w-md">
              <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search across 28,182 SKUs, names, or product codes..."
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#D1D5DB]"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="appearance-none h-10 pl-3.5 pr-9 rounded-xl bg-white border border-[#E5E7EB] text-[13px] font-medium text-[#111827] cursor-pointer focus:outline-none"
                >
                  <option>All Categories</option>
                  <option>Beverages</option>
                  <option>Frozen</option>
                  <option>Bakery</option>
                  <option>Produce</option>
                  <option>Dry Goods</option>
                  <option>Household</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>

              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#141518] hover:bg-[#26282E] text-white text-[13px] font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Table Card */}
          <div className="diq-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#F3F4F6] text-[12.5px]">
              <span className="text-[#4B5563]">
                Displaying {filtered.length} of 28,182 active products (August 2024 demand slice)
              </span>
              <span className="font-mono text-[12px] text-[#6B7280]">
                Table: analytics.demand_features_p1
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
                    <th className="py-3.5 pr-4">SKU</th>
                    <th className="py-3.5 px-4">PRODUCT NAME</th>
                    <th className="py-3.5 px-4">CATEGORY</th>
                    <th className="py-3.5 px-4">STORE HUB</th>
                    <th className="py-3.5 px-4">DEMAND (AUG &apos;24)</th>
                    <th className="py-3.5 px-4">UNIT PRICE</th>
                    <th className="py-3.5 pl-4">DISCOUNT LINK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6] text-[13px]">
                  {filtered.map((row) => (
                    <tr key={row.sku} className="hover:bg-[#FAFAFB]">
                      <td className="py-4 pr-4 font-mono text-[12px] text-[#4B5563]">{row.sku}</td>
                      <td className="py-4 px-4 font-bold text-[#111827]">{row.name}</td>
                      <td className="py-4 px-4 text-[#4B5563]">{row.category}</td>
                      <td className="py-4 px-4 text-[#4B5563]">{row.hub}</td>
                      <td className="py-4 px-4 font-semibold text-[#111827] tabular-nums">{row.demand}</td>
                      <td className="py-4 px-4 text-[#374151] tabular-nums">{row.price}</td>
                      <td className="py-4 pl-4">
                        {row.discount !== "No" ? (
                          <span className="inline-flex px-2.5 py-0.5 rounded-md bg-[#EEF2FF] text-[#4F46E5] text-[11.5px] font-semibold tabular-nums">
                            {row.discount}
                          </span>
                        ) : (
                          <span className="inline-flex px-2.5 py-0.5 rounded-md bg-[#F3F4F6] text-[#6B7280] text-[11.5px] font-medium">
                            No
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 mt-2 border-t border-[#F3F4F6] text-[12.5px] text-[#6B7280]">
              <span>Showing 1 - {filtered.length} of 28,182 records</span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="w-8 h-8 rounded-lg border border-[#E5E7EB] flex items-center justify-center hover:bg-[#F9FAFB] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setPage(n)}
                    className={`w-8 h-8 rounded-lg text-[12px] font-semibold tabular-nums cursor-pointer ${
                      page === n
                        ? "bg-[#141518] text-white"
                        : "border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <span className="px-1 text-[#9CA3AF]">...</span>
                <button
                  type="button"
                  onClick={() => setPage(3522)}
                  className={`h-8 px-2.5 rounded-lg text-[12px] font-semibold tabular-nums cursor-pointer ${
                    page === 3522
                      ? "bg-[#141518] text-white"
                      : "border border-[#E5E7EB] bg-white text-[#374151] hover:bg-[#F9FAFB]"
                  }`}
                >
                  3,522
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => p + 1)}
                  className="w-8 h-8 rounded-lg border border-[#E5E7EB] flex items-center justify-center hover:bg-[#F9FAFB] cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}