export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db/mongoose";
import RewardBalance from "@/lib/models/RewardBalance";
import RewardTransaction from "@/lib/models/RewardTransaction";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const userId = (session.user as { id: string }).id;
  await connectDB();

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") ?? "1");
  const limit = 20;

  const [balance, transactions, total] = await Promise.all([
    RewardBalance.findOne({ userId }).lean(),
    RewardTransaction.find({ userId }).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    RewardTransaction.countDocuments({ userId }),
  ]);

  return NextResponse.json({ balance, transactions, total, page, pages: Math.ceil(total / limit) });
}
