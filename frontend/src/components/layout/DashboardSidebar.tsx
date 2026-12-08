"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Box,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  LayoutGrid,
  Database,
  TrendingUp,
  ShieldAlert,
  Boxes,
  RefreshCw,
  ShoppingCart,
  Table2,
  CheckCircle2,
  Sparkles,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  User,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: "MONITOR",
    items: [
      { label: "Overview Dashboard", href: "/dashboard", icon: LayoutGrid },
      { label: "Data Management", href: "/data-management", icon: Database },
      { label: "Demand Forecasting", href: "/forecasting", icon: TrendingUp },
      { label: "Risk Detection", href: "/risk-analysis", icon: ShieldAlert },
    ],
  },
  {
    title: "ACT",
    items: [
      { label: "Inventory Optimization", href: "/inventory", icon: Boxes },
      { label: "Reorder Queue", href: "/reorder-queue", icon: RefreshCw },
      { label: "Purchase Orders", href: "/purchase-orders", icon: ShoppingCart, badge: "10" },
    ],
  },
  {
    title: "DATA & METADATA",
    items: [
      { label: "Data Explorer", href: "/explorer", icon: Table2 },
      { label: "Data Quality", href: "/data-quality", icon: CheckCircle2 },
    ],
  },
  {
    title: "INTELLIGENCE",
    items: [
      { label: "AI Decision Assistant", href: "/ai-assistant", icon: Sparkles },
      { label: "Settings", href: "/settings", icon: Settings },
    ],
  },
];

const THEME_STORAGE_KEY = "diq_dashboard_theme";

function getSavedTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyDashboardTheme(mode: "light" | "dark") {
  if (typeof document === "undefined") return;
  const isDark = mode === "dark";
  document.documentElement.classList.toggle("diq-dark-mode", isDark);
  document.querySelectorAll(".diq-shell").forEach((el) => {
    el.classList.toggle("diq-dark", isDark);
  });
}

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => getSavedTheme());
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    MONITOR: true,
    ACT: true,
    "DATA & METADATA": true,
    INTELLIGENCE: true,
  });

  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const synced = getSavedTheme();
    setTheme(synced);
    applyDashboardTheme(synced);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleToggleTheme = () => {
    const next: "light" | "dark" = theme === "light" ? "dark" : "light";
    setTheme(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage error
      }
    }
    applyDashboardTheme(next);
  };

  const handleLogout = () => {
    setMenuOpen(false);
    if (typeof window !== "undefined") {
      localStorage.removeItem("diq_token");
      localStorage.removeItem("diq_user");
    }
    router.push("/login");
  };

  return (
    <aside
      className={`sticky top-0 h-screen shrink-0 ${
        collapsed ? "w-[78px]" : "w-[260px]"
      } overflow-y-auto bg-[#fffdf9] border-r border-[#eee8ef] flex flex-col justify-between transition-[width] duration-200 select-none z-30`}
    >
      {/* Top Brand + Primary Actions + Navigation */}
      <div className="p-4">
        {/* Brand Row matching Landing Page */}
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#fff4d6] border border-[#f3d77f] text-[#321b35] flex items-center justify-center shrink-0">
              <Box className="w-5 h-5 stroke-[2.2] text-[#b98200]" />
            </div>
            {!collapsed && (
              <div className="truncate">
                <div className="text-[15.5px] font-extrabold tracking-tight text-[#321b35] leading-tight">
                  Decision<span className="text-[#b98200]">IQ</span>
                </div>
                <div className="text-[10px] font-semibold tracking-wider text-[#77717b] uppercase mt-0.5">
                  RETAIL INTELLIGENCE
                </div>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="w-7 h-7 rounded-lg border border-[#eee8ef] bg-white text-[#77717b] hover:text-[#321b35] hover:bg-[#fff9e9] flex items-center justify-center transition-colors cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-3.5 h-3.5" />
            ) : (
              <PanelLeftClose className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* + New Order CTA in Landing Page Golden Yellow (#f9bd20) */}
        <div className="flex items-center gap-2 mb-5">
          <Link
            href="/purchase-orders"
            className="flex-1 h-9 rounded-lg bg-[#f9bd20] hover:bg-[#e5aa12] text-[#321b35] text-[13px] font-extrabold flex items-center justify-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.6] text-[#321b35]" />
            {!collapsed && <span>New Order</span>}
          </Link>
          {!collapsed && (
            <Link
              href="/explorer"
              title="Quick Search"
              className="w-9 h-9 rounded-lg border border-[#eee8ef] bg-white hover:bg-[#fff9e9] text-[#77717b] hover:text-[#321b35] flex items-center justify-center transition-colors"
            >
              <Search className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Navigation Sections */}
        <nav className="space-y-4">
          {NAV_SECTIONS.map((section) => {
            const isOpen = openSections[section.title];
            return (
              <div key={section.title}>
                {!collapsed && (
                  <button
                    type="button"
                    onClick={() => toggleSection(section.title)}
                    className="w-full flex items-center justify-between px-2 mb-1.5 text-[10.5px] font-bold tracking-wider text-[#77717b] uppercase hover:text-[#321b35] cursor-pointer"
                  >
                    <span>{section.title}</span>
                    {isOpen ? (
                      <ChevronDown className="w-3 h-3 text-[#9b939f]" />
                    ) : (
                      <ChevronRight className="w-3 h-3 text-[#9b939f]" />
                    )}
                  </button>
                )}

                {(isOpen || collapsed) && (
                  <ul className="space-y-1">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;
                      return (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            title={collapsed ? item.label : undefined}
                            className={`flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium transition-colors ${
                              active
                                ? "bg-[#321b35] text-white shadow-xs"
                                : "text-[#4e3d52] hover:bg-[#fff9e9] hover:text-[#321b35]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5 truncate">
                              <Icon
                                className={`w-4 h-4 shrink-0 ${
                                  active ? "text-[#f9bd20]" : "text-[#77717b]"
                                }`}
                              />
                              {!collapsed && <span className="truncate">{item.label}</span>}
                            </span>

                            {!collapsed && item.badge && (
                              <span
                                className={`text-[11px] font-bold px-2 py-0.5 rounded-full tabular-nums ${
                                  active
                                    ? "bg-[#f9bd20] text-[#321b35]"
                                    : "bg-[#fff4d6] text-[#b98200]"
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Workspace Popover Menu */}
      <div ref={menuRef} className="relative p-4 border-t border-[#eee8ef]">
        {menuOpen && (
          <div
            className={`${
              collapsed ? "left-3 w-52" : "left-4 right-4"
            } absolute bottom-[72px] rounded-xl bg-white border border-[#eee8ef] shadow-lg py-1.5 z-40`}
          >
            <div className="px-3.5 py-2 border-b border-[#eee8ef]">
              <div className="text-[12.5px] font-bold text-[#321b35]">Retail Ops</div>
              <div className="text-[11px] text-[#77717b] truncate">admin@decisioniq.ai</div>
            </div>

            <div className="py-1">
              <Link
                href="/settings"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-2 text-[12.5px] font-medium text-[#4e3d52] hover:bg-[#fff9e9] hover:text-[#321b35]"
              >
                <User className="w-3.5 h-3.5 text-[#77717b]" />
                <span>Workspace Profile</span>
              </Link>

              <button
                type="button"
                onClick={handleToggleTheme}
                className="w-full flex items-center justify-between px-3.5 py-2 text-[12.5px] font-medium text-[#4e3d52] hover:bg-[#fff9e9] hover:text-[#321b35] transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  {theme === "light" ? (
                    <Moon className="w-3.5 h-3.5 text-[#b98200]" />
                  ) : (
                    <Sun className="w-3.5 h-3.5 text-[#f9bd20]" />
                  )}
                  <span>{theme === "light" ? "Dark Theme" : "Light Theme"}</span>
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#fff4d6] text-[#b98200] text-[10px] font-extrabold uppercase">
                  {theme}
                </span>
              </button>
            </div>

            <div className="pt-1 border-t border-[#eee8ef]">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[12.5px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Log out</span>
              </button>
            </div>
          </div>
        )}

        {!collapsed ? (
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="w-full flex items-center justify-between p-2.5 rounded-xl border border-[#f3d77f] bg-[#fff9e9] hover:bg-[#fff4d6] transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#f9bd20] text-[#321b35] text-[11px] font-extrabold flex items-center justify-center shrink-0">
                DIQ
              </div>
              <div className="truncate">
                <div className="text-[10px] text-[#77717b] leading-none">Workspace</div>
                <div className="text-[12.5px] font-bold text-[#321b35] mt-1 truncate">
                  Retail Ops
                </div>
              </div>
            </div>
            <ChevronsUpDown className="w-4 h-4 text-[#77717b] shrink-0" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            title="Workspace & Log out"
            className="w-10 h-10 mx-auto rounded-xl bg-[#f9bd20] text-[#321b35] text-[11px] font-extrabold flex items-center justify-center cursor-pointer"
          >
            DIQ
          </button>
        )}
      </div>
    </aside>
  );
}