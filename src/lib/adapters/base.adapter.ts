import { IProduct } from "@/types";

/**
 * Base interface that every affiliate network adapter must implement.
 * Each network adapter is responsible for:
 * - Fetching product feeds from the network's API/feed URL
 * - Normalizing data into the unified IProduct schema
 * - Reporting sync statistics
 *
 * IMPORTANT: Only implement adapters for networks where you have
 * approved publisher credentials. Set status to 'pending' until
 * credentials are verified and account is approved.
 */
export interface FeedSyncResult {
  productsProcessed: number;
  productsAdded: number;
  productsUpdated: number;
  productsDeactivated: number;
  errors: string[];
}

export abstract class BaseFeedAdapter {
  abstract readonly networkSlug: string;
  abstract readonly networkName: string;
  abstract readonly status: "active" | "pending" | "disabled";

  /**
   * Synchronize the product feed from the affiliate network.
   * Must be implemented by each network adapter.
   */
  abstract sync(): Promise<FeedSyncResult>;

  /**
   * Normalize a raw feed item into the unified IProduct schema.
   */
  protected abstract normalizeProduct(raw: Record<string, unknown>): Partial<IProduct> | null;

  /**
   * Calculate discount percentage from price and original price.
   * Returns null if data is insufficient or invalid.
   * NEVER fabricate discount data.
   */
  protected calculateDiscount(price: number, originalPrice?: number): number | undefined {
    if (!originalPrice || originalPrice <= price || price <= 0) return undefined;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  /**
   * Sanitize price to a valid non-negative number. Returns null for invalid prices.
   */
  protected sanitizePrice(value: unknown): number | null {
    const num = typeof value === "string" ? parseFloat(value) : Number(value);
    return isNaN(num) || num < 0 ? null : Math.round(num * 100) / 100;
  }

  /**
   * Log an adapter-level warning (does not throw).
   */
  protected warn(msg: string): void {
    console.warn(`[${this.networkName}] ${msg}`);
  }
}
