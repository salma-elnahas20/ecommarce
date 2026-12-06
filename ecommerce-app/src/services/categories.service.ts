
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function getAllCategories() {
  "use cache";

  const response = await fetch(`${baseUrl}/api/v1/categories`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  const data = await response.json();
  return data;
}

export async function getCategoryDetails(categoryId: string) {
  "use cache";

  const response = await fetch(
    `${baseUrl}/api/v1/categories/${categoryId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category details");
  }

  const data = await response.json();
  return data;
}

export async function getCategorySubcategories(categoryId: string) {
  "use cache";

  const response = await fetch(
    `${baseUrl}/api/v1/categories/${categoryId}/subcategories`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch subcategories");
  }

  const data = await response.json();
  return data;
}
