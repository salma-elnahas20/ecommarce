import Image from "next/image";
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
import { getBrandDetails } from "@/services/brands.service";

import { BrandI } from "@/types/brand.types";
import { ProductI } from "@/types/products.types";

export default function BrandDetails({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto my-6 px-4">
          Loading brand...
        </div>
      }
    >
      <BrandDetailsContent params={params} />
    </Suspense>
  );
}

async function BrandDetailsContent({
  params,
}: {
  params: Promise<{ brandId: string }>;
}) {
  const { brandId } = await params;

  const [brandResponse, productsResponse] = await Promise.all([
    getBrandDetails(brandId),
    getProductsByQuery({ brand: brandId, limit: 40 }),
  ]);

  const brand: BrandI | undefined = brandResponse.data;

  if (!brand) notFound();

  const products: ProductI[] = productsResponse.data ?? [];

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbLink href="/brands">Brands</BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">{brand.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-4">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
          <Image
            src={brand.image}
            alt={brand.name}
            fill
            sizes="80px"
            className="object-contain p-2"
          />
        </div>
        <div>
          <h1 className="font-heading text-3xl font-bold">{brand.name}</h1>
          <p className="mt-1 text-muted-foreground">
            {products.length} {products.length === 1 ? "product" : "products"} from this brand
          </p>
        </div>
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
