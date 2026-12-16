"use client";

import { Calendar } from "lucide-react";
import { SavedCalculation } from "@/types/zakat";

interface YearSelectorBarProps {
  selectedYear: number;
  setSelectedYear: (year: number) => void;
  hijriYear: number;
  setHijriYear: (year: number) => void;
  notes: string;
  setNotes: (notes: string) => void;
  savedCalculations: SavedCalculation[];
  onLoadYearData: (calculation: SavedCalculation) => void;
  zakatDue: number;
  currencySymbol: string;
}

export default function YearSelectorBar({
  selectedYear,
  setSelectedYear,
  hijriYear,
  setHijriYear,
  notes,
  setNotes,
  savedCalculations,
  onLoadYearData,
  zakatDue,
  currencySymbol,
}: YearSelectorBarProps) {
  const currentYearCalc = savedCalculations.find((c) => c.year === selectedYear);
  const availableYears = [2026, 2025, 2024, 2023, 2022, 2021, 2020];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 mb-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Year Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200/60">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Calculation Year
              </label>
              <div className="flex items-center gap-2 mt-0.5">
                <select
                  value={selectedYear}
                  onChange={(e) => {
                    const newYear = parseInt(e.target.value);
                    setSelectedYear(newYear);
                    setHijriYear(newYear - 579); // Approximate Gregorian to Hijri offset
                  }}
                  className="bg-slate-50 hover:bg-slate-100 text-slate-900 text-sm font-bold px-3 py-1.5 rounded-xl border border-slate-200 cursor-pointer focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                >
                  {availableYears.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr} (Gregorian)
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">
                  <span className="text-slate-400">Hijri:</span>
                  <span>{hijriYear} AH</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cloud Save Status Indicator */}
          <div className="pl-0 sm:pl-3 sm:border-l border-slate-200">
            {currentYearCalc ? (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Saved for {selectedYear}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 border border-slate-200 rounded-lg text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-slate-400" />
                <span>Unsaved / New Year</span>
              </div>
            )}
          </div>
        </div>

        {/* Load Existing or Add Notes */}
        <div className="flex flex-wrap items-center gap-2">
          {savedCalculations.length > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 hidden sm:inline">Load from:</span>
              <select
                onChange={(e) => {
                  const found = savedCalculations.find((c) => c.year === parseInt(e.target.value));
                  if (found) onLoadYearData(found);
                }}
                defaultValue=""
                className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-200 cursor-pointer focus:outline-hidden"
              >
                <option value="" disabled>
                  Load Past Year Baseline...
                </option>
                {savedCalculations.map((c) => (
                  <option key={c.id} value={c.year}>
                    Year {c.year} ({c.currency} {c.zakatDue.toLocaleString()})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Quick Notes Input */}
          <div className="relative flex-1 sm:w-64">
            <input
              type="text"
              placeholder="Optional notes for this year..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-800"
            />
          </div>
        </div>
      </div>

      {/* Calculated Zakat Due */}
      <div className="mt-4 pt-3 border-t border-slate-200 text-center text-sm sm:text-base font-bold text-emerald-900">
        Calculated Zakat Due (2.5% of Net Wealth){" "}
        <span className="text-base sm:text-lg font-extrabold text-emerald-700">
          {currencySymbol}{" "}
          {zakatDue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}
