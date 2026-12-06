import Image from "next/image";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getAllBrands } from "@/services/brands.service";
import { BrandI } from "@/types/brand.types";

export default async function Brands() {
  const response = await getAllBrands();
  const brands: BrandI[] = response.data ?? [];

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Brands</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="font-heading text-3xl font-bold">All Brands</h1>
        <p className="mt-1 text-muted-foreground">Shop your favourite brands</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
          >
            <div className="relative aspect-[4/3] bg-white">
              <Image
                src={brand.image}
                alt={brand.name}
                fill
                sizes="(max-width: 768px) 50vw, 16vw"
                className="object-contain p-4"
              />
            </div>
            <p className="border-t border-gray-100 p-3 text-center text-sm font-semibold group-hover:text-[#0AAD0A]">
              {brand.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
