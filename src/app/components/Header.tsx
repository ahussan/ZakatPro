"use client";

import { Sparkles, ShieldCheck, HeartHandshake } from "lucide-react";

export default function Header() {
  return (
    <header className="relative text-center py-6 sm:py-8 px-4 mb-6 rounded-2xl bg-gradient-to-b from-emerald-900 via-emerald-800 to-teal-900 text-white shadow-lg overflow-hidden border border-emerald-700/50">
      {/* Decorative background stars / glow */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-500/30 text-emerald-200 text-xs font-medium tracking-wide">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          The Third Pillar of Islam (الزكاة)
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
          Comprehensive Zakat Calculator
        </h1>

        <p className="text-xs sm:text-sm text-emerald-100/90 font-serif italic max-w-xl mx-auto leading-relaxed">
          &ldquo;Establish prayer and give regular charity (Zakat), and whatever good you put forward for yourselves, you will find it with Allah.&rdquo;
          <span className="block mt-1 font-sans text-xs text-amber-200 font-semibold not-italic">
            — Surah Al-Baqarah (2:110)
          </span>
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-emerald-200/80">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            2.5% on Zakatable Net Assets
          </span>
          <span className="inline-flex items-center gap-1">
            <HeartHandshake className="w-3.5 h-3.5 text-amber-300" />
            1 Full Lunar Year (Hawl)
          </span>
        </div>
      </div>
    </header>
  );
}
