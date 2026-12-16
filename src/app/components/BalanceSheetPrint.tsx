"use client";

import { CurrencyConfig, FinanceItem, NisabStandard } from "@/types/zakat";

interface BalanceSheetPrintProps {
  assets: FinanceItem[];
  liabilities: FinanceItem[];
  currencyConfig: CurrencyConfig;
  year: number;
  hijriYear: number;
  nisabStandard: NisabStandard;
  nisabThreshold: number;
  assetTotal: number;
  liabilityTotal: number;
  netWorth: number;
  zakatDue: number;
  isEligible: boolean;
  notes: string;
  userName?: string | null;
}

export default function BalanceSheetPrint({
  assets,
  liabilities,
  currencyConfig,
  year,
  hijriYear,
  nisabStandard,
  nisabThreshold,
  assetTotal,
  liabilityTotal,
  netWorth,
  zakatDue,
  isEligible,
  notes,
  userName,
}: BalanceSheetPrintProps) {
  const fmt = (n: number) =>
    `${currencyConfig.symbol} ${n.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const assetRows = assets.filter((i) => (Number(i.amount) || 0) > 0);
  const liabilityRows = liabilities.filter((i) => (Number(i.amount) || 0) > 0);
  const rowCount = Math.max(assetRows.length, liabilityRows.length, 1);
  const rows = Array.from({ length: rowCount }, (_, i) => ({
    asset: assetRows[i],
    liability: liabilityRows[i],
  }));

  const cell = "px-2 py-1 border-b border-slate-300 align-top";
  const head = "px-2 py-1.5 text-left font-bold border-y-2 border-black bg-slate-100";

  return (
    <section className="hidden print:block text-black text-[11pt] leading-snug">
      <header className="text-center border-b-2 border-black pb-3 mb-4">
        <h1 className="text-xl font-bold">Zakat Balance Sheet</h1>
        <p className="text-sm">
          Year {year} (Hijri {hijriYear} AH) &middot; Currency: {currencyConfig.code}
        </p>
        <p className="text-xs text-slate-600">
          {userName ? `Prepared for ${userName} · ` : ""}Printed on {new Date().toLocaleDateString()}
        </p>
      </header>

      <table className="w-full border-collapse text-sm table-fixed">
        <colgroup>
          <col className="w-[30%]" />
          <col className="w-[20%]" />
          <col className="w-[30%]" />
          <col className="w-[20%]" />
        </colgroup>
        <thead>
          <tr>
            <th className={head}>Zakatable Assets</th>
            <th className={`${head} text-right`}>Amount</th>
            <th className={`${head} border-l border-slate-400`}>Deductible Liabilities</th>
            <th className={`${head} text-right`}>Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="break-inside-avoid">
              <td className={cell}>
                {row.asset?.name}
                {row.asset?.category && (
                  <span className="block text-[9pt] text-slate-500">{row.asset.category}</span>
                )}
              </td>
              <td className={`${cell} text-right`}>{row.asset ? fmt(Number(row.asset.amount)) : ""}</td>
              <td className={`${cell} border-l border-slate-400`}>
                {row.liability?.name}
                {row.liability?.category && (
                  <span className="block text-[9pt] text-slate-500">{row.liability.category}</span>
                )}
              </td>
              <td className={`${cell} text-right`}>
                {row.liability ? fmt(Number(row.liability.amount)) : ""}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="font-bold border-y-2 border-black">
            <td className="px-2 py-1.5">Total Assets</td>
            <td className="px-2 py-1.5 text-right">{fmt(assetTotal)}</td>
            <td className="px-2 py-1.5 border-l border-slate-400">Total Liabilities</td>
            <td className="px-2 py-1.5 text-right">{fmt(liabilityTotal)}</td>
          </tr>
        </tfoot>
      </table>

      <table className="w-full max-w-md ml-auto mt-6 border-collapse text-sm break-inside-avoid">
        <tbody>
          <tr>
            <td className="px-2 py-1">Net Zakatable Wealth (Assets − Liabilities)</td>
            <td className="px-2 py-1 text-right font-semibold">{fmt(netWorth)}</td>
          </tr>
          <tr>
            <td className="px-2 py-1">
              Nisab Threshold ({nisabStandard === "SILVER" ? "Silver, 595g" : "Gold, 85g"})
            </td>
            <td className="px-2 py-1 text-right">{fmt(nisabThreshold)}</td>
          </tr>
          <tr>
            <td className="px-2 py-1">Zakat Eligible</td>
            <td className="px-2 py-1 text-right">{isEligible ? "Yes" : "No"}</td>
          </tr>
          <tr className="font-bold text-base border-y-2 border-black">
            <td className="px-2 py-2">Zakat Due (2.5%)</td>
            <td className="px-2 py-2 text-right">{fmt(zakatDue)}</td>
          </tr>
        </tbody>
      </table>

      {notes.trim() && (
        <div className="mt-6 text-sm break-inside-avoid">
          <p className="font-bold">Notes</p>
          <p className="whitespace-pre-wrap">{notes}</p>
        </div>
      )}
    </section>
  );
}
