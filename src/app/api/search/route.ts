export const dynamic = "force-dynamic";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import Product from "@/lib/models/Product";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q")?.trim();
    const category = searchParams.get("category");
    const brand = searchParams.get("brand");
    const merchant = searchParams.get("merchant");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const sort = searchParams.get("sort") ?? "relevance";
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = Math.min(parseInt(searchParams.get("limit") ?? "24"), 100);

    const query: Record<string, unknown> = { status: "active", isHidden: false };

    if (q) {
      query.$text = { $search: q };
    }
    if (category) query.category = category;
    if (brand) query.brand = { $regex: brand, $options: "i" };
    if (merchant) query.merchantName = { $regex: merchant, $options: "i" };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) (query.price as Record<string, number>).$gte = parseFloat(minPrice);
      if (maxPrice) (query.price as Record<string, number>).$lte = parseFloat(maxPrice);
    }

    const [products, total] = await Promise.all([
      (q
        ? Product.find(query, { score: { $meta: "textScore" } }).sort(
            sort === "relevance" ? { score: { $meta: "textScore" } } :
            sort === "price_asc" ? { price: 1 } :
            sort === "price_desc" ? { price: -1 } :
            sort === "discount" ? { discountPercent: -1 } :
            { createdAt: -1 }
          )
        : Product.find(query).sort(
            sort === "price_asc" ? { price: 1 } :
            sort === "price_desc" ? { price: -1 } :
            sort === "discount" ? { discountPercent: -1 } :
            { createdAt: -1 }
          )
      ).skip((page - 1) * limit).limit(limit).lean(),
      Product.countDocuments(query),
    ]);

    return NextResponse.json({ products, total, page, pages: Math.ceil(total / limit), query: q });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
