import { httpClient } from "@/api/http-client";

export type ProductDto = {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  images: string[];
  stock: number;
  ratings: number;
};

export type GetProductsParams = {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "createdAt" | "price" | "ratings" | "title" | "stock";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
};

export type PaginatedProductsResponse = {
  data: ProductDto[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
};

export async function getProducts(params: GetProductsParams = {}) {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.set(key, String(value));
    }
  });

  const queryString = query.toString();
  const endpoint = queryString ? `/api/products?${queryString}` : "/api/products";

  return httpClient<PaginatedProductsResponse>(endpoint, {
    method: "GET",
    nextRevalidate: 60,
  });
}

export async function getProductById(id: string) {
  return httpClient<ProductDto>(`/api/products/${id}`, { method: "GET" });
}

export async function createProduct(payload: Omit<ProductDto, "_id">) {
  return httpClient<ProductDto>("/api/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateProduct(id: string, payload: Omit<ProductDto, "_id">) {
  return httpClient<ProductDto>(`/api/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteProduct(id: string) {
  return httpClient<{ message: string }>(`/api/products/${id}`, {
    method: "DELETE",
  });
}
