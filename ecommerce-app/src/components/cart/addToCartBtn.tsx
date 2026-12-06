"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { addProductToCart } from "@/actions/cart.actions";
import { notifyCartChange } from "@/lib/cart-events";

export default function AddToCartButton({ productId }: { productId: string }) {
  const router = useRouter();
  const { status } = useSession();
  const [isLoading, setIsLoading] = useState(false);

  async function handleAdd() {
    if (status !== "authenticated") {
      toast.error("Please login first to add products to your cart");
      router.push("/login");
      return;
    }

    setIsLoading(true);
    const result = await addProductToCart(productId);
    setIsLoading(false);

    if (result.ok) {
      toast.success("Product added to your cart");
      notifyCartChange();
    } else {
      toast.error(result.message || "Something went wrong");
    }
  }

  return (
    <Button
      type="button"
      size="icon-sm"
      aria-label="Add to cart"
      disabled={isLoading}
      onClick={handleAdd}
      className="rounded-full"
    >
      {isLoading ? <Spinner /> : <Plus />}
    </Button>
  );
}
