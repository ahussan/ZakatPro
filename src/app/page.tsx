"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Save } from "lucide-react";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import NisabCalculatorCard from "./components/NisabCalculatorCard";
import FinanceSection from "./components/FinanceSection";
import CalculationSummary from "./components/CalculationSummary";
import YearSelectorBar from "./components/YearSelectorBar";
import YearlyHistoryView from "./components/YearlyHistoryView";
import ZakatGuideModal from "./components/ZakatGuideModal";
import GoldCalculatorView from "./components/GoldCalculatorView";
import BalanceSheetPrint from "./components/BalanceSheetPrint";
import AuthModal from "./components/AuthModal";
import GoldSilverModal from "./components/GoldSilverModal";

import {
  FinanceItem,
  NisabStandard,
  SavedCalculation,
  UserSession,
  LiveMetalPrices,
} from "@/types/zakat";
import {
  CURRENCIES,
  DEFAULT_ASSETS,
  DEFAULT_LIABILITIES,
  ASSET_CATEGORIES,
  LIABILITY_CATEGORIES,
  SILVER_NISAB_GRAMS,
  GOLD_NISAB_GRAMS,
  GOLD_PRICE_PURITY,
} from "@/lib/constants";

export default function Page() {
  // Navigation & Auth States
  const [activeTab, setActiveTab] = useState<"calculator" | "gold" | "history" | "guide">("calculator");
  const [financeTab, setFinanceTab] = useState<"assets" | "liabilities">("assets");
  const [user, setUser] = useState<UserSession | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [goldModalOpen, setGoldModalOpen] = useState(false);

  // Currency & Nisab States
  const [currency, setCurrency] = useState<string>("USD");
  const currencyConfig = CURRENCIES[currency] || CURRENCIES.USD;
  const [nisabStandard, setNisabStandard] = useState<NisabStandard>("GOLD");
  const [silverPrice, setSilverPrice] = useState<number>(currencyConfig.defaultSilverPrice);
  const [goldPrice, setGoldPrice] = useState<number>(currencyConfig.defaultGoldPrice);

  // Year States
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [hijriYear, setHijriYear] = useState<number>(currentYear - 579);
  const [notes, setNotes] = useState<string>("");

  // Items States
  const [assets, setAssets] = useState<FinanceItem[]>(DEFAULT_ASSETS);
  // Gold line items from the Gold tab. Saved inside the assets list (identified by weightGrams).
  const [goldItems, setGoldItems] = useState<FinanceItem[]>([]);
  const [liabilities, setLiabilities] = useState<FinanceItem[]>(DEFAULT_LIABILITIES);

  // Cloud Records States
  const [savedCalculations, setSavedCalculations] = useState<SavedCalculation[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatusMessage, setSaveStatusMessage] = useState<string | null>(null);

  // Live metal prices (cached server-side for 24h)
  const [livePrices, setLivePrices] = useState<LiveMetalPrices | null>(null);
  const pendingSavedPrices = useRef<{ gold?: number | null; silver?: number | null } | null>(null);

  useEffect(() => {
    fetch("/api/metal-prices")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.usdPerGram && data?.rates && data?.updatedAt) setLivePrices(data);
      })
      .catch((e) => console.error("Live metal prices error:", e));
  }, []);

  // Update metal prices when currency or live prices change
  useEffect(() => {
    if (pendingSavedPrices.current) {
      const saved = pendingSavedPrices.current;
      pendingSavedPrices.current = null;
      if (saved.gold) setGoldPrice(saved.gold);
      if (saved.silver) setSilverPrice(saved.silver);
      return;
    }
    const config = CURRENCIES[currency] || CURRENCIES.USD;
    const rate = livePrices?.rates[currency];
    if (livePrices && rate) {
      setGoldPrice(Math.round(livePrices.usdPerGram.gold * GOLD_PRICE_PURITY * rate * 100) / 100);
      setSilverPrice(Math.round(livePrices.usdPerGram.silver * rate * 100) / 100);
    } else {
      setSilverPrice(config.defaultSilverPrice);
      setGoldPrice(config.defaultGoldPrice);
    }
  }, [currency, livePrices]);

  // Load session & calculations on mount
  // Set when an existing session is restored on page load or user logs in,
  // so the saved calculation for the selected year is loaded back into the inputs.
  const restoreSavedYear = useRef(false);
  const pendingSave = useRef(false);
  const initialLoadDone = useRef(false);

  // Restore local draft from localStorage on mount (for guest or offline persistence)
  useEffect(() => {
    if (initialLoadDone.current) return;
    initialLoadDone.current = true;
    try {
      const raw = localStorage.getItem(`zakath_draft_${selectedYear}`);
      if (raw) {
        const draft = JSON.parse(raw);
        if (draft.assets && Array.isArray(draft.assets)) setAssets(draft.assets);
        if (draft.goldItems && Array.isArray(draft.goldItems)) setGoldItems(draft.goldItems);
        if (draft.liabilities && Array.isArray(draft.liabilities)) setLiabilities(draft.liabilities);
        if (draft.notes !== undefined) setNotes(draft.notes);
        if (draft.currency && CURRENCIES[draft.currency]) setCurrency(draft.currency);
        if (draft.nisabStandard) setNisabStandard(draft.nisabStandard);
        if (draft.goldPrice) setGoldPrice(draft.goldPrice);
        if (draft.silverPrice) setSilverPrice(draft.silverPrice);
        if (draft.hijriYear) setHijriYear(draft.hijriYear);
      }
    } catch (e) {
      console.error("Error reading draft from localStorage:", e);
    }
  }, [selectedYear]);

  // Save local draft whenever inputs change so data is never lost on refresh or logout
  useEffect(() => {
    if (!initialLoadDone.current) return;
    try {
      const draft = {
        year: selectedYear,
        hijriYear,
        currency,
        nisabStandard,
        goldPrice,
        silverPrice,
        notes,
        assets,
        goldItems,
        liabilities,
        updatedAt: Date.now(),
      };
      localStorage.setItem(`zakath_draft_${selectedYear}`, JSON.stringify(draft));
    } catch (e) {
      console.error("Error saving draft to localStorage:", e);
    }
  }, [
    selectedYear,
    hijriYear,
    currency,
    nisabStandard,
    goldPrice,
    silverPrice,
    notes,
    assets,
    goldItems,
    liabilities,
  ]);

  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/me");
      if (res.ok) {
        const data = await res.json();
        if (data.user) restoreSavedYear.current = true;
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
  const goldTotal = goldItems.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const allAssets = [...assets, ...goldItems];
  const assetTotal =
    assets.reduce((sum, item) => sum + (Number(item.amount) || 0), 0) + goldTotal;
  const liabilityTotal = liabilities.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
  const rawNetWorth = assetTotal - liabilityTotal;
  const netWorth = Math.max(0, rawNetWorth);

  const nisabThreshold =
    nisabStandard === "SILVER"
      ? SILVER_NISAB_GRAMS * silverPrice
      : GOLD_NISAB_GRAMS * (goldPrice / GOLD_PRICE_PURITY); // Nisab is 85g of pure (24K) gold

  const isEligible = netWorth >= nisabThreshold && netWorth > 0;
  const zakatDue = isEligible ? netWorth * 0.025 : 0;

  // Actions
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setSavedCalculations([]);
      restoreSavedYear.current = false;
      setSaveStatusMessage(null);
      setActiveTab("calculator");
    } catch (e) {
      console.error("Logout error:", e);
    }
  };

  const handleSaveCalculation = async (activeUser?: UserSession | null) => {
    const currentUser =
      activeUser && typeof activeUser === "object" && "id" in activeUser
        ? activeUser
        : user;
    if (!currentUser) {
      pendingSave.current = true;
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
        assets: allAssets,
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

  const applyCalculation = useCallback(
    (calc: SavedCalculation) => {
      setSelectedYear(calc.year);
      if (calc.hijriYear) setHijriYear(calc.hijriYear);
      if (calc.currency && CURRENCIES[calc.currency] && calc.currency !== currency) {
        // Currency change triggers a price refresh; keep the saved prices instead
        pendingSavedPrices.current = { gold: calc.goldPrice, silver: calc.silverPrice };
        setCurrency(calc.currency);
      }
      if (calc.nisabStandard) setNisabStandard(calc.nisabStandard as NisabStandard);
      if (calc.goldPrice) setGoldPrice(calc.goldPrice);
      if (calc.silverPrice) setSilverPrice(calc.silverPrice);
      setNotes(calc.notes ?? "");
      if (calc.assets && Array.isArray(calc.assets)) {
        setAssets(calc.assets.filter((a) => a.weightGrams === undefined));
        setGoldItems(calc.assets.filter((a) => a.weightGrams !== undefined));
      }
      if (calc.liabilities && Array.isArray(calc.liabilities)) setLiabilities(calc.liabilities);
    },
    [currency]
  );

  // Restore the saved calculation for the selected year on load or login
  useEffect(() => {
    if (!restoreSavedYear.current || savedCalculations.length === 0) return;
    restoreSavedYear.current = false;
    const calc =
      savedCalculations.find((c) => c.year === selectedYear) ||
      savedCalculations.find((c) => c.year === currentYear);
    if (calc) applyCalculation(calc);
  }, [savedCalculations, selectedYear, currentYear, applyCalculation]);

  // Switching year loads that year's saved calculation if there is one;
  // otherwise checks for a local draft before resetting to defaults.
  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    setHijriYear(year - 579); // Approximate Gregorian to Hijri offset
    const saved = savedCalculations.find((c) => c.year === year);
    if (saved) {
      applyCalculation(saved);
    } else {
      try {
        const raw = localStorage.getItem(`zakath_draft_${year}`);
        if (raw) {
          const draft = JSON.parse(raw);
          setAssets(draft.assets || DEFAULT_ASSETS);
          setGoldItems(draft.goldItems || []);
          setLiabilities(draft.liabilities || DEFAULT_LIABILITIES);
          setNotes(draft.notes || "");
          if (draft.currency && CURRENCIES[draft.currency]) setCurrency(draft.currency);
          if (draft.nisabStandard) setNisabStandard(draft.nisabStandard);
          return;
        }
      } catch (e) {
        console.error("Error reading year draft:", e);
      }
      setAssets(DEFAULT_ASSETS);
      setGoldItems([]);
      setLiabilities(DEFAULT_LIABILITIES);
      setNotes("");
    }
  };

  // Roll over: copy a past year's assets, liabilities and gold into the form while
  // staying on the selected year. Prices, currency, nisab standard and notes are kept.
  const handleCopyFromYear = (calc: SavedCalculation) => {
    if (Array.isArray(calc.assets)) {
      setAssets(calc.assets.filter((a) => a.weightGrams === undefined));
      setGoldItems(calc.assets.filter((a) => a.weightGrams !== undefined));
    }
    if (Array.isArray(calc.liabilities)) setLiabilities(calc.liabilities);
    setSaveStatusMessage(
      `Copied Year ${calc.year} numbers into Year ${selectedYear}. Review, then save.`
    );
    setTimeout(() => setSaveStatusMessage(null), 4000);
  };

  const handleLoadCalculation = (calc: SavedCalculation) => {
    applyCalculation(calc);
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
        try {
          localStorage.removeItem(`zakath_draft_${year}`);
        } catch {}
        await fetchCalculations();
        if (selectedYear === year) {
          setAssets(DEFAULT_ASSETS);
          setGoldItems([]);
          setLiabilities(DEFAULT_LIABILITIES);
          setNotes("");
        }
      }
    } catch (e) {
      console.error("Delete calculation error:", e);
    }
  };

  const handleReset = () => {
    if (confirm("Reset all asset and liability fields to default values?")) {
      setAssets(DEFAULT_ASSETS);
      setGoldItems([]);
      setLiabilities(DEFAULT_LIABILITIES);
      setNotes("");
      try {
        localStorage.removeItem(`zakath_draft_${selectedYear}`);
      } catch (e) {
        console.error("Error removing draft:", e);
      }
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

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 print:hidden">
        <Header />

        {/* Tab 1: Calculator */}
        {activeTab === "calculator" && (
          <div className="space-y-6">
            {/* Gold price (22K) with quote timestamp */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 bg-amber-50 border border-amber-200/70 rounded-xl px-4 py-2">
              <span className="font-semibold text-amber-800">Gold (22K) per gram:</span>
              <span className="font-bold text-slate-900">
                {currencyConfig.symbol}{" "}
                {(livePrices?.rates[currency]
                  ? livePrices.usdPerGram.gold * GOLD_PRICE_PURITY * livePrices.rates[currency]
                  : goldPrice
                ).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-slate-500">
                {livePrices
                  ? `as of ${new Date(livePrices.updatedAt).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })} (refreshed daily)`
                  : "approximate default, live price unavailable"}
              </span>
            </div>

            <YearSelectorBar
              selectedYear={selectedYear}
              onYearChange={handleYearChange}
              hijriYear={hijriYear}
              notes={notes}
              setNotes={setNotes}
              savedCalculations={savedCalculations}
              onCopyFromYear={handleCopyFromYear}
              zakatDue={zakatDue}
              currencySymbol={currencyConfig.symbol}
            />

            {/* Assets / Liabilities tabs */}
            <div className="max-w-3xl mx-auto">
              <div className="mb-4 no-print">
                <button
                  onClick={() => handleSaveCalculation()}
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {isSaving
                    ? "Saving to Cloud..."
                    : user
                    ? `Save Year ${selectedYear} Calculation`
                    : "Sign In & Save Calculation"}
                </button>
                {saveStatusMessage && (
                  <div className="mt-2 p-3 text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl">
                    {saveStatusMessage}
                  </div>
                )}
              </div>

              <div role="tablist" className="flex gap-1 border-b border-slate-200 mb-4 no-print">
                {(
                  [
                    { id: "assets", label: "Zakatable Assets", count: assets.length },
                    { id: "liabilities", label: "Deductible Liabilities", count: liabilities.length },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={financeTab === tab.id}
                    onClick={() => setFinanceTab(tab.id)}
                    className={`px-4 py-2.5 text-sm font-semibold -mb-px border-b-2 transition-colors cursor-pointer ${
                      financeTab === tab.id
                        ? "border-emerald-600 text-emerald-700"
                        : "border-transparent text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {tab.label}
                    <span className="ml-1.5 text-xs font-medium text-slate-400">{tab.count}</span>
                  </button>
                ))}
              </div>

              {financeTab === "assets" ? (
                <FinanceSection
                  title="Zakatable Assets"
                  type="assets"
                  items={assets}
                  onChange={setAssets}
                  currencyConfig={currencyConfig}
                  availableCategories={ASSET_CATEGORIES}
                  pinnedRow={{
                    label: "Gold (calculated in Gold tab)",
                    amount: goldTotal,
                    actionLabel: "Edit in Gold tab",
                    onAction: () => setActiveTab("gold"),
                  }}
                />
              ) : (
                <FinanceSection
                  title="Deductible Liabilities"
                  type="liabilities"
                  items={liabilities}
                  onChange={setLiabilities}
                  currencyConfig={currencyConfig}
                  availableCategories={LIABILITY_CATEGORIES}
                />
              )}
            </div>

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
              onSave={() => handleSaveCalculation()}
              onReset={handleReset}
              onPrint={handlePrint}
              isSaving={isSaving}
              saveStatusMessage={saveStatusMessage}
            />
          </div>
        )}

        {/* Gold line items */}
        {activeTab === "gold" && (
          <GoldCalculatorView
            items={goldItems}
            onChange={setGoldItems}
            currencyConfig={currencyConfig}
            onGoToCalculator={() => setActiveTab("calculator")}
          />
        )}

        {/* Yearly Records History */}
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

      {/* Print-only balance sheet (hidden on screen) */}
      <BalanceSheetPrint
        assets={[
          ...assets,
          ...goldItems.map((g) => ({
            ...g,
            name: `${g.name || "Gold item"} (${Number(g.weightGrams) || 0}g)`,
          })),
        ]}
        liabilities={liabilities}
        currencyConfig={currencyConfig}
        year={selectedYear}
        hijriYear={hijriYear}
        nisabStandard={nisabStandard}
        nisabThreshold={nisabThreshold}
        assetTotal={assetTotal}
        liabilityTotal={liabilityTotal}
        netWorth={netWorth}
        zakatDue={zakatDue}
        isEligible={isEligible}
        notes={notes}
        userName={user?.name || user?.email}
      />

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
        onClose={() => {
          setAuthModalOpen(false);
          pendingSave.current = false;
        }}
        onSuccess={(newUser) => {
          setUser(newUser);
          if (pendingSave.current) {
            pendingSave.current = false;
            handleSaveCalculation(newUser);
          } else {
            restoreSavedYear.current = true;
          }
          fetchCalculations();
        }}
      />

      <GoldSilverModal
        isOpen={goldModalOpen}
        onClose={() => setGoldModalOpen(false)}
        currencyConfig={currencyConfig}
        goldPricePerGram={goldPrice / GOLD_PRICE_PURITY} // modal applies karat purity itself, so give it the pure-gold rate
        silverPricePerGram={silverPrice}
        onApplyValue={handleApplyMetalValue}
      />
    </div>
  );
}
