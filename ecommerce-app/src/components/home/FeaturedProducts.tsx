import Link from "next/link";
import getAllProducts from "@/services/products.services";
import { ProductI } from "@/types/products.types";
import ProductGrid from "@/components/products/ProductGrid";

export default async function FeaturedProducts() {
  const response = await getAllProducts();
  const products: ProductI[] = response.data ?? [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-[#21313C]">Featured Products</h2>
        <Link href="/products" className="text-sm font-medium text-[#0AAD0A] hover:underline">
          View All
        </Link>
      </div>

      <ProductGrid products={products} />
    </section>
  );
}
