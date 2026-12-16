"use client";

import { FinanceItem, CurrencyConfig } from "@/types/zakat";
import { Plus, Trash2, Tag } from "lucide-react";

interface FinanceSectionProps {
  title: string;
  type: "assets" | "liabilities";
  items: FinanceItem[];
  onChange: (items: FinanceItem[]) => void;
  currencyConfig: CurrencyConfig;
  availableCategories: string[];
  // Read-only row pinned at the top of the list, counted in the section total
  pinnedRow?: { label: string; amount: number; actionLabel: string; onAction: () => void };
}

export default function FinanceSection({
  title,
  type,
  items,
  onChange,
  currencyConfig,
  availableCategories,
  pinnedRow,
}: FinanceSectionProps) {
  const isAssets = type === "assets";
  const total =
    items.reduce((sum, item) => sum + (Number(item.amount) || 0), 0) + (pinnedRow?.amount || 0);

  const addItem = () => {
    const newItem: FinanceItem = {
      id: `${type}-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      name: "",
      amount: 0,
      category: availableCategories[0],
    };
    onChange([...items, newItem]);
  };

  const updateItem = (index: number, key: keyof FinanceItem, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [key]: value };
    onChange(newItems);
  };

  const deleteItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChange(newItems);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col h-full">
      {/* Section Header */}
      <div
        className={`px-5 py-4 border-b flex items-center justify-between ${
          isAssets
            ? "bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100"
            : "bg-gradient-to-r from-rose-50 to-orange-50 border-rose-100"
        }`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
              isAssets ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
            }`}
          >
            {isAssets ? "+" : "-"}
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">{title}</h2>
            <p className="text-[11px] text-slate-500">
              {isAssets
                ? "Zakatable wealth owned for Hawl"
                : "Short-term debts & immediate dues"}
            </p>
          </div>
        </div>

        {/* Total pill */}
        <div className="text-right">
          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
            Total {title}
          </span>
          <span
            className={`text-base font-extrabold ${
              isAssets ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {currencyConfig.symbol} {total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Item List */}
      <div className="p-4 sm:p-5 space-y-3 flex-1 overflow-y-auto max-h-[500px]">
        {pinnedRow && (
          <div className="p-3 bg-amber-50 border border-amber-200/70 rounded-xl flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-amber-900">{pinnedRow.label}</p>
              <button
                type="button"
                onClick={pinnedRow.onAction}
                className="text-[11px] text-amber-700 hover:text-amber-900 underline cursor-pointer"
              >
                {pinnedRow.actionLabel}
              </button>
            </div>
            <span className="text-sm font-bold text-slate-900">
              {currencyConfig.symbol}{" "}
              {pinnedRow.amount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </span>
          </div>
        )}

        {items.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <p className="text-xs">No items added yet.</p>
            <button
              onClick={addItem}
              className="mt-2 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
            >
              + Add first {isAssets ? "asset" : "liability"}
            </button>
          </div>
        ) : (
          items.map((item, index) => (
            <div
              key={item.id || index}
              className="p-3 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/80 rounded-xl transition-all space-y-2 group"
            >
              <div className="flex items-center gap-2">
                {/* Description Input */}
                <input
                  type="text"
                  placeholder="Item description (e.g. Bank Account)"
                  value={item.name}
                  onChange={(e) => updateItem(index, "name", e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-800"
                />

                {/* Amount Input with Currency Symbol */}
                <div className="relative w-36 sm:w-44">
                  <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-bold">
                    {currencyConfig.symbol}
                  </span>
                  <input
                    type="number"
                    min="0"
                    step="any"
                    placeholder="0"
                    value={item.amount === 0 ? "" : item.amount}
                    onChange={(e) =>
                      updateItem(index, "amount", parseFloat(e.target.value) || 0)
                    }
                    className="w-full pl-7 pr-2.5 py-1.5 text-xs font-bold text-right bg-white border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-900"
                  />
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => deleteItem(index)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                  title="Remove item"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Category selector row */}
              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/60">
                <div className="flex items-center gap-1.5">
                  <Tag className="w-3 h-3 text-slate-400" />
                  <select
                    value={item.category || availableCategories[0]}
                    onChange={(e) => updateItem(index, "category", e.target.value)}
                    className="bg-transparent text-slate-600 font-medium text-[11px] border-none focus:outline-hidden cursor-pointer hover:text-slate-900"
                  >
                    {availableCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quick Add amounts (+1K, +10K, +50K) */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => updateItem(index, "amount", (Number(item.amount) || 0) + 1000)}
                    className="px-1.5 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 rounded hover:bg-slate-100 text-slate-600"
                    title="Add 1,000"
                  >
                    +1k
                  </button>
                  <button
                    type="button"
                    onClick={() => updateItem(index, "amount", (Number(item.amount) || 0) + 10000)}
                    className="px-1.5 py-0.5 text-[10px] font-semibold bg-white border border-slate-200 rounded hover:bg-slate-100 text-slate-600"
                    title="Add 10,000"
                  >
                    +10k
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Controls */}
      <div className="p-4 bg-slate-50/80 border-t border-slate-200 space-y-2">
        <button
          onClick={addItem}
          className={`w-full py-2 px-3 text-xs font-semibold rounded-xl border transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            isAssets
              ? "bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 border-emerald-200"
              : "bg-rose-50 hover:bg-rose-100/80 text-rose-800 border-rose-200"
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          Add Custom {isAssets ? "Asset" : "Liability"}
        </button>
      </div>
    </div>
  );
}
