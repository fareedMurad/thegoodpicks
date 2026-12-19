import { getTrendingProducts, getFeaturedProducts } from "@/lib/data/products";
import { getAllCategories } from "@/lib/data/categories";
import ProductGrid from "@/components/products/ProductGrid";
import AdSlot from "@/components/ads/AdSlot";
import Link from "next/link";

export const metadata = {
  title: "Today's Best Deals & Discounts",
  description: "Browse the best deals and discounts across electronics, home, fashion, beauty, sports and more at TheGoodPicks.",
};

export default function DealsPage() {
  const topDeals   = getTrendingProducts(24);
  const featured   = getFeaturedProducts(8);
  const categories = getAllCategories().slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">🔥 Today&apos;s Best Deals</h1>
        <p className="text-gray-500">Genuine discounts sourced directly from merchant product feeds. Prices verified automatically.</p>
      </div>

      <AdSlot placement="header-banner" className="mb-8 w-full" />

      {/* Filter by category */}
      <div className="flex gap-2 flex-wrap mb-6">
        <Link href="/deals" className="btn-primary text-sm py-1.5 px-3">All Deals</Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`}
            className="btn-secondary text-sm py-1.5 px-3">
            {c.icon} {c.name}
          </Link>
        ))}
      </div>

      {featured.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">⭐ Featured Deals</h2>
          <ProductGrid products={featured} />
        </section>
      )}

      <div className="flex justify-center my-6"><AdSlot placement="in-content" /></div>

      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4">🏷️ Top Discounts ({topDeals.length} deals)</h2>
        <ProductGrid
          products={topDeals}
          emptyMessage="No deals available yet. Check back soon!"
        />
      </section>
    </div>
  );
}
