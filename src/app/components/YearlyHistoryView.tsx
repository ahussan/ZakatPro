"use client";

import { SavedCalculation, UserSession } from "@/types/zakat";
import {
  History,
  Trash2,
  ArrowRight,
  FileCheck2,
  LogIn,
} from "lucide-react";

interface YearlyHistoryViewProps {
  savedCalculations: SavedCalculation[];
  user: UserSession | null;
  onOpenAuth: () => void;
  onLoadCalculation: (calc: SavedCalculation) => void;
  onDeleteCalculation: (id: string, year: number) => void;
  onGoToCalculator: () => void;
}

export default function YearlyHistoryView({
  savedCalculations,
  user,
  onOpenAuth,
  onLoadCalculation,
  onDeleteCalculation,
  onGoToCalculator,
}: YearlyHistoryViewProps) {
  if (!user) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-8 sm:p-12 text-center max-w-2xl mx-auto my-8 space-y-4">
        <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 border border-emerald-200/60">
          <History className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">
          Track Your Multi-Year Zakat Records
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          Create a free account or sign in to save your yearly Zakat calculations, compare year-over-year wealth growth, and maintain permanent religious records.
        </p>
        <button
          onClick={onOpenAuth}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
        >
          <LogIn className="w-4 h-4" />
          Sign In / Create Account
        </button>
      </div>
    );
  }

  if (savedCalculations.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-8 sm:p-12 text-center max-w-2xl mx-auto my-8 space-y-4">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto text-slate-400 border border-slate-200">
          <FileCheck2 className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">No Saved Records Yet</h2>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          You haven&apos;t saved any yearly Zakat calculations yet. Complete your assets and liabilities in the calculator tab and click &ldquo;Save Calculation&rdquo;.
        </p>
        <button
          onClick={onGoToCalculator}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm rounded-xl transition-all cursor-pointer"
        >
          Go to Zakat Calculator
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const totalZakatPaid = savedCalculations.reduce((sum, c) => sum + (c.zakatDue || 0), 0);
  const totalNetWorthTracked = savedCalculations.reduce((sum, c) => sum + (c.netWorth || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Stats Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block">Recorded Years</span>
          <span className="text-2xl font-black text-slate-900 mt-1 block">
            {savedCalculations.length} {savedCalculations.length === 1 ? "Year" : "Years"}
          </span>
          <span className="text-[11px] text-emerald-600 font-medium">
            Saved securely in your cloud database
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block">Total Lifetime Zakat Due</span>
          <span className="text-2xl font-black text-emerald-700 mt-1 block">
            {savedCalculations[0]?.currency || "$"} {totalZakatPaid.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
          <span className="text-[11px] text-slate-500">
            Across all saved yearly calculations
          </span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 block">Average Yearly Net Worth</span>
          <span className="text-2xl font-black text-teal-700 mt-1 block">
            {savedCalculations[0]?.currency || "$"} {(totalNetWorthTracked / savedCalculations.length).toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
          <span className="text-[11px] text-slate-500">
            Average assessed zakatable wealth
          </span>
        </div>
      </div>

      {/* Yearly Records List */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
          Yearly Zakat Archive
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {savedCalculations.map((calc) => (
            <div
              key={calc.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all p-5 space-y-4 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-slate-900">
                      Year {calc.year}
                    </span>
                    {calc.hijriYear && (
                      <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                        {calc.hijriYear} AH
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                      calc.isZakatEligible
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {calc.isZakatEligible ? "✓ Eligible" : "Below Nisab"}
                  </span>
                </div>

                {/* Metric Grid */}
                <div className="grid grid-cols-2 gap-2 py-3 text-xs">
                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-500 block text-[11px]">Zakatable Assets</span>
                    <span className="font-bold text-slate-900">
                      {calc.currency} {calc.assetTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-500 block text-[11px]">Liabilities</span>
                    <span className="font-bold text-slate-900">
                      {calc.currency} {calc.liabilityTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="bg-slate-50 p-2.5 rounded-xl">
                    <span className="text-slate-500 block text-[11px]">Net Worth</span>
                    <span className="font-bold text-slate-900">
                      {calc.currency} {calc.netWorth.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-100">
                    <span className="text-emerald-700 block text-[11px] font-semibold">Zakat Due (2.5%)</span>
                    <span className="font-extrabold text-emerald-800 text-sm">
                      {calc.currency} {calc.zakatDue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>

                {/* Notes */}
                {calc.notes && (
                  <p className="text-xs text-slate-500 italic bg-slate-50 p-2 rounded-lg border border-slate-100">
                    &ldquo;{calc.notes}&rdquo;
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                <span className="text-[11px] text-slate-400">
                  Updated {new Date(calc.updatedAt).toLocaleDateString()}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onLoadCalculation(calc)}
                    className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Load in Calculator
                  </button>

                  <button
                    onClick={() => onDeleteCalculation(calc.id, calc.year)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
