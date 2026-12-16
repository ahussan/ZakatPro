import { NextResponse } from "next/server";
import { CURRENCIES } from "@/lib/constants";

// Run per request, but the upstream fetches below are cached for 24h by Next's data cache.
export const dynamic = "force-dynamic";

const ONE_DAY_SECONDS = 60 * 60 * 24;
const GRAMS_PER_TROY_OUNCE = 31.1034768;

interface SpotPrice {
  price: number; // USD per troy ounce
  updatedAt: string;
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate: ONE_DAY_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`${url} responded ${res.status}`);
  return res.json() as Promise<T>;
}

export async function GET() {
  try {
    const [gold, silver, fx] = await Promise.all([
      fetchJson<SpotPrice>("https://api.gold-api.com/price/XAU"),
      fetchJson<SpotPrice>("https://api.gold-api.com/price/XAG"),
      fetchJson<{ rates: Record<string, number> }>("https://open.er-api.com/v6/latest/USD"),
    ]);

    if (!(gold.price > 0) || !(silver.price > 0)) {
      throw new Error("Invalid metal prices received");
    }

    const rates: Record<string, number> = {};
    for (const code of Object.keys(CURRENCIES)) {
      const rate = fx.rates?.[code];
      if (typeof rate === "number" && rate > 0) rates[code] = rate;
    }

    // Report the older of the two quote timestamps
    const updatedAt = new Date(
      Math.min(new Date(gold.updatedAt).getTime(), new Date(silver.updatedAt).getTime())
    ).toISOString();

    return NextResponse.json({
      updatedAt,
      usdPerGram: {
        gold: gold.price / GRAMS_PER_TROY_OUNCE,
        silver: silver.price / GRAMS_PER_TROY_OUNCE,
      },
      rates,
    });
  } catch (error) {
    console.error("Metal prices fetch error:", error);
    return NextResponse.json({ error: "Live metal prices unavailable." }, { status: 502 });
  }
}
