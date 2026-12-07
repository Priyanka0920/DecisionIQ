"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Mail,
  Lock,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import DashboardSidebar from "@/components/layout/DashboardSidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

export default function SettingsPage() {
  const router = useRouter();

  // Account & Profile State
  const [fullName, setFullName] = useState("Priyanka");
  const [email, setEmail] = useState("admin@decisioniq.ai");
  const [emailSaved, setEmailSaved] = useState(false);

  // Password State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmailSaved(true);
    setTimeout(() => setEmailSaved(false), 3000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      setPasswordFeedback({
        type: "error",
        text: "Please enter both your current password and a new password.",
      });
      return;
    }
    if (newPassword.length < 8) {
      setPasswordFeedback({
        type: "error",
        text: "New password must be at least 8 characters long.",
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordFeedback({
        type: "error",
        text: "New password and confirmation do not match.",
      });
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordFeedback({
      type: "success",
      text: "Password updated successfully.",
    });
    setTimeout(() => setPasswordFeedback(null), 3500);
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("diq_token");
      localStorage.removeItem("diq_user");
    }
    router.push("/login");
  };

  return (
    <div className="diq-shell flex min-h-screen">
      <DashboardSidebar />
      <main className="min-w-0 flex-1">
        <DashboardHeader
          section="Intelligence"
          pageTitle="Settings"
          datasetLabel="Account"
          storeLabel="All Stores (4)"
          dateRangeLabel="Last 30 days"
        />

        <div className="px-7 pb-10 space-y-5 max-w-4xl">
          {/* 1. Account & Workspace Profile (Change Email) */}
          <form onSubmit={handleSaveProfile} className="diq-card p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-bold text-[#111827]">
                  Account &amp; Workspace Profile
                </h2>
                <p className="text-[12.5px] text-[#6B7280] mt-0.5">
                  Manage your display name and primary workspace email address
                </p>
              </div>

              {emailSaved && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-[12px] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Profile Updated
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  FULL NAME
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] font-medium text-[#111827] focus:outline-none focus:border-[#D1D5DB]"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  EMAIL ADDRESS
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-10 pl-10 pr-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] font-medium text-[#111827] focus:outline-none focus:border-[#D1D5DB]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="h-9 px-4 rounded-xl bg-[#141518] hover:bg-[#26282E] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
              >
                Update Email &amp; Profile
              </button>
            </div>
          </form>

          {/* 2. Security & Password */}
          <form onSubmit={handleChangePassword} className="diq-card p-6 space-y-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[16px] font-bold text-[#111827]">
                  Security &amp; Password
                </h2>
                <ShieldCheck className="w-4 h-4 text-[#059669]" />
              </div>
              <p className="text-[12.5px] text-[#6B7280] mt-0.5">
                Update your account password to keep Retail Ops workspace access secure
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  CURRENT PASSWORD
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] text-[#111827] focus:outline-none focus:border-[#D1D5DB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  NEW PASSWORD
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] text-[#111827] focus:outline-none focus:border-[#D1D5DB]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10.5px] font-bold tracking-wider text-[#6B7280] uppercase mb-2">
                  CONFIRM NEW PASSWORD
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-[#9CA3AF] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full h-10 pl-9 pr-3.5 rounded-xl bg-[#FAFAFB] border border-[#E5E7EB] text-[13px] text-[#111827] focus:outline-none focus:border-[#D1D5DB]"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div>
                {passwordFeedback && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold ${
                      passwordFeedback.type === "success"
                        ? "text-[#059669]"
                        : "text-[#DC2626]"
                    }`}
                  >
                    {passwordFeedback.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <AlertCircle className="w-4 h-4" />
                    )}
                    <span>{passwordFeedback.text}</span>
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="h-9 px-4 rounded-xl bg-[#141518] hover:bg-[#26282E] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
              >
                Change Password
              </button>
            </div>
          </form>

          {/* 3. Session & Log Out */}
          <div className="diq-card p-6 flex flex-wrap items-center justify-between gap-4 border border-[#FECACA]/70">
            <div>
              <h2 className="text-[15.5px] font-bold text-[#111827]">Session Management</h2>
              <p className="text-[12.5px] text-[#6B7280] mt-0.5">
                Sign out of your DecisionIQ Retail Ops session on this device
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] text-[13px] font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Log out</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}