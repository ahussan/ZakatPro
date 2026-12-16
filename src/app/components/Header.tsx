"use client";

import { ShieldCheck, HeartHandshake } from "lucide-react";

export default function Header() {
  return (
    <header className="mb-6 pb-4 border-b border-slate-200">
      <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
        Comprehensive Zakat Calculator
      </h1>

      <p className="mt-1 text-xs sm:text-sm text-slate-500 font-serif italic leading-relaxed">
        &ldquo;Establish prayer and give regular charity (Zakat), and whatever good you put forward for yourselves, you will find it with Allah.&rdquo;
        <span className="ml-1 font-sans text-xs text-amber-700 font-semibold not-italic">
          — Surah Al-Baqarah (2:110)
        </span>
      </p>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          2.5% on Zakatable Net Assets
        </span>
        <span className="inline-flex items-center gap-1">
          <HeartHandshake className="w-3.5 h-3.5 text-amber-600" />
          1 Full Lunar Year (Hawl)
        </span>
      </div>
    </header>
  );
}
