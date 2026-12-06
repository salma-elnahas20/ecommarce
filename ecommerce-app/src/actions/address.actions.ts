"use server";

import { AddressI } from "@/types/address.type";
import { AddressSchemaType } from "@/lib/schemas/profile.schema";
import { getUserToken } from "@/lib/get-user-token";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

async function getHeaders(): Promise<Record<string, string> | null> {
  const token = await getUserToken();
  if (!token) return null;
  return { token, "Content-Type": "application/json" };
}

export async function getUserAddresses(): Promise<AddressI[]> {
  const headers = await getHeaders();
  if (!headers) return [];

  const response = await fetch(`${baseUrl}/api/v1/addresses`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) return [];

  const json = await response.json();
  return json.data ?? [];
}

export async function addUserAddress(values: AddressSchemaType) {
  const headers = await getHeaders();
  if (!headers) return { ok: false, message: "Please login first" };

  const response = await fetch(`${baseUrl}/api/v1/addresses`, {
    method: "POST",
    headers,
    body: JSON.stringify(values),
  });

  const data = await response.json();
  return {
    ok: response.ok,
    message: (data.message as string) ?? "Something went wrong",
  };
}

export async function removeUserAddress(addressId: string) {
  const headers = await getHeaders();
  if (!headers) return false;

  const response = await fetch(`${baseUrl}/api/v1/addresses/${addressId}`, {
    method: "DELETE",
    headers,
  });

  return response.ok;
}

export async function getUserAddressDetails(addressId: string): Promise<AddressI | null> {
  const headers = await getHeaders();
  if (!headers) return null;

  const response = await fetch(`${baseUrl}/api/v1/addresses/${addressId}`, {
    headers,
    cache: "no-store",
  });

  if (!response.ok) return null;

  const json = await response.json();
  return json.data ?? null;
}
