/**
 * Awin Product Feed Adapter
 * STATUS: PENDING — Requires approved Awin publisher account and API credentials.
 * Docs: https://wiki.awin.com/index.php/Product_Feeds
 */

import { BaseFeedAdapter, FeedSyncResult } from "./base.adapter";
import { IProduct } from "@/types";
import { connectDB } from "@/lib/db/mongoose";
import Product from "@/lib/models/Product";
import FeedSyncLog from "@/lib/models/FeedSyncLog";

const AWIN_API_KEY = process.env.AWIN_API_KEY;
const AWIN_PUBLISHER_ID = process.env.AWIN_PUBLISHER_ID;

export class AwinAdapter extends BaseFeedAdapter {
  readonly networkSlug = "awin";
  readonly networkName = "Awin";
  readonly status: "active" | "pending" | "disabled" = "pending";

  async sync(): Promise<FeedSyncResult> {
    const result: FeedSyncResult = {
      productsProcessed: 0, productsAdded: 0,
      productsUpdated: 0, productsDeactivated: 0, errors: [],
    };

    if (this.status !== "active") {
      result.errors.push("Awin adapter is PENDING — credentials not configured.");
      return result;
    }

    if (!AWIN_API_KEY || AWIN_API_KEY === "PENDING") {
      result.errors.push("AWIN_API_KEY not configured.");
      return result;
    }

    await connectDB();
    const log = await FeedSyncLog.create({ network: this.networkSlug, startedAt: new Date(), status: "running" });

    try {
      // Awin product feeds are accessed per-advertiser via approved relationships.
      // After joining individual advertiser programs, feeds are available at:
      // https://productdata.awin.com/datafeed/download/apikey/{AWIN_API_KEY}/...
      // Implementation will vary by advertiser feed format (CSV/XML/JSON).
      result.errors.push("Awin feed sync not yet implemented — configure advertiser feed URLs after approval.");
      await FeedSyncLog.updateOne({ _id: log._id }, { $set: { finishedAt: new Date(), status: "failed", errors: result.errors } });
    } catch (err) {
      result.errors.push(String(err));
      await FeedSyncLog.updateOne({ _id: log._id }, { $set: { finishedAt: new Date(), status: "failed", errors: result.errors } });
    }

    void AWIN_PUBLISHER_ID; // suppress unused warning until implemented

    return result;
  }

  protected normalizeProduct(raw: Record<string, unknown>): Partial<IProduct> | null {
    // Awin CSV/XML feed field mapping — implement per advertiser feed spec
    const id = String(raw["aw_product_id"] ?? raw["product_id"] ?? "");
    const title = String(raw["product_name"] ?? "").trim();
    const affiliateUrl = String(raw["aw_deep_link"] ?? "").trim();

    if (!id || !title || !affiliateUrl) return null;

    const price = this.sanitizePrice(raw["search_price"] ?? raw["display_price"]);
    if (price === null) return null;

    const originalPrice = this.sanitizePrice(raw["rrp_price"]) ?? undefined;
    const discountPercent = this.calculateDiscount(price, originalPrice);

    return {
      externalId: id, sourceNetwork: "awin",
      merchantId: String(raw["merchant_id"] ?? ""),
      merchantName: String(raw["merchant_name"] ?? ""),
      title, description: String(raw["description"] ?? raw["short_description"] ?? ""),
      images: raw["aw_image_url"] ? [String(raw["aw_image_url"])] : [],
      brand: String(raw["brand_name"] ?? ""),
      category: String(raw["merchant_category"] ?? "General"),
      price, originalPrice, currency: "USD", discountPercent,
      availability: raw["in_stock"] === "1" ? "in_stock" : "unknown",
      productUrl: String(raw["merchant_deep_link"] ?? affiliateUrl),
      affiliateUrl, status: "active",
    };
  }
}
