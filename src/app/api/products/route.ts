export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import Product from "@/lib/models/Product";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const sort = searchParams.get("sort") ?? "newest";
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "24"), 100);

    const query: Record<string, unknown> = { status: "active", isHidden: false };
    if (category) query.category = category;
    if (featured === "true") query.isFeatured = true;

    const sortMap: Record<string, [string, 1 | -1][]> = {
      newest: [["createdAt", -1]],
      price_asc: [["price", 1]],
      price_desc: [["price", -1]],
      discount: [["discountPercent", -1]],
    };

    const [products, total] = await Promise.all([
      Product.find(query)
        .sort(sortMap[sort] ?? [["createdAt", -1]])
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Product.countDocuments(query),
    ]);

    return NextResponse.json({ products, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}
