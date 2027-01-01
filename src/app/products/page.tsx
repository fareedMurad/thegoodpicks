import { getAllProducts } from "@/lib/data/products";
import { getAllCategories } from "@/lib/data/categories";
import ProductGrid from "@/components/products/ProductGrid";
import AdSlot from "@/components/ads/AdSlot";
import Link from "next/link";

export const metadata = {
  title: "All Products — Furniture Deals & Discounts",
  description: "Browse all 79 handpicked furniture deals from Serena Shine, Oak Bare and Serena Haven. Coffee tables, console tables, nightstands, bookcases and more.",
};

export default function AllProductsPage() {
  const all = getAllProducts();
  const categories = getAllCategories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Products</h1>
        <p className="text-gray-500">{all.length} handpicked furniture deals — updated from our partner stores</p>
      </div>

      <AdSlot placement="header-banner" className="mb-6 w-full" />

      {/* Category filter pills */}
      <div className="flex gap-2 flex-wrap mb-6">
        <Link href="/products" className="btn-primary text-sm py-1.5 px-3">All ({all.length})</Link>
        {categories.map((c) => {
          const count = all.filter(p => p.category === c.slug).length;
          if (!count) return null;
          return (
            <Link key={c.slug} href={`/category/${c.slug}`} className="btn-secondary text-sm py-1.5 px-3">
              {c.icon} {c.name} ({count})
            </Link>
          );
        })}
      </div>

      <ProductGrid products={all} />
    </div>
  );
}
