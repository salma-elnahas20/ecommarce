"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWishlist } from "@/components/providerComponent/wishlist-provider";

export default function WishlistButton({
  productId,
  className,
}: {
  productId: string;
  className?: string;
}) {
  const { ids, toggleWishlist } = useWishlist();
  const isInWishlist = ids.includes(productId);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={isInWishlist}
      onClick={() => toggleWishlist(productId)}
      className={cn("rounded-full bg-white", className)}
    >
      <Heart className={cn("size-4", isInWishlist && "fill-red-500 text-red-500")} />
    </Button>
  );
}
