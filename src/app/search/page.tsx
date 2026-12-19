"use client";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import ProductGrid from "@/components/products/ProductGrid";
import { IProduct } from "@/types";
import { searchProducts } from "@/lib/data/products";
import { Search } from "lucide-react";
import { Suspense } from "react";

function SearchResults() {
  const params = useSearchParams();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [q, setQ] = useState(params.get("q") ?? "");

  useEffect(() => {
    const query = params.get("q") ?? "";
    setQ(query);
    setProducts(query ? searchProducts(query) : []);
  }, [params]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) setProducts(searchProducts(q.trim()));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Search Products & Deals</h1>

      <form onSubmit={handleSearch} className="flex gap-3 mb-8 max-w-2xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Search for products, brands, or deals..."
            className="input-field pl-9 w-full" />
        </div>
        <button type="submit" className="btn-primary px-6">Search</button>
      </form>

      {q ? (
        <>
          <p className="text-gray-500 text-sm mb-4">
            {products.length} result{products.length !== 1 ? "s" : ""} for &ldquo;<strong>{q}</strong>&rdquo;
          </p>
          <ProductGrid products={products} emptyMessage={`No products found for "${q}". Try a different search term.`} />
        </>
      ) : (
        <div className="text-center py-16 text-gray-400">
          <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Enter a search term to find products and deals</p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return <Suspense fallback={<div className="p-8 text-center">Loading search...</div>}><SearchResults /></Suspense>;
}
