"use server";

import { CartDataI } from "@/types/cart.type";
import { getUserToken } from "@/lib/get-user-token";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const emptyCart: CartDataI = {
  status: "success",
  numOfCartItems: 0,
  cartId: "",
  data: {
    _id: "",
    cartOwner: "",
    products: [],
    createdAt: "",
    updatedAt: "",
    totalCartPrice: 0,
  },
};

async function getHeaders(): Promise<Record<string, string> | null> {
  const token = await getUserToken();
  if (!token) return null;
  return { token, "Content-Type": "application/json" };
}

export async function getLoggedUserCart(): Promise<CartDataI> {
  const headers = await getHeaders();
  if (!headers) return emptyCart;

  const response = await fetch(`${baseUrl}/api/v1/cart`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) return emptyCart;

  return response.json();
}

export async function addProductToCart(productId: string) {
  const headers = await getHeaders();
  if (!headers) return { ok: false, message: "Please login first" };

  const response = await fetch(`${baseUrl}/api/v1/cart`, {
    method: "POST",
    headers,
    body: JSON.stringify({ productId }),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "",
    numOfCartItems: data.numOfCartItems as number | undefined,
  };
}

export async function updateCartItemCount(
  productId: string,
  count: number
): Promise<CartDataI | null> {
  const headers = await getHeaders();
  if (!headers) return null;

  const response = await fetch(`${baseUrl}/api/v1/cart/${productId}`, {
    method: "PUT",
    headers,
    body: JSON.stringify({ count }),
  });

  if (!response.ok) return null;
  return response.json();
}

export async function removeCartItem(productId: string): Promise<CartDataI | null> {
  const headers = await getHeaders();
  if (!headers) return null;

  const response = await fetch(`${baseUrl}/api/v1/cart/${productId}`, {
    method: "DELETE",
    headers,
  });

  if (!response.ok) return null;
  return response.json();
}

export async function clearUserCart(): Promise<boolean> {
  const headers = await getHeaders();
  if (!headers) return false;

  const response = await fetch(`${baseUrl}/api/v1/cart`, {
    method: "DELETE",
    headers,
  });

  return response.ok;
}
