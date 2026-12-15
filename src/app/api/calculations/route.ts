import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    const session = await getCurrentUserFromRequest(req);
    if (!session || !session.userId) {
      return NextResponse.json(
        { error: "Authentication required to view saved calculations." },
        { status: 401 }
      );
    }

    const calculations = await prisma.zakatCalculation.findMany({
      where: { userId: session.userId },
      orderBy: { year: "desc" },
    });

    // Parse JSON fields for clean consumption
    const parsed = calculations.map((calc) => ({
      ...calc,
      assets: JSON.parse(calc.assetsJson || "[]"),
      liabilities: JSON.parse(calc.liabilitiesJson || "[]"),
    }));

    return NextResponse.json({ calculations: parsed }, { status: 200 });
  } catch (error) {
    console.error("GET calculations error:", error);
    return NextResponse.json(
      { error: "Failed to retrieve calculations." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getCurrentUserFromRequest(req);
    if (!session || !session.userId) {
      return NextResponse.json(
        { error: "Please sign in to save your yearly Zakat calculation." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      year,
      hijriYear,
      currency = "USD",
      nisabStandard = "SILVER",
      goldPrice = 0,
      silverPrice = 0,
      nisabThreshold = 0,
      isZakatEligible = false,
      assetTotal = 0,
      liabilityTotal = 0,
      netWorth = 0,
      zakatDue = 0,
      assets = [],
      liabilities = [],
      notes = "",
    } = body;

    const parsedYear = Number(year);
    if (!parsedYear || isNaN(parsedYear) || parsedYear < 1900 || parsedYear > 2100) {
      return NextResponse.json(
        { error: "Please provide a valid calculation year (e.g. 2026)." },
        { status: 400 }
      );
    }

    const assetsJson = JSON.stringify(Array.isArray(assets) ? assets : []);
    const liabilitiesJson = JSON.stringify(Array.isArray(liabilities) ? liabilities : []);

    // Upsert so if a calculation for that year exists, it updates cleanly; otherwise creates new
    const calculation = await prisma.zakatCalculation.upsert({
      where: {
        userId_year: {
          userId: session.userId,
          year: parsedYear,
        },
      },
      update: {
        hijriYear: hijriYear ? Number(hijriYear) : null,
        currency: String(currency),
        nisabStandard: String(nisabStandard),
        goldPrice: Number(goldPrice) || 0,
        silverPrice: Number(silverPrice) || 0,
        nisabThreshold: Number(nisabThreshold) || 0,
        isZakatEligible: Boolean(isZakatEligible),
        assetTotal: Number(assetTotal) || 0,
        liabilityTotal: Number(liabilityTotal) || 0,
        netWorth: Number(netWorth) || 0,
        zakatDue: Number(zakatDue) || 0,
        assetsJson,
        liabilitiesJson,
        notes: notes ? String(notes) : null,
      },
      create: {
        userId: session.userId,
        year: parsedYear,
        hijriYear: hijriYear ? Number(hijriYear) : null,
        currency: String(currency),
        nisabStandard: String(nisabStandard),
        goldPrice: Number(goldPrice) || 0,
        silverPrice: Number(silverPrice) || 0,
        nisabThreshold: Number(nisabThreshold) || 0,
        isZakatEligible: Boolean(isZakatEligible),
        assetTotal: Number(assetTotal) || 0,
        liabilityTotal: Number(liabilityTotal) || 0,
        netWorth: Number(netWorth) || 0,
        zakatDue: Number(zakatDue) || 0,
        assetsJson,
        liabilitiesJson,
        notes: notes ? String(notes) : null,
      },
    });

    return NextResponse.json(
      {
        message: `Zakat calculation for year ${parsedYear} saved successfully.`,
        calculation: {
          ...calculation,
          assets: JSON.parse(calculation.assetsJson),
          liabilities: JSON.parse(calculation.liabilitiesJson),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST calculation error:", error);
    return NextResponse.json(
      { error: "Failed to save calculation. Please check database configuration." },
      { status: 500 }
    );
  }
}
