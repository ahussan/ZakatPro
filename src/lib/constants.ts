import { CurrencyConfig, FinanceItem } from "@/types/zakat";

export const CURRENCIES: Record<string, CurrencyConfig> = {
  USD: { code: "USD", symbol: "$", name: "US Dollar", defaultGoldPrice: 85.0, defaultSilverPrice: 1.05 },
  INR: { code: "INR", symbol: "₹", name: "Indian Rupee", defaultGoldPrice: 7200.0, defaultSilverPrice: 88.0 },
  EUR: { code: "EUR", symbol: "€", name: "Euro", defaultGoldPrice: 78.0, defaultSilverPrice: 0.98 },
  GBP: { code: "GBP", symbol: "£", name: "British Pound", defaultGoldPrice: 66.0, defaultSilverPrice: 0.82 },
  AED: { code: "AED", symbol: "AED", name: "UAE Dirham", defaultGoldPrice: 312.0, defaultSilverPrice: 3.85 },
  SAR: { code: "SAR", symbol: "SAR", name: "Saudi Riyal", defaultGoldPrice: 318.0, defaultSilverPrice: 3.94 },
  CAD: { code: "CAD", symbol: "CA$", name: "Canadian Dollar", defaultGoldPrice: 115.0, defaultSilverPrice: 1.45 },
  AUD: { code: "AUD", symbol: "AU$", name: "Australian Dollar", defaultGoldPrice: 130.0, defaultSilverPrice: 1.62 },
  PKR: { code: "PKR", symbol: "₨", name: "Pakistani Rupee", defaultGoldPrice: 23500.0, defaultSilverPrice: 295.0 },
  BDT: { code: "BDT", symbol: "৳", name: "Bangladeshi Taka", defaultGoldPrice: 10200.0, defaultSilverPrice: 125.0 },
  MYR: { code: "MYR", symbol: "RM", name: "Malaysian Ringgit", defaultGoldPrice: 380.0, defaultSilverPrice: 4.8 },
  SGD: { code: "SGD", symbol: "S$", name: "Singapore Dollar", defaultGoldPrice: 114.0, defaultSilverPrice: 1.4 },
  IDR: { code: "IDR", symbol: "Rp", name: "Indonesian Rupiah", defaultGoldPrice: 1350000.0, defaultSilverPrice: 16800.0 },
  TRY: { code: "TRY", symbol: "₺", name: "Turkish Lira", defaultGoldPrice: 2900.0, defaultSilverPrice: 36.0 },
  QAR: { code: "QAR", symbol: "QR", name: "Qatari Riyal", defaultGoldPrice: 310.0, defaultSilverPrice: 3.8 },
  KWD: { code: "KWD", symbol: "KD", name: "Kuwaiti Dinar", defaultGoldPrice: 26.2, defaultSilverPrice: 0.32 },
};

export const SILVER_NISAB_GRAMS = 595; // 595 grams of silver
export const GOLD_NISAB_GRAMS = 85;   // 85 grams of gold

export const DEFAULT_ASSETS: FinanceItem[] = [
  { id: "ast-1", name: "Cash in Hand & Wallets", amount: 0, category: "Cash & Bank" },
  { id: "ast-2", name: "Checking & Savings Bank Accounts", amount: 0, category: "Cash & Bank" },
  { id: "ast-3", name: "Gold & Gold Jewelry (Zakatable value)", amount: 0, category: "Precious Metals" },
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
