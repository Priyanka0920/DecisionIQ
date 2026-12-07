"use client";

import React, { useState } from "react";
import { Download } from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

const PURCHASE_ORDERS = [
  { po: "PO-2026-8912", supplier: "Sunrise Dairy & Plant Milks", items: "4 SKUs", total: "$8,420", hub: "Store 1 (North)", status: "Sent to Supplier" },
  { po: "PO-2026-8910", supplier: "Global Grain Mills Ltd", items: "2 SKUs", total: "$12,900", hub: "Store 2 (South)", status: "Confirmed" },
  { po: "PO-2026-8909", supplier: "Evergreen Produce Co.", items: "6 SKUs", total: "$4,150", hub: "Store 4 (West)", status: "In Transit" },
  { po: "PO-2026-8905", supplier: "Nordic Frozen Logistics", items: "5 SKUs", total: "$16,300", hub: "Store 3 (East)", status: "Delivered" },
];

const STATUS_STYLE: Record<string, string> = {
  "Sent to Supplier": "bg-[#EEF2FF] text-[#4F46E5]",
  Confirmed: "bg-[#ECFDF5] text-[#059669]",
  "In Transit": "bg-[#FFFBEB] text-[#D97706]",
  Delivered: "bg-[#F3F4F6] text-[#374151]",
};

export default function PurchaseOrdersPage() {
  const [selectedPo, setSelectedPo] = useState<string | null>(null);

  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Act"
          pageTitle="Purchase Orders"
          datasetLabel="Updated Today"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 30 days"
        />

        <div className="px-7 pb-10 space-y-5">
          <div className="diq-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-[16px] font-bold text-[#111827]">Active Purchase Orders</h2>
                <p className="text-[12.5px] text-[#6B7280] mt-0.5">
                  Automated and approved retail replenishment orders
                </p>
              </div>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg bg-[#141518] hover:bg-[#26282E] text-white text-[12.5px] font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export POs</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E7EB] text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase">
                    <th className="py-3 pr-4">PO NUMBER</th>
                    <th className="py-3 px-4">SUPPLIER</th>
                    <th className="py-3 px-4">ITEMS</th>
                    <th className="py-3 px-4">TOTAL VALUE</th>
                    <th className="py-3 px-4">STORE HUB</th>
                    <th className="py-3 px-4">STATUS</th>
                    <th className="py-3 pl-4 text-right">DETAILS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F4F6] text-[13px]">
                  {PURCHASE_ORDERS.map((row) => (
                    <tr key={row.po} className="hover:bg-[#FAFAFB]">
                      <td className="py-4 pr-4 font-mono text-[12.5px] font-medium text-[#374151]">{row.po}</td>
                      <td className="py-4 px-4 font-semibold text-[#111827]">{row.supplier}</td>
                      <td className="py-4 px-4 text-[#4B5563] tabular-nums">{row.items}</td>
                      <td className="py-4 px-4 font-bold text-[#111827] tabular-nums">{row.total}</td>
                      <td className="py-4 px-4 text-[#4B5563]">{row.hub}</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_STYLE[row.status]}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedPo(selectedPo === row.po ? null : row.po)}
                          className="text-[12.5px] font-semibold text-[#4F46E5] hover:underline cursor-pointer"
                        >
                          {selectedPo === row.po ? "Hide PO" : "View PO →"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}