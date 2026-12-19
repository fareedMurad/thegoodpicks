import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { IProduct } from "@/types";

interface Props {
  product: IProduct;
}

export default function ProductCard({ product }: Props) {
  const hasDiscount = product.discountPercent && product.discountPercent > 0 && product.originalPrice;
  const image = product.images?.[0] ?? "https://via.placeholder.com/400x400?text=No+Image";

  return (
    <div className="card group hover:shadow-md transition-shadow duration-200 flex flex-col">
      {/* Image */}
      <Link href={`/product/${product._id}`} className="relative block aspect-square bg-gray-50 overflow-hidden">
        <Image
          src={image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3 group-hover:scale-105 transition-transform duration-200"
          unoptimized
        />
        {hasDiscount && (
          <span className="absolute top-2 left-2 badge bg-red-500 text-white font-bold text-xs px-2 py-1 rounded-md">
            -{product.discountPercent}%
          </span>
        )}
        {product.isFeatured && (
          <span className="absolute top-2 right-2 badge badge-orange">Featured</span>
        )}
      </Link>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        <p className="text-xs text-gray-500 mb-1">{product.merchantName}</p>
        <Link href={`/product/${product._id}`}>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 hover:text-brand-600 transition-colors leading-snug mb-2">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {hasDiscount && product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full justify-center text-sm py-2"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Shop Now
          </a>
        </div>
      </div>
    </div>
  );
}
