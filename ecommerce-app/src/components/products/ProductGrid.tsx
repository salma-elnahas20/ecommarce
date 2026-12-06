
"use client";

import { useEffect } from "react";
import { ProductI } from "@/types/products.types";
import ProductCard from "./ProductCard";
import { useAppDispatch } from "@/redux/hooks";
import { setProducts } from "@/redux/slices/productSlice";

export default function ProductGrid({
  products,
}: {
  products: ProductI[];
}) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setProducts(products));
  }, [dispatch, products]);

  if (!products.length) {
    return (
      <p className="rounded-xl border border-dashed border-gray-300 py-16 text-center text-gray-500">
        No products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
