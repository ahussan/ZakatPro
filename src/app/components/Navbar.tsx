"use client";

import { UserSession } from "@/types/zakat";
import { CURRENCIES } from "@/lib/constants";
import { LogIn, LogOut, User, BookOpen, Calculator, History, Coins, Gem } from "lucide-react";

type Tab = "calculator" | "gold" | "history" | "guide";

interface NavbarProps {
  user: UserSession | null;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  currency: string;
  setCurrency: (currency: string) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  savedYearsCount: number;
}

export default function Navbar({
  user,
  activeTab,
  setActiveTab,
  currency,
  setCurrency,
  onOpenAuth,
  onLogout,
  savedYearsCount,
}: NavbarProps) {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-700/20">
              <Coins className="w-5 h-5 text-amber-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-slate-900">
                  Zakat<span className="text-emerald-600">Pro</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/60 rounded-md">
                  1447 AH / 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Authentic Zakat & Multi-Year Wealth Calculator
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/80">
            <button
              onClick={() => setActiveTab("calculator")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "calculator"
                  ? "bg-white text-emerald-700 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              Calculator
            </button>
            <button
              onClick={() => setActiveTab("gold")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "gold"
                  ? "bg-white text-emerald-700 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Gem className="w-3.5 h-3.5" />
              Gold
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all relative ${
                activeTab === "history"
                  ? "bg-white text-emerald-700 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <History className="w-3.5 h-3.5" />
              Yearly Records
              {savedYearsCount > 0 && (
                <span className="w-4 h-4 text-[10px] bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                  {savedYearsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("guide")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === "guide"
                  ? "bg-white text-emerald-700 shadow-xs font-semibold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Rules & Nisab
            </button>
          </div>

          {/* Right Controls: Currency + User Auth */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Currency Selector */}
            <div className="relative">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-emerald-500 transition-colors"
                title="Select Currency"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.symbol} {c.code}
                  </option>
                ))}
              </select>
            </div>

            {/* Auth Buttons */}
            {user ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-emerald-50 border border-emerald-200/80 rounded-lg">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-xs font-medium text-emerald-800 max-w-[120px] truncate">
                    {user.name || user.email.split("@")[0]}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-red-600 bg-slate-100 hover:bg-red-50 border border-slate-200 rounded-lg transition-colors"
                  title="Sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-xs shadow-emerald-600/30 rounded-lg transition-all"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In / Save</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Submenu Tabs */}
        <div className="flex md:hidden border-t border-slate-100 py-2 justify-around">
          <button
            onClick={() => setActiveTab("calculator")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs ${
              activeTab === "calculator" ? "text-emerald-700 font-bold bg-emerald-50" : "text-slate-600"
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            Calculator
          </button>
          <button
            onClick={() => setActiveTab("gold")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs ${
              activeTab === "gold" ? "text-emerald-700 font-bold bg-emerald-50" : "text-slate-600"
            }`}
          >
            <Gem className="w-3.5 h-3.5" />
            Gold
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs relative ${
              activeTab === "history" ? "text-emerald-700 font-bold bg-emerald-50" : "text-slate-600"
            }`}
          >
            <History className="w-3.5 h-3.5" />
            Records ({savedYearsCount})
          </button>
          <button
            onClick={() => setActiveTab("guide")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs ${
              activeTab === "guide" ? "text-emerald-700 font-bold bg-emerald-50" : "text-slate-600"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Guide
          </button>
        </div>
      </div>
    </nav>
  );
}
