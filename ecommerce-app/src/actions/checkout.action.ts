"use server";

import { OrderI } from "@/types/order.type";
import { CheckoutSchemaType } from "@/lib/schemas/checkout.schema";
import { getUserToken } from "@/lib/get-user-token";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

async function getHeaders(): Promise<Record<string, string> | null> {
  const token = await getUserToken();
  if (!token) return null;
  return { token, "Content-Type": "application/json" };
}

export async function createCashOrder(
  cartId: string,
  shippingAddress: CheckoutSchemaType
) {
  const headers = await getHeaders();
  if (!headers) return { ok: false, message: "Please login first" };

  const response = await fetch(`${baseUrl}/api/v1/orders/${cartId}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ shippingAddress }),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "Something went wrong",
  };
}

export async function createOnlineOrder(
  cartId: string,
  shippingAddress: CheckoutSchemaType,
  origin: string
) {
  const headers = await getHeaders();
  if (!headers) return { ok: false, message: "Please login first", url: "" };

  const response = await fetch(
    `${baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(origin)}`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({ shippingAddress }),
    }
  );

  const data = await response.json();
  return {
    ok: response.ok && !!data.session?.url,
    message: (data.message as string) ?? "Something went wrong",
    url: (data.session?.url as string) ?? "",
  };
}

export async function getUserOrders(userId: string): Promise<OrderI[]> {
  const headers = await getHeaders();
  if (!headers || !userId) return [];

  const response = await fetch(`${baseUrl}/api/v1/orders/user/${userId}`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) return [];

  const json = await response.json();
  return Array.isArray(json) ? json : (json.data ?? []);
}
