"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import NisabCalculatorCard from "./components/NisabCalculatorCard";
import FinanceSection from "./components/FinanceSection";
import CalculationSummary from "./components/CalculationSummary";
import YearSelectorBar from "./components/YearSelectorBar";
import YearlyHistoryView from "./components/YearlyHistoryView";
import ZakatGuideModal from "./components/ZakatGuideModal";
import AuthModal from "./components/AuthModal";
import GoldSilverModal from "./components/GoldSilverModal";

import {
  FinanceItem,
  NisabStandard,
  SavedCalculation,
  UserSession,
} from "@/types/zakat";
import {
  CURRENCIES,
  DEFAULT_ASSETS,
  DEFAULT_LIABILITIES,
  ASSET_CATEGORIES,
  LIABILITY_CATEGORIES,
  SILVER_NISAB_GRAMS,
  GOLD_NISAB_GRAMS,
} from "@/lib/constants";

export default function Page() {
  // Navigation & Auth States
  const [activeTab, setActiveTab] = useState<"calculator" | "history" | "guide">("calculator");
  const [user, setUser] = useState<UserSession | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [goldModalOpen, setGoldModalOpen] = useState(false);

  // Currency & Nisab States
  const [currency, setCurrency] = useState<string>("USD");
  const currencyConfig = CURRENCIES[currency] || CURRENCIES.USD;
  const [nisabStandard, setNisabStandard] = useState<NisabStandard>("SILVER");
  const [silverPrice, setSilverPrice] = useState<number>(currencyConfig.defaultSilverPrice);
  const [goldPrice, setGoldPrice] = useState<number>(currencyConfig.defaultGoldPrice);

  // Year States
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [hijriYear, setHijriYear] = useState<number>(currentYear - 579);
  const [notes, setNotes] = useState<string>("");

  // Items States
  const [assets, setAssets] = useState<FinanceItem[]>(DEFAULT_ASSETS);
  const [liabilities, setLiabilities] = useState<FinanceItem[]>(DEFAULT_LIABILITIES);

  // Cloud Records States
  const [savedCalculations, setSavedCalculations] = useState<SavedCalculation[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatusMessage, setSaveStatusMessage] = useState<string | null>(null);

  // Update metal prices when currency changes
  useEffect(() => {
    const config = CURRENCIES[currency] || CURRENCIES.USD;
    setSilverPrice(config.defaultSilverPrice);
    setGoldPrice(config.defaultGoldPrice);
  }, [currency]);

  // Load session & calculations on mount
  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
    } catch (e) {
      console.error("Session check error:", e);
    }
  }, []);

  const fetchCalculations = useCallback(async () => {
    try {
      const res = await fetch("/api/calculations");
      if (res.ok) {
        const data = await res.json();
        setSavedCalculations(data.calculations || []);
      }
    } catch (e) {
      console.error("Calculations fetch error:", e);
    }
  }, []);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  useEffect(() => {
    if (user) {
      fetchCalculations();
    } else {
      setSavedCalculations([]);
    }
  }, [user, fetchCalculations]);

  // Financial Calculations
  const assetTotal = assets.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const liabilityTotal = liabilities.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const rawNetWorth = assetTotal - liabilityTotal;
  const netWorth = Math.max(0, rawNetWorth);

  const nisabThreshold =
    nisabStandard === "SILVER"
      ? SILVER_NISAB_GRAMS * silverPrice
      : GOLD_NISAB_GRAMS * goldPrice;

  const isEligible = netWorth >= nisabThreshold && netWorth > 0;
  const zakatDue = isEligible ? netWorth * 0.025 : 0;

  // Actions
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setSavedCalculations([]);
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  const handleSaveCalculation = async () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }

    setIsSaving(true);
    setSaveStatusMessage(null);

    try {
      const payload = {
        year: selectedYear,
        hijriYear,
        currency,
        nisabStandard,
        goldPrice,
        silverPrice,
        nisabThreshold,
        isZakatEligible: isEligible,
        assetTotal,
        liabilityTotal,
        netWorth,
        zakatDue,
        assets,
        liabilities,
        notes,
      };

      const res = await fetch("/api/calculations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to save calculation.");
      }

      setSaveStatusMessage(`✓ Year ${selectedYear} calculation saved successfully!`);
      await fetchCalculations();
      setTimeout(() => setSaveStatusMessage(null), 4000);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setSaveStatusMessage(`Error: ${error.message}`);
      } else {
        setSaveStatusMessage("Failed to save. Please try again.");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleLoadCalculation = (calc: SavedCalculation) => {
    setSelectedYear(calc.year);
    if (calc.hijriYear) setHijriYear(calc.hijriYear);
    if (calc.currency) setCurrency(calc.currency);
    if (calc.nisabStandard) setNisabStandard(calc.nisabStandard as NisabStandard);
    if (calc.goldPrice) setGoldPrice(calc.goldPrice);
    if (calc.silverPrice) setSilverPrice(calc.silverPrice);
    if (calc.notes) setNotes(calc.notes);
    if (calc.assets && Array.isArray(calc.assets)) setAssets(calc.assets);
    if (calc.liabilities && Array.isArray(calc.liabilities)) setLiabilities(calc.liabilities);

    setActiveTab("calculator");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteCalculation = async (id: string, year: number) => {
    if (!confirm(`Are you sure you want to delete the calculation for year ${year}?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/calculations/${id}`, { method: "DELETE" });
      if (res.ok) {
        await fetchCalculations();
      }
    } catch (e) {
      console.error("Delete calculation error:", e);
    }
  };

  const handleReset = () => {
    if (confirm("Reset all asset and liability fields to default values?")) {
      setAssets(DEFAULT_ASSETS);
      setLiabilities(DEFAULT_LIABILITIES);
      setNotes("");
    }
  };

  const handleApplyMetalValue = (
    metal: "gold" | "silver",
    grams: number,
    totalValue: number,
    karatText: string
  ) => {
    const itemName = `${metal === "gold" ? "Gold" : "Silver"} (${grams.toFixed(1)}g - ${karatText})`;
    const updated = [...assets];
    const existingIndex = updated.findIndex((a) =>
      a.name.toLowerCase().includes(metal)
    );

    if (existingIndex >= 0) {
      updated[existingIndex] = {
        ...updated[existingIndex],
        name: itemName,
        amount: totalValue,
        category: "Precious Metals",
      };
    } else {
      updated.push({
        id: `ast-metal-${Date.now()}`,
        name: itemName,
        amount: totalValue,
        category: "Precious Metals",
      });
    }

    setAssets(updated);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Navbar */}
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currency={currency}
        setCurrency={setCurrency}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
        savedYearsCount={savedCalculations.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <Header />

        {/* Tab 1: Calculator */}
        {activeTab === "calculator" && (
          <div className="space-y-6">
            <YearSelectorBar
              selectedYear={selectedYear}
              setSelectedYear={setSelectedYear}
              hijriYear={hijriYear}
              setHijriYear={setHijriYear}
              notes={notes}
              setNotes={setNotes}
              savedCalculations={savedCalculations}
              onLoadYearData={handleLoadCalculation}
            />

            <NisabCalculatorCard
              nisabStandard={nisabStandard}
              setNisabStandard={setNisabStandard}
              silverPrice={silverPrice}
              setSilverPrice={setSilverPrice}
              goldPrice={goldPrice}
              setGoldPrice={setGoldPrice}
              currencyConfig={currencyConfig}
              netWorth={netWorth}
              nisabThreshold={nisabThreshold}
              isEligible={isEligible}
              onOpenGoldModal={() => setGoldModalOpen(true)}
            />

            {/* Side-by-side Finance Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <FinanceSection
                title="Zakatable Assets"
                type="assets"
                items={assets}
                onChange={setAssets}
                currencyConfig={currencyConfig}
                availableCategories={ASSET_CATEGORIES}
              />

              <FinanceSection
                title="Deductible Liabilities"
                type="liabilities"
                items={liabilities}
                onChange={setLiabilities}
                currencyConfig={currencyConfig}
                availableCategories={LIABILITY_CATEGORIES}
              />
            </div>

            {/* Results & Actions Summary */}
            <CalculationSummary
              assetTotal={assetTotal}
              liabilityTotal={liabilityTotal}
              netWorth={netWorth}
              zakatDue={zakatDue}
              isEligible={isEligible}
              nisabThreshold={nisabThreshold}
              currencyConfig={currencyConfig}
              year={selectedYear}
              user={user}
              onSave={handleSaveCalculation}
              onReset={handleReset}
              onPrint={handlePrint}
              isSaving={isSaving}
              saveStatusMessage={saveStatusMessage}
            />
          </div>
        )}

        {/* Tab 2: Yearly Records History */}
        {activeTab === "history" && (
          <YearlyHistoryView
            savedCalculations={savedCalculations}
            user={user}
            onOpenAuth={() => setAuthModalOpen(true)}
            onLoadCalculation={handleLoadCalculation}
            onDeleteCalculation={handleDeleteCalculation}
            onGoToCalculator={() => setActiveTab("calculator")}
          />
        )}

        {/* Tab 3: Zakat Rules & Guide */}
        {activeTab === "guide" && <ZakatGuideModal />}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-8 bg-white border-t border-slate-200 text-center text-xs text-slate-500 no-print">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-700">
            ZakatPro • Free, Open, and Authentic Islamic Wealth Assessment
          </p>
          <p className="text-slate-400">
            Compliant with standard Islamic jurisprudence. Always consult qualified local scholars for complex estate, trust, or business tax matters.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(newUser) => {
          setUser(newUser);
          fetchCalculations();
        }}
      />

      <GoldSilverModal
        isOpen={goldModalOpen}
        onClose={() => setGoldModalOpen(false)}
        currencyConfig={currencyConfig}
        goldPricePerGram={goldPrice}
        silverPricePerGram={silverPrice}
        onApplyValue={handleApplyMetalValue}
      />
    </div>
  );
}
