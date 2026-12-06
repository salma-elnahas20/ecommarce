"use server";

import { ProductI } from "@/types/products.types";
import { getUserToken } from "@/lib/get-user-token";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

async function getHeaders(): Promise<Record<string, string> | null> {
  const token = await getUserToken();
  if (!token) return null;
  return { token, "Content-Type": "application/json" };
}

export async function getLoggedUserWishlist(): Promise<ProductI[]> {
  const headers = await getHeaders();
  if (!headers) return [];

  const response = await fetch(`${baseUrl}/api/v1/wishlist`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) return [];

  const json = await response.json();
  return json.data ?? [];
}

export async function addProductToWishlist(productId: string): Promise<boolean> {
  const headers = await getHeaders();
  if (!headers) return false;

  const response = await fetch(`${baseUrl}/api/v1/wishlist`, {
    method: "POST",
    headers,
    body: JSON.stringify({ productId }),
  });

  return response.ok;
}

export async function removeProductFromWishlist(productId: string): Promise<boolean> {
  const headers = await getHeaders();
  if (!headers) return false;

  const response = await fetch(`${baseUrl}/api/v1/wishlist/${productId}`, {
    method: "DELETE",
    headers,
  });

  return response.ok;
}
