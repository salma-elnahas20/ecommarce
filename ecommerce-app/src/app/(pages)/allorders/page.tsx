"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Package } from "lucide-react";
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
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { getUserOrders } from "@/actions/checkout.action";
import { OrderI } from "@/types/order.type";

function StatusBadge({ active, activeText, inactiveText }: { active: boolean; activeText: string; inactiveText: string }) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-medium",
        active ? "bg-primary/10 text-primary" : "bg-orange-50 text-orange-600"
      )}
    >
      {active ? activeText : inactiveText}
    </span>
  );
}

export default function AllOrdersPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [orders, setOrders] = useState<OrderI[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/login?callbackUrl=/allorders");
      return;
    }
    if (status !== "authenticated") return;

    async function loadOrders() {
      const response = await getUserOrders(session!.user.id);
      setOrders([...response].reverse());
      setIsLoading(false);
    }

    loadOrders();
  }, [status, session, router]);

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner className="size-8" />
      </div>
    );
  }

  return (
    <div className="container mx-auto my-6 space-y-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">My Orders</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Package className="size-6" />
        </span>
        <div>
          <h1 className="font-heading text-3xl font-bold">My Orders</h1>
          <p className="text-muted-foreground">Track and review everything you ordered</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-gray-300 py-16 text-center">
          <p className="text-muted-foreground">You have no orders yet.</p>
          <Button asChild>
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order._id} className="rounded-2xl py-0 shadow-sm">
              <CardContent className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">Order #{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                      {" · "}
                      {order.paymentMethodType === "cash" ? "Cash on Delivery" : "Paid Online"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge active={order.isPaid} activeText="Paid" inactiveText="Not paid" />
                    <StatusBadge
                      active={order.isDelivered}
                      activeText="Delivered"
                      inactiveText="On the way"
                    />
                  </div>
                </div>

                <ul className="flex flex-wrap gap-3">
                  {order.cartItems.map((item) => (
                    <li key={item._id} className="flex items-center gap-3 rounded-xl bg-muted/50 p-2 pr-4">
                      <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={item.product.imageCover}
                          alt={item.product.title}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="line-clamp-1 max-w-48 text-sm font-medium">{item.product.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.count} x {item.price} EGP
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm">
                  <p className="text-muted-foreground">
                    {order.shippingAddress
                      ? `${order.shippingAddress.city} - ${order.shippingAddress.details} - ${order.shippingAddress.phone}`
                      : ""}
                  </p>
                  <p className="text-lg font-bold">
                    {order.totalOrderPrice}{" "}
                    <span className="text-sm font-normal text-muted-foreground">EGP</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
