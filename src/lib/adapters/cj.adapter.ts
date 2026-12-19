/**
 * CJ Affiliate (Commission Junction) Feed Adapter
 * STATUS: PENDING — Requires approved CJ publisher account and API credentials.
 * Docs: https://developers.cj.com/docs/product-search-api
 */

import { BaseFeedAdapter, FeedSyncResult } from "./base.adapter";
import { IProduct } from "@/types";
import { connectDB } from "@/lib/db/mongoose";
import Product from "@/lib/models/Product";
import FeedSyncLog from "@/lib/models/FeedSyncLog";

const CJ_API_KEY = process.env.CJ_API_KEY;
const CJ_WEBSITE_ID = process.env.CJ_WEBSITE_ID;
const CJ_API_BASE = "https://product-search.api.cj.com/v2/product-search";

export class CJAdapter extends BaseFeedAdapter {
  readonly networkSlug = "cj";
  readonly networkName = "CJ Affiliate";
  readonly status: "active" | "pending" | "disabled" = "pending";

  async sync(): Promise<FeedSyncResult> {
    const result: FeedSyncResult = {
      productsProcessed: 0, productsAdded: 0,
      productsUpdated: 0, productsDeactivated: 0, errors: [],
    };

    if (this.status !== "active") {
      result.errors.push("CJ adapter is PENDING — credentials not configured.");
      return result;
    }

    if (!CJ_API_KEY || CJ_API_KEY === "PENDING" || !CJ_WEBSITE_ID || CJ_WEBSITE_ID === "PENDING") {
      result.errors.push("CJ_API_KEY or CJ_WEBSITE_ID not configured.");
      return result;
    }

    await connectDB();
    const log = await FeedSyncLog.create({ network: this.networkSlug, startedAt: new Date(), status: "running" });

    try {
      let page = 1;
      let hasMore = true;

      while (hasMore) {
        const url = new URL(CJ_API_BASE);
        url.searchParams.set("website-id", CJ_WEBSITE_ID!);
        url.searchParams.set("advertiser-ids", "joined");
        url.searchParams.set("records-per-page", "100");
        url.searchParams.set("page-number", String(page));

        const resp = await fetch(url.toString(), {
          headers: { Authorization: `Bearer ${CJ_API_KEY}` },
        });

        if (!resp.ok) throw new Error(`CJ API error: ${resp.status} ${resp.statusText}`);

        const data = await resp.json();
        const products = data?.products?.product ?? [];

        if (!Array.isArray(products) || products.length === 0) { hasMore = false; break; }

        for (const raw of products) {
          result.productsProcessed++;
          const normalized = this.normalizeProduct(raw);
          if (!normalized) continue;

          try {
            const existing = await Product.findOne({ sourceNetwork: "cj", externalId: normalized.externalId });
            if (existing) {
              await Product.updateOne({ _id: existing._id }, { $set: { ...normalized, feedUpdatedAt: new Date() } });
              result.productsUpdated++;
            } else {
              await Product.create({ ...normalized, feedUpdatedAt: new Date() });
              result.productsAdded++;
            }
          } catch (err) {
            result.errors.push(`Product ${normalized.externalId}: ${String(err)}`);
          }
        }

        page++;
        if (products.length < 100) hasMore = false;
        await new Promise((r) => setTimeout(r, 300));
      }

      await FeedSyncLog.updateOne({ _id: log._id }, {
        $set: { finishedAt: new Date(), status: result.errors.length === 0 ? "success" : "partial", ...result },
      });
    } catch (err) {
      result.errors.push(String(err));
      await FeedSyncLog.updateOne({ _id: log._id }, { $set: { finishedAt: new Date(), status: "failed", errors: result.errors } });
    }

    return result;
  }

  protected normalizeProduct(raw: Record<string, unknown>): Partial<IProduct> | null {
    const sku = String(raw["sku"] ?? raw["id"] ?? "");
    const title = String(raw["name"] ?? raw["title"] ?? "").trim();
    const affiliateUrl = String(raw["buy-url"] ?? raw["link"] ?? "").trim();

    if (!sku || !title || !affiliateUrl) return null;

    const price = this.sanitizePrice(raw["price"] ?? raw["sale-price"]);
    if (price === null) return null;

    const originalPrice = this.sanitizePrice(raw["retail-price"]) ?? undefined;
    const discountPercent = this.calculateDiscount(price, originalPrice);

    return {
      externalId: sku, sourceNetwork: "cj",
      merchantId: String(raw["advertiser-id"] ?? ""),
      merchantName: String(raw["advertiser-name"] ?? ""),
      title, description: String(raw["description"] ?? raw["long-description"] ?? ""),
      images: raw["image-url"] ? [String(raw["image-url"])] : [],
      brand: String(raw["brand"] ?? raw["manufacturer"] ?? ""),
      category: String(raw["category"] ?? "General"),
      price, originalPrice, currency: "USD", discountPercent,
      availability: raw["in-stock"] === "true" ? "in_stock" : "unknown",
      productUrl: String(raw["catalog-link"] ?? affiliateUrl),
      affiliateUrl, status: "active",
    };
  }
}
