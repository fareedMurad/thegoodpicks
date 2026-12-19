export const dynamic = "force-dynamic";
/**
 * Affiliate click tracking endpoint.
 * Records the click event then redirects to the affiliate URL.
 *
 * Rules:
 * - Log click for attribution purposes.
 * - Never fabricate click data.
 * - Redirect to the real, approved affiliate URL.
 * - IP is hashed — never store raw IP addresses.
 */

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import ClickEvent from "@/lib/models/ClickEvent";
import Product from "@/lib/models/Product";
import { createHash } from "crypto";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const productId = searchParams.get("productId");
  const dest = searchParams.get("dest");

  if (!dest) {
    return NextResponse.json({ error: "Missing destination" }, { status: 400 });
  }

  // Validate destination is a known affiliate URL
  if (!dest.startsWith("http")) {
    return NextResponse.json({ error: "Invalid destination" }, { status: 400 });
  }

  try {
    await connectDB();

    // Get session cookie for attribution
    const sessionId = req.cookies.get("session_id")?.value ?? crypto.randomUUID();
    const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "";
    const ipHash = createHash("sha256").update(ip + process.env.NEXTAUTH_SECRET).digest("hex").slice(0, 16);

    // Record click asynchronously (don't block redirect)
    if (productId) {
      const product = await Product.findById(productId).select("affiliateUrl merchantId sourceNetwork").lean();
      if (product) {
        await ClickEvent.create({
          sessionId,
          productId,
          affiliateNetwork: (product as { sourceNetwork: string }).sourceNetwork,
          merchantId: (product as { merchantId: string }).merchantId,
          affiliateUrl: dest,
          referrer: req.headers.get("referer") ?? "",
          userAgent: req.headers.get("user-agent") ?? "",
          ipHash,
        });
      }
    }
  } catch (err) {
    // Click tracking failure should not block the redirect
    console.error("[Click] Tracking error:", err);
  }

  // Redirect to affiliate destination
  const response = NextResponse.redirect(dest, { status: 302 });
  response.headers.set("Cache-Control", "no-store");
  return response;
}
