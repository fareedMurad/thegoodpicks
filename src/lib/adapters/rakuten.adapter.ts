/**
 * Rakuten Advertising Feed Adapter
 * STATUS: PENDING — Requires approved Rakuten publisher account.
 * Docs: https://rakutenadvertising.com/technology/publisher-tools/
 */

import { BaseFeedAdapter, FeedSyncResult } from "./base.adapter";
import { IProduct } from "@/types";

export class RakutenAdapter extends BaseFeedAdapter {
  readonly networkSlug = "rakuten";
  readonly networkName = "Rakuten Advertising";
  readonly status: "active" | "pending" | "disabled" = "pending";

  async sync(): Promise<FeedSyncResult> {
    return {
      productsProcessed: 0, productsAdded: 0,
      productsUpdated: 0, productsDeactivated: 0,
      errors: ["Rakuten adapter is PENDING — configure credentials after account approval."],
    };
  }

  protected normalizeProduct(raw: Record<string, unknown>): Partial<IProduct> | null {
    const id = String(raw["productId"] ?? "");
    const title = String(raw["productName"] ?? "").trim();
    const affiliateUrl = String(raw["linkUrl"] ?? "").trim();

    if (!id || !title || !affiliateUrl) return null;

    const price = this.sanitizePrice(raw["salePrice"] ?? raw["retailPrice"]);
    if (price === null) return null;

    const originalPrice = this.sanitizePrice(raw["retailPrice"]) ?? undefined;

    return {
      externalId: id, sourceNetwork: "rakuten",
      merchantId: String(raw["mid"] ?? ""),
      merchantName: String(raw["merchantName"] ?? ""),
      title, description: String(raw["description"] ?? ""),
      images: raw["imageUrl"] ? [String(raw["imageUrl"])] : [],
      brand: String(raw["brandName"] ?? ""),
      category: String(raw["categoryName"] ?? "General"),
      price, originalPrice, currency: "USD",
      discountPercent: this.calculateDiscount(price, originalPrice),
      availability: "unknown",
      productUrl: String(raw["productUrl"] ?? affiliateUrl),
      affiliateUrl, status: "active",
    };
  }
}
