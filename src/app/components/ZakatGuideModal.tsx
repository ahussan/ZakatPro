"use client";

import { BookOpen, CheckCircle2, XCircle, Users, Scale } from "lucide-react";

export default function ZakatGuideModal() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Overview Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-md">
        <div className="flex items-center gap-2.5 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
          <BookOpen className="w-4 h-4" />
          Islamic Jurisprudence (Fiqh of Zakat)
        </div>
        <h2 className="text-xl sm:text-3xl font-extrabold">
          Essential Rules & Conditions of Zakat
        </h2>
        <p className="text-xs sm:text-sm text-emerald-100/90 mt-2 max-w-2xl leading-relaxed">
          Zakat is one of the five fundamental pillars of Islam. It is an obligatory annual due (2.5%) paid by qualifying adult Muslims whose net wealth equals or exceeds the Nisab threshold for a full lunar year (Hawl).
        </p>
      </div>

      {/* 3 Core Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
            1
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Hawl (One Lunar Year)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Assets must have been in your possession over the course of one Islamic lunar year (~354 days). Fluctuations during the year are permissible as long as wealth remained above Nisab at the start and end date.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
            2
          </div>
          <h3 className="font-bold text-slate-900 text-sm">Nisab Threshold</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            The minimum benchmark of wealth: either <strong>595 grams of pure Silver</strong> (Scholarly recommended for maximum charitable benefit) or <strong>85 grams of pure Gold</strong>.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-2">
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold">
            3
          </div>
          <h3 className="font-bold text-slate-900 text-sm">2.5% Rate (1/40th)</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Calculated as 2.5% on net zakatable assets (Total Zakatable Assets minus immediately due short-term debts and monthly living obligations).
          </p>
        </div>
      </div>

      {/* What is Zakatable vs Exempt */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-emerald-100 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Zakatable Assets (Include)
          </div>
          <ul className="text-xs text-slate-600 space-y-2">
            <li className="flex items-start gap-1.5">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>Cash & Bank:</strong> Cash in hand, savings, checking, digital balances.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>Gold & Silver:</strong> Gold bars, coins, bullion, and jewelry (excess/investment).</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>Stocks & Equities:</strong> Market value of trading shares or zakatable assets portion of long-term investments.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>Business Inventory:</strong> Goods, merchandise, and stock intended for sale at wholesale market value.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>Receivables:</strong> Good debts owed to you that are expected to be repaid.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-emerald-500 font-bold">✓</span>
              <span><strong>HSA Balance:</strong> Cash and invested balance in your Health Savings Account. It is owned by you and carries over year to year.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
            <XCircle className="w-5 h-5 text-slate-400" />
            Exempt Assets (Do NOT Include)
          </div>
          <ul className="text-xs text-slate-600 space-y-2">
            <li className="flex items-start gap-1.5">
              <span className="text-slate-400 font-bold">✗</span>
              <span><strong>Primary Residence:</strong> The house or apartment you live in.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-slate-400 font-bold">✗</span>
              <span><strong>Personal Vehicle:</strong> Car or transportation for everyday use.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-slate-400 font-bold">✗</span>
              <span><strong>Personal Belongings:</strong> Furniture, clothing, tools, household items.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-slate-400 font-bold">✗</span>
              <span><strong>Fixed Business Assets:</strong> Machinery, office buildings, factory equipment (not for resale).</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-slate-400 font-bold">✗</span>
              <span><strong>Long-term Mortgage Non-Current:</strong> Outstanding principal not due this month/year.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-slate-400 font-bold">✗</span>
              <span><strong>FSA Balance:</strong> Flexible Spending Account funds are earmarked for medical expenses, controlled by the employer plan, and may be forfeited if unused, so they are not fully owned.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Debatable Assets */}
      <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
          <Scale className="w-5 h-5 text-amber-600" />
          Scholarly Differences (Debatable)
        </div>
        <p className="text-xs text-slate-500">
          Scholars differ on these. Follow your own scholar&apos;s guidance.
        </p>
        <ul className="text-xs text-slate-600 space-y-2">
          <li className="flex items-start gap-1.5">
            <span className="text-amber-500 font-bold">?</span>
            <span>
              <strong>401(k) Balance:</strong> Many scholars include the vested balance you can access, and allow deducting the estimated early-withdrawal penalty and income tax. Others hold that Zakat is not due until the funds are actually accessible.
            </span>
          </li>
        </ul>
      </div>

      {/* 8 Categories of Recipients */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
          <Users className="w-5 h-5 text-emerald-600" />
          The 8 Eligible Recipients of Zakat (Surah At-Tawbah 9:60)
        </div>
        <p className="text-xs text-slate-500">
          &ldquo;Zakat expenditures are only for the poor, for the needy, for those employed to collect it, for bringing hearts together, for freeing captives, for those in debt, for the cause of Allah, and for the [stranded] traveler...&rdquo;
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">1. Al-Fuqara</span>
            <span className="text-[11px] text-slate-500">The destitute poor</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">2. Al-Masakin</span>
            <span className="text-[11px] text-slate-500">The needy in hardship</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">3. Al-Amilina</span>
            <span className="text-[11px] text-slate-500">Zakat administrators</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">4. Al-Mu&apos;allafah</span>
            <span className="text-[11px] text-slate-500">Reconciled hearts</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">5. Fir-Riqab</span>
            <span className="text-[11px] text-slate-500">Freeing captives</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">6. Al-Gharimin</span>
            <span className="text-[11px] text-slate-500">Overburdened debtors</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">7. Fi Sabilillah</span>
            <span className="text-[11px] text-slate-500">In the cause of Allah</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800 block">8. Ibnus-Sabil</span>
            <span className="text-[11px] text-slate-500">Stranded travelers</span>
          </div>
        </div>
      </div>
    </div>
  );
}
