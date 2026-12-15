"use client";

import { CurrencyConfig, UserSession } from "@/types/zakat";
import {
  Save,
  Printer,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface CalculationSummaryProps {
  assetTotal: number;
  liabilityTotal: number;
  netWorth: number;
  zakatDue: number;
  isEligible: boolean;
  nisabThreshold: number;
  currencyConfig: CurrencyConfig;
  year: number;
  user: UserSession | null;
  onSave: () => void;
  onReset: () => void;
  onPrint: () => void;
  isSaving: boolean;
  saveStatusMessage?: string | null;
}

export default function CalculationSummary({
  assetTotal,
  liabilityTotal,
  netWorth,
  zakatDue,
  isEligible,
  nisabThreshold,
  currencyConfig,
  year,
  user,
  onSave,
  onReset,
  onPrint,
  isSaving,
  saveStatusMessage,
}: CalculationSummaryProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-800/40 relative overflow-hidden mt-6">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-emerald-800/50">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-900/60 px-2.5 py-1 rounded-full border border-emerald-700/50">
              Calculation Summary • {year}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
              Net Wealth & Zakat Assessment
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {isEligible ? (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Zakat Obligatory (Wajib)
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 rounded-xl text-xs font-bold">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                Below Nisab
              </div>
            )}
          </div>
        </div>

        {/* 4 Financial Grid Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xs">
            <span className="text-xs text-slate-300 font-medium block">Zakatable Assets</span>
            <span className="text-lg sm:text-xl font-bold text-emerald-400 block mt-1">
              {currencyConfig.symbol} {assetTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xs">
            <span className="text-xs text-slate-300 font-medium block">Deductible Liabilities</span>
            <span className="text-lg sm:text-xl font-bold text-rose-400 block mt-1">
              {currencyConfig.symbol} {liabilityTotal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xs">
            <span className="text-xs text-slate-300 font-medium block">Net Zakatable Wealth</span>
            <span className="text-lg sm:text-xl font-bold text-white block mt-1">
              {currencyConfig.symbol} {netWorth.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-xs">
            <span className="text-xs text-slate-300 font-medium block">Nisab Threshold</span>
            <span className="text-lg sm:text-xl font-bold text-amber-300 block mt-1">
              {currencyConfig.symbol} {nisabThreshold.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Big Highlight Zakat Due Banner */}
        <div className="bg-gradient-to-r from-emerald-800/80 via-emerald-700/80 to-teal-800/80 border border-emerald-500/50 rounded-2xl p-6 sm:p-8 text-center relative overflow-hidden shadow-lg">
          <span className="text-xs font-bold tracking-widest uppercase text-emerald-200 block">
            Calculated Zakat Due (2.5% of Net Wealth)
          </span>

          <div className="text-3xl sm:text-5xl font-black text-amber-300 tracking-tight my-2">
            {currencyConfig.symbol} {zakatDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>

          <p className="text-xs sm:text-sm text-emerald-100/90 max-w-lg mx-auto">
            {isEligible
              ? `You have reached the Nisab threshold. The obligatory Zakat for Year ${year} is ${currencyConfig.symbol} ${zakatDue.toLocaleString(undefined, { minimumFractionDigits: 2 })}.`
              : `Your net wealth (${currencyConfig.symbol} ${netWorth.toLocaleString()}) is below the Nisab threshold (${currencyConfig.symbol} ${nisabThreshold.toLocaleString()}). No obligatory Zakat is due.`}
          </p>
        </div>

        {/* Status Messages */}
        {saveStatusMessage && (
          <div className="p-3 text-xs bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 rounded-xl text-center">
            {saveStatusMessage}
          </div>
        )}

        {/* Action Buttons Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-emerald-800/50 no-print">
          <div className="flex flex-wrap items-center gap-2">
            {/* Save to Cloud Button */}
            <button
              onClick={onSave}
              disabled={isSaving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {isSaving
                ? "Saving to Cloud..."
                : user
                ? `Save Year ${year} Calculation`
                : "Sign In & Save Calculation"}
            </button>

            {/* Print Summary */}
            <button
              onClick={onPrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-xl border border-white/20 transition-all cursor-pointer"
            >
              <Printer className="w-4 h-4 text-emerald-300" />
              Print / Save PDF
            </button>
          </div>

          {/* Reset Button */}
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-rose-300 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Inputs
          </button>
        </div>
      </div>
    </div>
  );
}
