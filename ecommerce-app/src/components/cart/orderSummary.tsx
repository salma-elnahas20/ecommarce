import Image from "next/image";
import Link from "next/link";
import { ImageIcon, Lock, ShieldCheck, ShoppingBag, Tag, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { CartDataI } from "@/types/cart.type";

const FREE_SHIPPING_FROM = 500;
const SHIPPING_COST = 50;

type OrderSummaryProps = {
  cartData: CartDataI | null;
  isCheckOut?: boolean;
  isSubmitting?: boolean;
};

export default function OrderSummary({
  cartData,
  isCheckOut = false,
  isSubmitting = false,
}: OrderSummaryProps) {
  const items = cartData?.data.products ?? [];
  const itemsCount = cartData?.numOfCartItems ?? 0;
  const subtotal = cartData?.data.totalCartPrice ?? 0;

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const remainingForFreeShipping = Math.max(FREE_SHIPPING_FROM - subtotal, 0);
  const progress = Math.min((subtotal / FREE_SHIPPING_FROM) * 100, 100);

  return (
    <div className="col-span-12 lg:col-span-4">
      <Card className="gap-0 overflow-hidden rounded-2xl py-0 shadow-sm">
        <div className="bg-primary p-5 text-primary-foreground">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <ShoppingBag className="size-5" />
            Order Summary
          </h2>
          <p className="mt-1 text-sm">
            {itemsCount} {itemsCount === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <CardContent className="space-y-4 p-5">
          {isCheckOut && items.length > 0 && (
            <ul className="max-h-64 space-y-3 overflow-y-auto">
              {items.map((item) => (
                <li key={item._id} className="flex items-center gap-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {item.product.imageCover ? (
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    ) : (
                      <ImageIcon className="m-auto size-5 text-muted-foreground" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-medium">{item.product.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.count} x {item.price} EGP
                    </p>
                  </div>
                  <span className="text-sm font-semibold">{item.count * item.price} EGP</span>
                </li>
              ))}
            </ul>
          )}

          {!isCheckOut && (
            <div className="space-y-2 rounded-xl bg-orange-50 p-4">
              <p className="flex items-center gap-2 text-sm">
                <Truck className="size-4 text-orange-500" />
                {remainingForFreeShipping > 0
                  ? `Add ${remainingForFreeShipping} EGP for free shipping`
                  : "You got free shipping!"}
              </p>
              <div className="h-2 rounded-full bg-orange-100">
                <div
                  className="h-full rounded-full bg-orange-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{subtotal} EGP</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span>{shipping === 0 ? "Free" : `${shipping} EGP`}</span>
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold">
              {total}{" "}
              <span className="text-sm font-normal text-muted-foreground">EGP</span>
            </span>
          </div>

          {isCheckOut ? (
            <>
              <Button
                type="submit"
                size="lg"
                className="h-12 w-full"
                disabled={isSubmitting || itemsCount === 0}
              >
                {isSubmitting ? <Spinner /> : <ShieldCheck />}
                {isSubmitting ? "Placing order..." : "Place Order"}
              </Button>
              <Link
                href="/cart"
                className="block text-center text-sm text-primary hover:underline"
              >
                Back to Cart
              </Link>
            </>
          ) : (
            <>
              <Button type="button" variant="outline" className="h-12 w-full border-dashed">
                <Tag />
                Apply Promo Code
              </Button>

              <Button asChild size="lg" className="h-12 w-full">
                <Link href="/checkout" aria-disabled={itemsCount === 0}>
                  <Lock />
                  Secure Checkout
                </Link>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
