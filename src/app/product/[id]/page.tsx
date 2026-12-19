import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getProductById, getRelatedProducts, getAllProducts } from "@/lib/data/products";
import { ExternalLink, ArrowLeft } from "lucide-react";

interface Props { params: { id: string } }

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ id: p._id! }));
}

export function generateMetadata({ params }: Props) {
  const p = getProductById(params.id);
  if (!p) return { title: "Product Not Found" };
  return { title: p.title, description: p.description?.slice(0, 160) };
}

export default function ProductPage({ params }: Props) {
  const product = getProductById(params.id);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);

  const image = product.images?.[0] ?? "https://via.placeholder.com/600x600?text=No+Image";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href={`/category/${product.category}`} className="inline-flex items-center gap-1 text-sm text-brand-600 hover:underline mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to {product.category}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
          <Image src={image} alt={product.title} fill className="object-contain p-6" unoptimized />
          {product.discountPercent && product.discountPercent > 0 && (
            <span className="absolute top-4 left-4 bg-red-500 text-white font-bold text-sm px-3 py-1.5 rounded-lg">
              -{product.discountPercent}% OFF
            </span>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm text-gray-500 mb-2">{product.merchantName} · {product.brand}</p>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">{product.title}</h1>

          <div className="flex items-baseline gap-3 mb-4">
            <span className="text-3xl font-extrabold text-gray-900">${product.price.toFixed(2)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span className="text-xl text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                <span className="badge bg-red-100 text-red-700 font-bold">Save ${(product.originalPrice - product.price).toFixed(2)}</span>
              </>
            )}
          </div>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base py-4 justify-center mb-6"
          >
            <ExternalLink className="w-5 h-5" /> Shop Now
          </a>

          {product.description && (
            <div>
              <h2 className="font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-gray-900 mb-5">Similar Deals</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((r) => (
              <Link key={String(r._id)} href={`/product/${r._id}`} className="card p-3 hover:shadow-md transition-shadow">
                <div className="relative aspect-square bg-gray-50 rounded-lg overflow-hidden mb-2">
                  <Image src={r.images?.[0] ?? "https://via.placeholder.com/200"} alt={r.title} fill className="object-contain p-2" unoptimized />
                </div>
                <p className="text-xs font-medium text-gray-900 line-clamp-2">{r.title}</p>
                <p className="text-sm font-bold text-gray-900 mt-1">${r.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
