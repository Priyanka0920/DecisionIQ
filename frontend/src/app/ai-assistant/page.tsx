"use client";

import React, { useState, useRef } from "react";
import { Sparkles, Send } from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
  showMetrics?: boolean;
}

const SUGGESTED_QUERIES = [
  "Which products have the highest stockout risk over the next 14 days?",
  "What is the demand correlation between matched discounts and store sales?",
  "How did Store 1 perform during the 2023 seasonal surge?",
  "Explain why Daily Mineral restock is currently blocked.",
];

const CANNED_RESPONSES: Record<string, string> = {
  "Which products have the highest stockout risk over the next 14 days?":
    "Based on current velocity and warehouse cover across 4 hubs, the top 3 stockout risks are:\n• PE-5512 (Basmati Rice 5kg) at Store 1 — 2 days of cover remaining (60 units/day run rate).\n• BEV-1042 (Oat Milk 1L) at Store 1 — 4 days of cover remaining; auto-reorder queued.\n• FR-8821 (Wild Berry Mix) at Store 2 — 5 days of cover remaining (+22% velocity shift).",
  "What is the demand correlation between matched discounts and store sales?":
    "Across 1,518,961 matched discount events in Phase 1, promotional markdowns of 15%–25% drive an average +28.4% unit lift in Beverages and Dry Goods within 72 hours of activation.",
  "How did Store 1 perform during the 2023 seasonal surge?":
    "Store 1 (WH-North) recorded 2.14M total units sold during the Q4 2023 seasonal surge (+18.6% above baseline), maintaining a 94.2% service level with 6.8x inventory turns.",
  "Explain why Daily Mineral restock is currently blocked.":
    "PC-2219 (Daily Mineral Sparkling 750ml) is flagged as Blocked due to a temporary supplier fulfillment freeze on Batch #409. Alternative stock transfer of 240 units is available from Store 3.",
};

export default function AiAssistantPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I am your DecisionIQ Intelligence Assistant. I am directly connected to your 7.4M retail demand records and discount catalog. Ask me any analytical question about inventory velocity, discount elasticity, or stockout risk.",
      timestamp: "Just now",
      showMetrics: true,
    },
  ]);
  const [input, setInput] = useState("");
  const msgSeq = useRef(1);

  const handleSend = (promptText?: string) => {
    const query = (promptText ?? input).trim();
    if (!query) return;

    const seq = msgSeq.current++;
    const userMsg: ChatMessage = {
      id: `user-${seq}`,
      role: "user",
      content: query,
      timestamp: "Just now",
    };

    const replyText =
      CANNED_RESPONSES[query] ??
      `Analyzed 7,432,685 demand rows for "${query}": Overall service level sits at 91.6% across 4 store hubs, with 37 SKUs currently flagged for proactive replenishment review.`;

    const botMsg: ChatMessage = {
      id: `bot-${seq}`,
      role: "assistant",
      content: replyText,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!promptText) setInput("");
  };

  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />

      <div className="min-w-0 flex-1 flex flex-col justify-between">
        <div>
          <DashboardHeader
            section="Intelligence"
            pageTitle="AI Decision Assistant"
            datasetLabel="Interactive LLM"
            storeLabel="All Stores (4)"
            dateRangeLabel="Last 30 days"
          />

          {/* Main Chat Container */}
          <div className="px-7 pb-6">
            <div className="diq-card p-6 min-h-[420px] flex flex-col gap-4">
              {messages.map((msg) =>
                msg.role === "assistant" ? (
                  <div
                    key={msg.id}
                    className="max-w-3xl rounded-2xl bg-[#FAFAFB] dark:bg-[#2a1b31] border border-[#F3F4F6] dark:border-[#402b4a] p-5"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-md bg-[#C25E28] text-white flex items-center justify-center">
                          <Sparkles className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[13px] font-bold text-[#111827] dark:text-white">
                          DecisionIQ AI
                        </span>
                      </div>
                      <span className="text-[11px] text-[#9CA3AF] dark:text-[#b8adc0]">{msg.timestamp}</span>
                    </div>

                    <p className="text-[13.5px] text-[#374151] dark:text-[#e6def0] leading-relaxed whitespace-pre-line">
                      {msg.content}
                    </p>

                    {msg.showMetrics && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                        <div className="p-3.5 rounded-xl bg-white dark:bg-[#1e1324] border border-[#E5E7EB] dark:border-[#3d2846]">
                          <div className="text-[11px] text-[#6B7280] dark:text-[#b8adc0]">Analyzed Records</div>
                          <div className="text-[15px] font-extrabold text-[#111827] dark:text-white tabular-nums mt-0.5">
                            7,432,685
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white dark:bg-[#1e1324] border border-[#E5E7EB] dark:border-[#3d2846]">
                          <div className="text-[11px] text-[#6B7280] dark:text-[#b8adc0]">Active SKUs</div>
                          <div className="text-[15px] font-extrabold text-[#111827] dark:text-white tabular-nums mt-0.5">
                            28,182
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-white dark:bg-[#1e1324] border border-[#E5E7EB] dark:border-[#3d2846]">
                          <div className="text-[11px] text-[#6B7280] dark:text-[#b8adc0]">Store Locations</div>
                          <div className="text-[15px] font-extrabold text-[#111827] dark:text-white mt-0.5">
                            4 Hubs
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    key={msg.id}
                    className="self-end max-w-xl rounded-2xl bg-[#141518] text-white px-4 py-3 text-[13.5px]"
                  >
                    {msg.content}
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom Suggested Queries + Input Bar */}
        <div className="px-7 pb-8 space-y-3">
          <div>
            <div className="text-[10.5px] font-bold tracking-wider text-[#6B7280] dark:text-[#b8adc0] uppercase mb-2">
              SUGGESTED RETAIL QUERIES
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUERIES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#221627] hover:bg-[#F9FAFB] dark:hover:bg-[#2d1e36] border border-[#E5E7EB] dark:border-[#392542] text-[12.5px] font-medium text-[#374151] dark:text-[#f6f0f8] transition-colors cursor-pointer text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-3 p-2 pl-4 rounded-2xl bg-white dark:bg-[#221627] border border-[#E5E7EB] dark:border-[#392542] shadow-2xs"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question about inventory, demand, discounts, or risk..."
              className="flex-1 text-[13.5px] text-[#111827] dark:text-white placeholder:text-[#9CA3AF] dark:placeholder:text-[#9f93ab] bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send query"
              className="w-9 h-9 rounded-xl bg-[#9CA3AF] hover:bg-[#141518] dark:bg-[#f9bd20] dark:hover:bg-[#e5aa12] text-white dark:text-[#241328] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}