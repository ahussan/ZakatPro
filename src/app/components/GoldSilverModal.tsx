"use client";

import { useState } from "react";
import { X, Scale, PlusCircle } from "lucide-react";
import { CurrencyConfig } from "@/types/zakat";

interface GoldSilverModalProps {
  isOpen: boolean;
  onClose: () => void;
  currencyConfig: CurrencyConfig;
  goldPricePerGram: number;
  silverPricePerGram: number;
  onApplyValue: (metal: "gold" | "silver", grams: number, totalValue: number, karatText: string) => void;
}

export default function GoldSilverModal({
  isOpen,
  onClose,
  currencyConfig,
  goldPricePerGram,
  silverPricePerGram,
  onApplyValue,
}: GoldSilverModalProps) {
  const [metal, setMetal] = useState<"gold" | "silver">("gold");
  const [weight, setWeight] = useState<string>("50");
  const [unit, setUnit] = useState<"grams" | "tola" | "oz">("grams");
  const [purity, setPurity] = useState<number>(0.916); // Default 22K (91.6%) for jewelry
  const [customPrice, setCustomPrice] = useState<string>(
    metal === "gold" ? String(goldPricePerGram) : String(silverPricePerGram)
  );

  if (!isOpen) return null;

  // Convert weight to grams
  const rawWeight = parseFloat(weight) || 0;
  let weightInGrams = rawWeight;
  if (unit === "tola") {
    weightInGrams = rawWeight * 11.664; // 1 tola = 11.664 grams
  } else if (unit === "oz") {
    weightInGrams = rawWeight * 31.1035; // 1 troy oz = 31.1035 grams
  }

  const effectivePurity = metal === "gold" ? purity : 1.0; // Silver usually treated as 99.9%
  const pureGrams = weightInGrams * effectivePurity;
  const currentPricePerGram = parseFloat(customPrice) || (metal === "gold" ? goldPricePerGram : silverPricePerGram);
  const totalValue = pureGrams * currentPricePerGram;

  const getKaratLabel = () => {
    if (metal === "silver") return "Pure Silver (99.9%)";
    if (purity === 1.0) return "24K (99.9% Pure Gold)";
    if (purity === 0.916) return "22K (91.6% Jewelry Gold)";
    if (purity === 0.875) return "21K (87.5% Middle East Gold)";
    if (purity === 0.75) return "18K (75.0% Gold)";
    return `${(purity * 100).toFixed(0)}% Gold`;
  };

  const handleApply = () => {
    onApplyValue(metal, weightInGrams, Math.round(totalValue), getKaratLabel());
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-yellow-800 p-5 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-amber-200 hover:text-white p-1 rounded-full hover:bg-amber-800/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Scale className="w-6 h-6 text-amber-200" />
            <h2 className="text-lg font-bold">Gold & Silver Weight Calculator</h2>
          </div>
          <p className="text-xs text-amber-100/90 mt-1">
            Calculate exact Zakatable value based on weight, karat purity, and current market rates.
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-4">
          {/* Metal Choice */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => {
                setMetal("gold");
                setCustomPrice(String(goldPricePerGram));
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                metal === "gold" ? "bg-amber-500 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Gold (ذهب)
            </button>
            <button
              onClick={() => {
                setMetal("silver");
                setCustomPrice(String(silverPricePerGram));
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                metal === "silver" ? "bg-slate-700 text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Silver (فضة)
            </button>
          </div>

          {/* Weight & Unit */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Weight</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Unit</label>
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as "grams" | "tola" | "oz")}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800 cursor-pointer"
              >
                <option value="grams">Grams (g)</option>
                <option value="tola">Tolas (1 tola = 11.66g)</option>
                <option value="oz">Troy Ounces (1 oz = 31.10g)</option>
              </select>
            </div>
          </div>

          {/* Gold Karat Purity (If Gold) */}
          {metal === "gold" && (
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Karat / Purity</label>
              <select
                value={purity}
                onChange={(e) => setPurity(parseFloat(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800 cursor-pointer"
              >
                <option value={1.0}>24 Karat (99.9% Pure Bars/Coins)</option>
                <option value={0.916}>22 Karat (91.6% Standard Asian/Arab Jewelry)</option>
                <option value={0.875}>21 Karat (87.5% Gulf Jewelry)</option>
                <option value={0.75}>18 Karat (75.0% Western/Italian Jewelry)</option>
              </select>
            </div>
          )}

          {/* Price per gram */}
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Rate per Pure Gram ({currencyConfig.symbol} {currencyConfig.code})
            </label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={customPrice}
              onChange={(e) => setCustomPrice(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-500 text-slate-800"
            />
          </div>

          {/* Live Calculated Box */}
          <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200 rounded-2xl">
            <div className="flex justify-between items-center text-xs text-amber-900 mb-1">
              <span>Pure Equivalent Weight:</span>
              <span className="font-bold">{pureGrams.toFixed(2)} grams</span>
            </div>
            <div className="flex justify-between items-baseline pt-2 border-t border-amber-200/60">
              <span className="text-xs font-semibold text-slate-700">Calculated Value:</span>
              <span className="text-xl font-extrabold text-amber-800">
                {currencyConfig.symbol} {totalValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          {/* Action button */}
          <button
            type="button"
            onClick={handleApply}
            className="w-full py-2.5 px-4 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white font-semibold text-sm rounded-xl shadow-md shadow-amber-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            Apply to Zakatable Assets
          </button>
        </div>
      </div>
    </div>
  );
}
