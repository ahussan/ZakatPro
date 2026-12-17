"use client";

import { NisabStandard, CurrencyConfig } from "@/types/zakat";
import { SILVER_NISAB_GRAMS, GOLD_NISAB_GRAMS } from "@/lib/constants";
import { Scale, CheckCircle2, AlertTriangle, Sparkles } from "lucide-react";

interface NisabCalculatorCardProps {
  nisabStandard: NisabStandard;
  setNisabStandard: (std: NisabStandard) => void;
  silverPrice: number;
  setSilverPrice: (price: number) => void;
  goldPrice: number;
  setGoldPrice: (price: number) => void;
  currencyConfig: CurrencyConfig;
  netWorth: number;
  nisabThreshold: number;
  isEligible: boolean;
  onOpenGoldModal: () => void;
}

export default function NisabCalculatorCard({
  nisabStandard,
  setNisabStandard,
  silverPrice,
  setSilverPrice,
  goldPrice,
  setGoldPrice,
  currencyConfig,
  netWorth,
  nisabThreshold,
  isEligible,
  onOpenGoldModal,
}: NisabCalculatorCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200/60">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              Nisab Threshold Standard (النصاب)
              <span className="text-[10px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-medium">
                Minimum Wealth Threshold
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Zakat is obligatory only if net wealth reaches or exceeds the Nisab value for one full lunar year.
            </p>
          </div>
        </div>

        {/* Quick metal weight modal button */}
        <button
          onClick={onOpenGoldModal}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 rounded-xl transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          Gold/Silver Weight Tool
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
        {/* Nisab Standard Selector */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-700">
            Select Nisab Standard
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setNisabStandard("SILVER")}
              className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                nisabStandard === "SILVER"
                  ? "bg-slate-800 text-white border-slate-800 shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Silver (595g)</span>
                {nisabStandard === "SILVER" && <span className="text-[10px] bg-emerald-500 text-white px-1.5 py-0.2 rounded-md font-bold">Standard</span>}
              </div>
              <p className={`text-[10px] mt-0.5 ${nisabStandard === "SILVER" ? "text-slate-300" : "text-slate-500"}`}>
                Scholarly Preferred (More charitable)
              </p>
            </button>

            <button
              type="button"
              onClick={() => setNisabStandard("GOLD")}
              className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all ${
                nisabStandard === "GOLD"
                  ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Gold (85g)</span>
                {nisabStandard === "GOLD" && <span className="text-[10px] bg-emerald-500 text-white px-1.5 py-0.2 rounded-md font-bold">Standard</span>}
              </div>
              <p className={`text-[10px] mt-0.5 ${nisabStandard === "GOLD" ? "text-amber-100" : "text-slate-500"}`}>
                Classical Gold Standard
              </p>
            </button>
          </div>
        </div>

        {/* Live Metal Rates */}
        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-700">
            Market Price / Gram ({currencyConfig.code})
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-slate-500 block mb-0.5">Silver Price (1g)</span>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-xs text-slate-400 font-bold">{currencyConfig.symbol}</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={silverPrice}
                  onChange={(e) => setSilverPrice(parseFloat(e.target.value) || 0)}
                  className="w-full pl-7 pr-2 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />
              </div>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block mb-0.5">Gold Price (1g 22K)</span>
              <div className="relative">
                <span className="absolute left-2.5 top-2 text-xs text-slate-400 font-bold">{currencyConfig.symbol}</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={goldPrice}
                  onChange={(e) => setGoldPrice(parseFloat(e.target.value) || 0)}
                  className="w-full pl-7 pr-2 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Nisab Threshold & Eligibility Status Result */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[11px] font-medium text-slate-500 block">Nisab Threshold:</span>
              <span className="text-sm font-extrabold text-slate-900">
                {currencyConfig.symbol} {nisabThreshold.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
              <span className="text-[10px] text-slate-400 block">
                ({nisabStandard === "SILVER" ? `${SILVER_NISAB_GRAMS}g Silver` : `${GOLD_NISAB_GRAMS}g Gold`})
              </span>
            </div>

            {/* Status Badge */}
            <div>
              {isEligible ? (
                <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-lg text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Zakat Due
                </div>
              ) : (
                <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-800 border border-amber-300 rounded-lg text-xs font-bold">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  Below Nisab
                </div>
              )}
            </div>
          </div>

          <div className="text-[11px] text-slate-600 mt-2 pt-1.5 border-t border-slate-200">
            {isEligible ? (
              <span className="text-emerald-700 font-medium">
                ✓ Net Worth ({currencyConfig.symbol} {netWorth.toLocaleString()}) meets Nisab threshold.
              </span>
            ) : (
              <span className="text-amber-800">
                Net Worth is below Nisab. No obligatory Zakat due, but voluntary Sadaqah is encouraged.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
