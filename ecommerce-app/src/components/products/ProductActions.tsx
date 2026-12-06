"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, Minus, Plus, Share2, ShoppingCart, Zap } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { addProductToCart, updateCartItemCount } from "@/actions/cart.actions";
import { notifyCartChange } from "@/lib/cart-events";
import { useWishlist } from "@/components/providerComponent/wishlist-provider";

type ProductActionsProps = {
  productId: string;
  price: number;
  quantity: number;
};

export default function ProductActions({ productId, price, quantity }: ProductActionsProps) {
  const router = useRouter();
  const { status } = useSession();
  const { ids, toggleWishlist } = useWishlist();
  const [count, setCount] = useState(1);
  const [isLoading, setIsLoading] = useState<"cart" | "buy" | null>(null);

  const isInWishlist = ids.includes(productId);

  async function addToCart(action: "cart" | "buy") {
    if (status !== "authenticated") {
      toast.error("Please login first to add products to your cart");
      router.push("/login");
      return;
    }

    setIsLoading(action);

    const result = await addProductToCart(productId);

    if (!result.ok) {
      setIsLoading(null);
      toast.error(result.message || "Something went wrong");
      return;
    }

    if (count > 1) await updateCartItemCount(productId, count);

    setIsLoading(null);
    notifyCartChange();

    if (action === "buy") {
      router.push("/checkout");
      return;
    }

    toast.success("Product added to your cart");
  }

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    } catch {
      toast.error("Couldn't copy the link");
    }
  }

  return (
    <>
      <div className="space-y-2">
        <p className="text-sm font-medium">Quantity</p>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-11 items-center rounded-lg border border-input">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Decrease quantity"
              disabled={count <= 1}
              onClick={() => setCount((current) => current - 1)}
            >
              <Minus />
            </Button>
            <span className="min-w-10 text-center">{count}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Increase quantity"
              disabled={count >= quantity}
              onClick={() => setCount((current) => current + 1)}
            >
              <Plus />
            </Button>
          </div>
          <span className="text-sm text-muted-foreground">{quantity} available</span>
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl bg-muted/50 px-4 py-3">
        <span className="text-sm font-medium">Total Price:</span>
        <span className="font-heading text-xl font-bold text-primary">
          {(price * count).toFixed(2)} EGP
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Button
          type="button"
          size="lg"
          className="h-12 gap-2"
          disabled={quantity < 1 || isLoading !== null}
          onClick={() => addToCart("cart")}
        >
          {isLoading === "cart" ? <Spinner /> : <ShoppingCart />}
          Add to Cart
        </Button>
        <Button
          type="button"
          size="lg"
          className="h-12 gap-2 bg-foreground text-background hover:bg-foreground/90"
          disabled={quantity < 1 || isLoading !== null}
          onClick={() => addToCart("buy")}
        >
          {isLoading === "buy" ? <Spinner /> : <Zap />}
          Buy Now
        </Button>
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-12 flex-1 gap-2"
          onClick={() => toggleWishlist(productId)}
        >
          <Heart className={cn(isInWishlist && "fill-red-500 text-red-500")} />
          {isInWishlist ? "In your Wishlist" : "Add to Wishlist"}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          className="h-12 w-12"
          aria-label="Share product"
          onClick={handleShare}
        >
          <Share2 />
        </Button>
      </div>
    </>
  );
}
