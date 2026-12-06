
import Link from "next/link";

import getAllProducts, {
  getProductsByQuery,
} from "@/services/products.services";

import { getAllCategories } from "@/services/categories.service";
import { getAllBrands } from "@/services/brands.service";

import { ProductI } from "@/types/products.types";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import ProductGrid from "@/components/products/ProductGrid";
import ProductFilters from "@/components/products/ProductFilters";
import { Button } from "@/components/ui/button";

import { Suspense } from "react";

type SearchParams = {
  search?: string;
  category?: string;
  brand?: string;
  sort?: string;
  page?: string;
};

export default function Products({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto my-6 px-4">
          <p className="text-muted-foreground">
            Loading products...
          </p>
        </div>
      }
    >
      <ProductsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductsContent({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { search, category, brand, sort, page } =
    await searchParams;

  const currentPage = Number(page) || 1;

  const hasFilters = !!(search || category || brand || sort || page);

  const [response, categoriesResponse, brandsResponse] =
    await Promise.all([
      hasFilters
        ? getProductsByQuery({
            keyword: search,
            category,
            brand,
            sort,
            page: currentPage,
            limit: 20,
          })
        : getAllProducts(),

      getAllCategories(),
      getAllBrands(),
    ]);

  const products: ProductI[] = response.data ?? [];

  const numberOfPages: number =
    response.metadata?.numberOfPages ?? 1;

  function pageHref(target: number) {
    const params = new URLSearchParams();

    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (brand) params.set("brand", brand);
    if (sort) params.set("sort", sort);

    params.set("page", String(target));

    return `/products?${params.toString()}`;
  }

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">
              Products
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="font-heading text-3xl font-bold">
          All Products
        </h1>

        <p className="mt-1 text-muted-foreground">
          {search
            ? `Results for "${search}"`
            : "Browse everything FreshCart has to offer"}
        </p>
      </div>

      <ProductFilters
        categories={categoriesResponse.data ?? []}
        brands={brandsResponse.data ?? []}
        current={{ search, category, brand, sort }}
      />

      <ProductGrid products={products} />

      {numberOfPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex items-center justify-center gap-3"
        >
          {currentPage > 1 && (
            <Button asChild variant="outline">
              <Link href={pageHref(currentPage - 1)}>
                Previous
              </Link>
            </Button>
          )}

          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {numberOfPages}
          </span>

          {currentPage < numberOfPages && (
            <Button asChild variant="outline">
              <Link href={pageHref(currentPage + 1)}>
                Next
              </Link>
            </Button>
          )}
        </nav>
      )}
    </div>
  );
}
