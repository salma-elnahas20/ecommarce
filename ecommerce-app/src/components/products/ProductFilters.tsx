"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CategoryI } from "@/types/category.types";
import { BrandI } from "@/types/brand.types";
import {
  productFiltersSchema,
  ProductFiltersSchemaType,
} from "@/lib/schemas/productFilters.schema";

type ProductFiltersProps = {
  categories: CategoryI[];
  brands: BrandI[];
  current: { search?: string; category?: string; brand?: string; sort?: string };
};

const selectClasses =
  "h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-sm text-[#21313C] focus-visible:border-[#0AAD0A] focus-visible:ring-1 focus-visible:ring-[#0AAD0A] focus-visible:outline-none";

export default function ProductFilters({ categories, brands, current }: ProductFiltersProps) {
  const router = useRouter();

  const { register, handleSubmit, getValues } = useForm<ProductFiltersSchemaType>({
    resolver: zodResolver(productFiltersSchema),
    defaultValues: {
      search: current.search ?? "",
      category: current.category ?? "",
      brand: current.brand ?? "",
      sort: (current.sort ?? "") as ProductFiltersSchemaType["sort"],
    },
  });

  function applyFilters(values: ProductFiltersSchemaType) {
    const params = new URLSearchParams();

    Object.entries(values).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });

    router.push(`/products${params.size ? `?${params.toString()}` : ""}`);
  }

  function handleSelectChange(name: keyof ProductFiltersSchemaType, value: string) {
    const parsed = productFiltersSchema.safeParse({ ...getValues(), [name]: value });
    if (parsed.success) applyFilters(parsed.data);
  }

  return (
    <div className="grid gap-3 rounded-xl border border-gray-200 bg-white p-4 md:grid-cols-4">
      <form role="search" onSubmit={handleSubmit(applyFilters)} className="relative md:col-span-1">
        <Input
          {...register("search")}
          type="search"
          placeholder="Search for products"
          aria-label="Search for products"
          className="pr-11"
        />
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          aria-label="Search"
          className="absolute top-1 right-1 size-8"
        >
          <Search />
        </Button>
      </form>

      <select
        aria-label="Category"
        {...register("category", { onChange: (e) => handleSelectChange("category", e.target.value) })}
        className={selectClasses}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category._id} value={category._id}>
            {category.name}
          </option>
        ))}
      </select>

      <select
        aria-label="Brand"
        {...register("brand", { onChange: (e) => handleSelectChange("brand", e.target.value) })}
        className={selectClasses}
      >
        <option value="">All brands</option>
        {brands.map((brand) => (
          <option key={brand._id} value={brand._id}>
            {brand.name}
          </option>
        ))}
      </select>

      <select
        aria-label="Sort by"
        {...register("sort", { onChange: (e) => handleSelectChange("sort", e.target.value) })}
        className={selectClasses}
      >
        <option value="">Sort: Default</option>
        <option value="price">Price: Low to High</option>
        <option value="-price">Price: High to Low</option>
        <option value="-ratingsAverage">Top rated</option>
        <option value="-sold">Best selling</option>
      </select>
    </div>
  );
}
