import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUserFromRequest } from "@/lib/auth";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getCurrentUserFromRequest(req);
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const calculation = await prisma.zakatCalculation.findFirst({
      where: {
        id,
        userId: session.userId,
      },
    });

    if (!calculation) {
      return NextResponse.json({ error: "Record not found" }, { status: 404 });
    }

    return NextResponse.json({
      calculation: {
        ...calculation,
        assets: JSON.parse(calculation.assetsJson || "[]"),
        liabilities: JSON.parse(calculation.liabilitiesJson || "[]"),
      },
    });
  } catch (error) {
    console.error("GET calculation by ID error:", error);
    return NextResponse.json({ error: "Failed to fetch record" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  try {
    const session = await getCurrentUserFromRequest(req);
    if (!session || !session.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const existing = await prisma.zakatCalculation.findFirst({
      where: {
        id,
        userId: session.userId,
      },
    });

    if (!existing) {
      return NextResponse.json({ error: "Record not found or already deleted" }, { status: 404 });
    }

    await prisma.zakatCalculation.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Record deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("DELETE calculation error:", error);
    return NextResponse.json({ error: "Failed to delete record" }, { status: 500 });
  }
}
