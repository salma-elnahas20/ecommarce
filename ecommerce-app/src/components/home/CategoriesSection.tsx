import Image from "next/image";
import Link from "next/link";
import { getAllCategories } from "@/services/categories.service";
import { CategoryI } from "@/types/category.types";

export default async function CategoriesSection() {
  const response = await getAllCategories();
  const categories: CategoryI[] = response.data ?? [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="font-heading text-2xl font-bold text-[#21313C]">Shop By Category</h2>
        <Link href="/categories" className="text-sm font-medium text-[#0AAD0A] hover:underline">
          View All Categories
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.slice(0, 10).map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="group flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-center transition-shadow hover:shadow-md"
          >
            <div className="relative size-24 overflow-hidden rounded-full bg-gray-50">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <span className="text-sm font-medium group-hover:text-[#0AAD0A]">{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
