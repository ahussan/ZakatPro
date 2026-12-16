export interface FinanceItem {
  id: string;
  name: string;
  amount: number;
  category?: string;
  weightGrams?: number; // set only for items created in the Gold tab
  notes?: string;
}

export type NisabStandard = "SILVER" | "GOLD";

export interface NisabConfig {
  standard: NisabStandard;
  silverPricePerGram: number; // in chosen currency
  goldPricePerGram: number;   // in chosen currency
  customThreshold?: number;
}

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  defaultGoldPrice: number;
  defaultSilverPrice: number;
}

export interface SavedCalculation {
  id: string;
  userId: string;
  year: number;
  hijriYear?: number | null;
  currency: string;
  nisabStandard: string;
  goldPrice?: number | null;
  silverPrice?: number | null;
  nisabThreshold: number;
  isZakatEligible: boolean;
  assetTotal: number;
  liabilityTotal: number;
  netWorth: number;
  zakatDue: number;
  assets: FinanceItem[];
  liabilities: FinanceItem[];
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LiveMetalPrices {
  updatedAt: string; // ISO timestamp of the quote
  usdPerGram: { gold: number; silver: number };
  rates: Record<string, number>; // USD -> currency code
}

export interface UserSession {
  id: string;
  email: string;
  name?: string | null;
  createdAt?: string;
}
