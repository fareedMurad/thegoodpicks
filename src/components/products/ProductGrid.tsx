import ProductCard from "./ProductCard";
import { IProduct } from "@/types";

interface Props {
  products: IProduct[];
  emptyMessage?: string;
}

export default function ProductGrid({ products, emptyMessage = "No products found." }: Props) {
  if (!products.length) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={String(p._id)} product={p} />
      ))}
    </div>
  );
}
