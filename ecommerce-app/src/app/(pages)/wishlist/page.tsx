"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useSession } from "next-auth/react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import ProductGrid from "@/components/products/ProductGrid";
import { useWishlist } from "@/components/providerComponent/wishlist-provider";
import { getLoggedUserWishlist } from "@/actions/wishlist.actions";
import { ProductI } from "@/types/products.types";

export default function WishlistPage() {
  const router = useRouter();
  const { status } = useSession();
  const { ids } = useWishlist();

  const [products, setProducts] = useState<ProductI[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?callbackUrl=/wishlist");
      return;
    }
    if (status !== "authenticated") return;

    async function loadWishlist() {
      const response = await getLoggedUserWishlist();
      setProducts(response);
      setIsLoading(false);
    }

    loadWishlist();
  }, [status, router]);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  const visibleProducts = products.filter((product) => ids.includes(product._id));

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Wishlist</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Heart className="size-6" />
        </span>
        <div>
          <h1 className="font-heading text-3xl font-bold">My Wishlist</h1>
          <p className="text-muted-foreground">
            {visibleProducts.length} saved {visibleProducts.length === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      {visibleProducts.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 py-16 text-center">
          <p className="text-muted-foreground">Your wishlist is empty.</p>
          <Button asChild>
            <Link href="/products">Browse Products</Link>
          </Button>
        </div>
      ) : (
        <ProductGrid products={visibleProducts} />
      )}
    </div>
  );
}
