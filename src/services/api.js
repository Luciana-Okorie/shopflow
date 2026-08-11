const BASE_URL = "https://dummyjson.com";

async function handle(res, fallbackMessage) {
  if (!res.ok) throw new Error(fallbackMessage);
  return res.json();
}

export async function fetchProducts({ limit = 100, skip = 0 } = {}) {
  const res = await fetch(`${BASE_URL}/products?limit=${limit}&skip=${skip}`);
  return handle(res, "Failed to fetch products");
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  return handle(res, "Product not found");
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  return handle(res, "Failed to fetch categories");
}

export async function fetchProductsByCategory(category) {
  const res = await fetch(`${BASE_URL}/products/category/${category}`);
  return handle(res, "Failed to fetch category products");
}

export async function searchProducts(query) {
  const res = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
  return handle(res, "Search failed");
}
