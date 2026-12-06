
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export type ProductsQuery = {
  keyword?: string;
  category?: string;
  brand?: string;
  sort?: string;
  page?: number;
  limit?: number;
};

export default async function getAllProducts() {
  "use cache";

  const response = await fetch(`${baseUrl}/api/v1/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

export async function getProductsByQuery(
  query: ProductsQuery = {}
) {
  "use cache";

  const params = new URLSearchParams();

  if (query.keyword) {
    params.set("keyword", query.keyword);
  }

  if (query.category) {
    params.set("category[in]", query.category);
  }

  if (query.brand) {
    params.set("brand", query.brand);
  }

  if (query.sort) {
    params.set("sort", query.sort);
  }

  if (query.page) {
    params.set("page", String(query.page));
  }

  if (query.limit) {
    params.set("limit", String(query.limit));
  }

  const url = `${baseUrl}/api/v1/products?${params.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Failed to fetch filtered products");
  }

  return response.json();
}

export async function getProductDetails(id: string) {
  "use cache";

  const response = await fetch(
    `${baseUrl}/api/v1/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product details");
  }

  return response.json();
}
