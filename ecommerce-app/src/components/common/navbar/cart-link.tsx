"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/cartContext";

export default function CartLink() {
  const { cartCount } = useCart();

  return (
    <Button asChild variant="ghost" size="icon" className="relative">
      <Link href="/cart" aria-label="Cart">
        <ShoppingCart className="size-5" />
        {cartCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-[#0AAD0A] text-[10px] font-bold text-white">
            {cartCount}
          </span>
        )}
      </Link>
    </Button>
  );
}
