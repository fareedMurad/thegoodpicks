import Link from "next/link";
import { getFeaturedProducts, getTrendingProducts, getRecentProducts } from "@/lib/data/products";
import { getAllCategories } from "@/lib/data/categories";
import ProductGrid from "@/components/products/ProductGrid";
import AdSlot from "@/components/ads/AdSlot";
import NewsletterForm from "@/components/ui/NewsletterForm";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  const featured   = getFeaturedProducts(8);
  const trending   = getTrendingProducts(8);
  const recent     = getRecentProducts(8);
  const categories = getAllCategories();
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
            Discover the Best US Deals.<br />
            <span className="text-yellow-300">Save More. Shop Smarter.</span>
          </h1>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Genuine discounts on electronics, home, fashion, beauty, sports and more from top US retailers — updated daily.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/deals" className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-8 py-3.5 rounded-xl text-lg transition-colors">🔥 Browse Deals</Link>
            <Link href="/search" className="bg-white/20 hover:bg-white/30 text-white font-bold px-8 py-3.5 rounded-xl text-lg border border-white/30 transition-colors">🔍 Search Products</Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <AdSlot placement="header-banner" className="w-full" />
      </div>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-title">Shop by Category</h2>
          <Link href="/search" className="text-sm text-brand-600 hover:underline flex items-center gap-1">All <ArrowRight className="w-3.5 h-3.5" /></Link>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3">
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`}
              className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-xl border border-gray-100 hover:border-brand-300 hover:shadow-sm transition-all group text-center">
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs font-medium text-gray-700 group-hover:text-brand-600 leading-tight">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title">⭐ Featured Deals</h2>
            <Link href="/deals" className="text-sm text-brand-600 hover:underline flex items-center gap-1">View all <ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
          <ProductGrid products={featured} />
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex justify-center">
        <AdSlot placement="in-content" />
      </div>

      {trending.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <h2 className="section-title mb-5">🔥 Trending Deals</h2>
          <ProductGrid products={trending} />
        </section>
      )}

      {recent.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <h2 className="section-title mb-5">🆕 Recently Added</h2>
          <ProductGrid products={recent} />
        </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-6">
        <NewsletterForm />
      </section>
    </div>
  );
}
