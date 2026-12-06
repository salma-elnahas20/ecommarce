


import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { ProductI } from "@/types/products.types";
import AddToCartButton from "@/components/cart/addToCartBtn";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product }: { product: ProductI }) {
  const hasDiscount =
    product.priceAfterDiscount !== undefined &&
    product.priceAfterDiscount < product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.price - product.priceAfterDiscount!) / product.price) * 100
      )
    : 0;

  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
      <div
        className="aspect-square bg-gray-50"
        style={{ position: "relative" }}
      >
        <Link
          href={`/products/${product._id}`}
          aria-label={product.title}
          className="block"
          style={{ position: "absolute", inset: 0 }}
        >
          <Image
  src={product.imageCover}
  alt={product.title}
  fill
  priority
  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
  className="object-cover transition-transform duration-300 group-hover:scale-105"
/>
        </Link>

        {hasDiscount && (
          <span className="absolute top-2 left-2 rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
            -{discountPercent}%
          </span>
        )}

        <WishlistButton
          productId={product._id}
          className="absolute top-2 right-2"
        />
      </div>

      <div className="space-y-2 p-4">
        <p className="text-xs text-gray-500">{product.category.name}</p>

        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold text-[#21313C]">
          <Link
            href={`/products/${product._id}`}
            className="hover:text-[#0AAD0A]"
          >
            {product.title}
          </Link>
        </h3>

        <div className="flex items-center gap-1 text-xs text-gray-600">
          <Star className="size-3.5 fill-amber-400 text-amber-400" />
          <span>{product.ratingsAverage}</span>
          <span>({product.ratingsQuantity})</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="flex flex-wrap items-baseline gap-x-2 text-sm font-bold text-[#21313C]">
            {hasDiscount ? product.priceAfterDiscount : product.price} EGP

            {hasDiscount && (
              <span className="text-xs font-normal text-gray-400 line-through">
                {product.price} EGP
              </span>
            )}
          </p>

          <AddToCartButton productId={product._id} />
        </div>
      </div>
    </div>
  );
}

