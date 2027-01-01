import { notFound } from "next/navigation";
import { getProductsByCategory } from "@/lib/data/products";
import { getCategoryBySlug, getAllCategories } from "@/lib/data/categories";
import ProductGrid from "@/components/products/ProductGrid";
import AdSlot from "@/components/ads/AdSlot";

interface Props { params: { slug: string } }

export function generateStaticParams() {
  return getAllCategories().map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: Props) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return { title: "Category Not Found" };
  const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thegoodpicks.com";
  const desc = `Shop the best ${cat.name} deals and discounts at TheGoodPicks. Genuine prices, multiple styles, fast shipping from trusted stores.`;
  return {
    title: `${cat.name} — Deals & Discounts | TheGoodPicks`,
    description: desc,
    openGraph: { title: `${cat.name} Deals`, description: desc, url: `${BASE}/category/${params.slug}` },
    alternates: { canonical: `${BASE}/category/${params.slug}` },
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) notFound();

  const products = getProductsByCategory(params.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          {cat.icon && <span className="text-3xl">{cat.icon}</span>}
          {cat.name} Deals
        </h1>
        <p className="text-gray-500 mt-1">
          {products.length} products found
        </p>
      </div>
      <AdSlot placement="header-banner" className="mb-6 w-full" />
      <ProductGrid products={products} emptyMessage={`No ${cat.name} products yet — check back soon!`} />
      <div className="mt-8 flex justify-center"><AdSlot placement="in-content" /></div>
    </div>
  );
}
