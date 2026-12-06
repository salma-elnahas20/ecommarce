"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import {
  ArrowLeft,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import OrderSummary from "@/components/cart/orderSummary";
import CartItem from "@/components/cart/cartItem";
import { CartDataI } from "@/types/cart.type";
import {
  clearUserCart,
  getLoggedUserCart,
  removeCartItem,
  updateCartItemCount,
} from "@/actions/cart.actions";
import { notifyCartChange } from "@/lib/cart-events";

export default function CartPage() {
  const router = useRouter();
  const { status } = useSession();

  const [cartData, setCartData] = useState<CartDataI | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadCart = useCallback(async () => {
    try {
      const response = await getLoggedUserCart();
      setCartData(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?callbackUrl=/cart");
      return;
    }
    if (status === "authenticated") loadCart();
  }, [status, router, loadCart]);

  async function handleUpdateCount(productId: string, count: number) {
    setBusyId(productId);
    const response = await updateCartItemCount(productId, count);
    setBusyId(null);

    if (!response) {
      toast.error("Couldn't update the quantity");
      return;
    }
    setCartData(response);
    notifyCartChange();
  }

  async function handleRemove(productId: string, title: string) {
    setBusyId(productId);
    const response = await removeCartItem(productId);
    setBusyId(null);

    if (!response) {
      toast.error("Couldn't remove the product");
      return;
    }
    setCartData(response);
    notifyCartChange();
    toast.success(`${title} removed from your cart`);
  }

  async function handleClear() {
    const ok = await clearUserCart();

    if (!ok) {
      toast.error("Couldn't clear your cart");
      return;
    }
    await loadCart();
    notifyCartChange();
    toast.success("Your cart is now empty");
  }

  if (isLoading || status === "loading") {
    return (
      <div className="flex h-[60vh] flex-col items-center justify-center gap-4">
        <Spinner className="size-8" />
      </div>
    );
  }

  const items = cartData?.data.products ?? [];
  const itemsCount = cartData?.numOfCartItems ?? 0;

  return (
    <div className="container mx-auto my-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Shopping Cart</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingCart className="size-6" />
          </span>
          <h1 className="font-heading text-3xl font-bold">Shopping Cart</h1>
        </div>
        <p className="mt-2 text-muted-foreground">
          You have{" "}
          <span className="font-semibold text-primary">
            {itemsCount} {itemsCount === 1 ? "item" : "items"}
          </span>{" "}
          in your cart
        </p>
      </div>

      {items.length === 0 ? (
        <Card className="rounded-2xl py-0 shadow-sm">
          <CardContent className="flex flex-col items-center gap-4 p-12 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ShoppingCart className="size-9" />
            </span>
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <p className="text-muted-foreground">
              Looks like you haven&apos;t added anything yet.
            </p>
            <Button asChild>
              <Link href="/products">Start Shopping</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 space-y-4 lg:col-span-8">
            {items.map((item) => (
              <CartItem
                key={item._id}
                item={item}
                isBusy={busyId === item.product._id}
                onUpdateCount={handleUpdateCount}
                onRemove={handleRemove}
              />
            ))}

            <Separator />

            <div className="flex items-center justify-between">
              <Link
                href="/products"
                className="flex items-center gap-2 text-primary hover:underline"
              >
                <ArrowLeft className="size-4" />
                Continue Shopping
              </Link>
              <Button
                variant="ghost"
                className="text-muted-foreground"
                onClick={handleClear}
              >
                <Trash2 />
                Clear all items
              </Button>
            </div>
          </div>

          <OrderSummary cartData={cartData} />
        </div>
      )}
    </div>
  );
}
