
import { Suspense } from "react";
import { notFound } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import ProductGrid from "@/components/products/ProductGrid";

import { getProductsByQuery } from "@/services/products.services";

import {
  getCategoryDetails,
  getCategorySubcategories,
} from "@/services/categories.service";

import { CategoryI } from "@/types/category.types";
import { ProductI } from "@/types/products.types";
import { SubcategoryI } from "@/types/setCategories.types";

export default function CategoryDetails({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto my-6 px-4">
          Loading category...
        </div>
      }
    >
      <CategoryDetailsContent params={params} />
    </Suspense>
  );
}

async function CategoryDetailsContent({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;

  const [
    categoryResponse,
    subcategoriesResponse,
    productsResponse,
  ] = await Promise.all([
    getCategoryDetails(categoryId),
    getCategorySubcategories(categoryId),
    getProductsByQuery({
      category: categoryId,
      limit: 40,
    }),
  ]);

  // Debug: Check selected category and returned products
  console.log("Selected Category ID:", categoryId);

  console.log(
    "Selected Category:",
    categoryResponse.data?.name
  );

  console.log(
    "Returned Products:",
    productsResponse.data?.map((product: ProductI) => ({
      name: product.title,
      category: product.category,
    }))
  );

  const category: CategoryI | undefined = categoryResponse.data;

  if (!category) notFound();

  const subcategories: SubcategoryI[] =
    subcategoriesResponse.data ?? [];

  const products: ProductI[] =
    productsResponse.data ?? [];

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink href="/categories">
              Categories
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">
              {category.name}
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="font-heading text-3xl font-bold">
          {category.name}
        </h1>

        {subcategories.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {subcategories.map((subcategory) => (
              <li
                key={subcategory._id}
                className="rounded-full bg-green-50 px-3 py-1 text-sm text-[#0AAD0A]"
              >
                {subcategory.name}
              </li>
            ))}
          </ul>
        )}
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
