const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function getAllBrands() {
  "use cache";

  const response = await fetch(`${baseUrl}/api/v1/brands`);

  if (!response.ok) {
    throw new Error("Failed to fetch brands");
  }

  const data = await response.json();
  return data;
}

export async function getBrandDetails(brandId: string) {
  "use cache";

  const response = await fetch(`${baseUrl}/api/v1/brands/${brandId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch brand details");
  }

  const data = await response.json();
  return data;
}
