"use client";

import { Plus, Trash2, Gem, ArrowLeft } from "lucide-react";
import { CurrencyConfig, FinanceItem } from "@/types/zakat";

interface GoldCalculatorViewProps {
  items: FinanceItem[];
  onChange: (items: FinanceItem[]) => void;
  currencyConfig: CurrencyConfig;
  onGoToCalculator: () => void;
}

export default function GoldCalculatorView({
  items,
  onChange,
  currencyConfig,
  onGoToCalculator,
}: GoldCalculatorViewProps) {
  const fmt = (n: number) =>
    n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const totalGrams = items.reduce((s, i) => s + (Number(i.weightGrams) || 0), 0);
  const totalValue = items.reduce((s, i) => s + (Number(i.amount) || 0), 0);

  const update = (index: number, patch: Partial<FinanceItem>) =>
    onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));

  const addItem = () =>
    onChange([
      ...items,
      {
        id: `gold-${Date.now()}-${items.length}`,
        name: "",
        amount: 0,
        weightGrams: 0,
        category: "Precious Metals",
      },
    ]);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200/80 shadow-xs">
      <div className="p-5 border-b border-slate-100 flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200/60 shrink-0">
          <Gem className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-slate-900">Gold Items</h2>
          <p className="text-xs text-slate-500">
            Add each piece with its weight and the value you assign to it. Enter your own value, since old and new gold
            are priced differently. The total is included in your Zakatable Assets, so don&apos;t enter the same gold again
            in the assets list.
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        {items.length === 0 && (
          <p className="text-center text-xs text-slate-400 py-6">No gold items yet.</p>
        )}

        {items.length > 0 && (
          <div className="hidden sm:flex items-center gap-2 px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            <span className="flex-1">Item Description</span>
            <span className="w-28 sm:w-32 text-right pr-2">Weight (g)</span>
            <span className="w-32 sm:w-40 text-right pr-2">Value ({currencyConfig.code})</span>
            <span className="w-8 shrink-0"></span>
          </div>
        )}

        {items.map((item, index) => {
          const grams = Number(item.weightGrams) || 0;
          const amount = Number(item.amount) || 0;
          return (
            <div key={item.id} className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl space-y-1.5">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Item (e.g. Ring, Necklace)"
                  value={item.name}
                  onChange={(e) => update(index, { name: e.target.value })}
                  className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800"
                />

                <div className="relative w-24 sm:w-28 md:w-32 shrink-0">
                  <input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={grams === 0 ? "" : grams}
                    onChange={(e) => update(index, { weightGrams: parseFloat(e.target.value) || 0 })}
                    className="w-full pr-6 pl-2.5 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800 text-right font-medium"
                  />
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-medium pointer-events-none">
                    g
                  </span>
                </div>

                <div className="relative w-28 sm:w-32 md:w-40 shrink-0">
                  <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 font-bold pointer-events-none">
                    {currencyConfig.symbol}
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={amount === 0 ? "" : amount}
                    onChange={(e) => update(index, { amount: parseFloat(e.target.value) || 0 })}
                    className="w-full pl-6 sm:pl-7 pr-2.5 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-900 text-right font-semibold"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onChange(items.filter((_, i) => i !== index))}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer shrink-0"
                  title="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {grams > 0 && amount > 0 && (
                <p className="text-[11px] text-slate-500 text-right pr-1">
                  = {currencyConfig.symbol} {fmt(amount / grams)} per gram
                </p>
              )}
            </div>
          );
        })}

        <button
          type="button"
          onClick={addItem}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 rounded-xl transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add gold item
        </button>

        <button
          type="button"
          onClick={onGoToCalculator}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-slate-950 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 rounded-xl shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Go to Calculator
        </button>
      </div>

      <div className="p-4 sm:p-5 bg-slate-50/80 border-t border-slate-200 rounded-b-2xl flex items-center justify-between text-sm">
        <span className="font-semibold text-slate-700">
          Total: {totalGrams.toLocaleString(undefined, { maximumFractionDigits: 3 })} g
        </span>
        <span className="font-extrabold text-slate-900">
          {currencyConfig.symbol} {fmt(totalValue)}
        </span>
      </div>
    </div>
  );
}
