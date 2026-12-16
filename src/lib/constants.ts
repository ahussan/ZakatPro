import { CurrencyConfig, FinanceItem } from "@/types/zakat";

export const CURRENCIES: Record<string, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", defaultGoldPrice: 85.0, defaultSilverPrice: 1.05 },
  BDT: { code: "BDT", symbol: "৳", name: "Bangladeshi Taka", defaultGoldPrice: 10200.0, defaultSilverPrice: 125.0 },
};

export const SILVER_NISAB_GRAMS = 595; // 595 grams of silver
export const GOLD_NISAB_GRAMS = 85;   // 85 grams of gold
// The gold price field is per gram of 22K gold; 22K is 22/24 pure gold
export const GOLD_PRICE_PURITY = 22 / 24;

export const DEFAULT_ASSETS: FinanceItem[] = [
  { id: "ast-1", name: "Cash in Hand & Wallets", amount: 0, category: "Cash & Bank" },
  { id: "ast-2", name: "Checking & Savings Bank Accounts", amount: 0, category: "Cash & Bank" },
  { id: "ast-4", name: "Silver & Silverware", amount: 0, category: "Precious Metals" },
  { id: "ast-5", name: "Stocks, Shares & Mutual Funds", amount: 0, category: "Investments" },
  { id: "ast-6", name: "Cryptocurrency & Digital Assets", amount: 0, category: "Investments" },
  { id: "ast-7", name: "Business Inventory (Wholesale value)", amount: 0, category: "Business" },
  { id: "ast-8", name: "Loans Receivable / Good Debts Owed to You", amount: 0, category: "Receivables" },
  { id: "ast-9", name: "Accessible Retirement / Pension Funds", amount: 0, category: "Other Assets" },
];

export const DEFAULT_LIABILITIES: FinanceItem[] = [
  { id: "lia-1", name: "Credit Card Balances (Due Immediately)", amount: 0, category: "Short-term Debts" },
  { id: "lia-2", name: "Utility Bills, Rent & Living Expenses (Due Now)", amount: 0, category: "Bills & Living" },
  { id: "lia-3", name: "Monthly Mortgage Installment (Current Due)", amount: 0, category: "Loans Due Now" },
  { id: "lia-4", name: "Personal / Commercial Debt (Due this month)", amount: 0, category: "Short-term Debts" },
  { id: "lia-5", name: "Outstanding Business Invoices / Accounts Payable", amount: 0, category: "Business Debts" },
];

export const ASSET_CATEGORIES = [
  "Cash & Bank",
  "Precious Metals",
  "Investments",
  "Business",
  "Receivables",
  "Real Estate for Sale",
  "Other Assets",
];

export const LIABILITY_CATEGORIES = [
  "Short-term Debts",
  "Bills & Living",
  "Loans Due Now",
  "Business Debts",
  "Other Liabilities",
];
