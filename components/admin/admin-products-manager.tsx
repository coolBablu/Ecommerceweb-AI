"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpZA, X } from "lucide-react";
import { buildApiUrl, getApiHeaders } from "@/lib/api-client";
import { useAdminStore } from "@/store/use-admin-store";

type ProductRow = {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  ratings?: number;
  images: string[];
};

type ProductsResponse = {
  data: ProductRow[];
  meta: {
    page: number;
    totalPages: number;
  };
};

const defaultProductForm = {
  title: "",
  description: "",
  category: "",
  price: "",
  stock: "",
  image: "",
  ratings: "4.5",
};

type AdminProductsManagerProps = {
  initialProducts: ProductRow[];
  initialPage: number;
  initialTotalPages: number;
};

export function AdminProductsManager({
  initialProducts,
  initialPage,
  initialTotalPages,
}: AdminProductsManagerProps) {
  const [products, setProducts] = useState<ProductRow[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [productForm, setProductForm] = useState(defaultProductForm);
  const [sortKey, setSortKey] = useState<"title" | "category" | "price" | "stock" | "ratings">(
    "title",
  );
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [editProductForm, setEditProductForm] = useState<
    (typeof defaultProductForm & { _id: string }) | null
  >(null);
  const [localImagePreview, setLocalImagePreview] = useState<string | null>(null);
  const setStoreProducts = useAdminStore((state) => state.setProducts);
  const upsertStoreProduct = useAdminStore((state) => state.addOrUpdateProduct);
  const removeStoreProduct = useAdminStore((state) => state.removeProduct);

  async function loadProducts({
    nextQuery = query,
    nextCategory = category,
    nextPage = page,
  }: {
    nextQuery?: string;
    nextCategory?: string;
    nextPage?: number;
  } = {}) {
    setLoading(true);
    setMessage("");
    try {
      const params = new URLSearchParams();
      params.set("limit", "12");
      params.set("page", String(nextPage));
      if (nextQuery) params.set("search", nextQuery);
      if (nextCategory) params.set("category", nextCategory);

      const response = await fetch(buildApiUrl(`/api/products?${params.toString()}`), {
        cache: "no-store",
        headers: getApiHeaders(),
      });
      const data = (await response.json()) as ProductsResponse | { message?: string };
      if (!response.ok || !("data" in data)) {
        setMessage(("message" in data && data.message) || "Failed to load products.");
        return;
      }
      setProducts(data.data);
      setStoreProducts(data.data);
      setPage(data.meta.page);
      setTotalPages(data.meta.totalPages);
    } catch {
      setMessage("Failed to load products.");
    } finally {
      setLoading(false);
    }
  }

  const visibleProducts = useMemo(() => {
    const rows = [...products];
    return rows.sort((a, b) => {
      if (sortKey === "price" || sortKey === "stock" || sortKey === "ratings") {
        const aValue = Number(a[sortKey] ?? 0);
        const bValue = Number(b[sortKey] ?? 0);
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }
      const aValue = a[sortKey].toLowerCase();
      const bValue = b[sortKey].toLowerCase();
      return sortDirection === "asc"
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue);
    });
  }, [products, sortDirection, sortKey]);

  function toggleSort(nextKey: "title" | "category" | "price" | "stock" | "ratings") {
    if (sortKey === nextKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
      return;
    }
    setSortKey(nextKey);
    setSortDirection("asc");
  }

  useEffect(() => {
    setStoreProducts(initialProducts);
  }, [initialProducts, setStoreProducts]);

  async function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch(buildApiUrl("/api/products"), {
        method: "POST",
        headers: getApiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          title: productForm.title,
          description: productForm.description,
          category: productForm.category,
          price: Number(productForm.price),
          stock: Number(productForm.stock),
          images: [productForm.image],
          ratings: Number(productForm.ratings),
        }),
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) {
        setMessage(data.message ?? "Failed to create product.");
        return;
      }
      upsertStoreProduct({
        _id: String((data as { _id?: string })._id ?? ""),
        title: productForm.title,
        description: productForm.description,
        category: productForm.category,
        price: Number(productForm.price),
        stock: Number(productForm.stock),
        ratings: Number(productForm.ratings),
        images: [productForm.image],
      });
      setProductForm(defaultProductForm);
      setLocalImagePreview(null);
      setMessage("Product created.");
      await loadProducts();
    } catch {
      setMessage("Failed to create product.");
    } finally {
      setLoading(false);
    }
  }

  async function removeProduct(id: string) {
    const response = await fetch(buildApiUrl(`/api/products/${id}`), {
      method: "DELETE",
      headers: getApiHeaders(),
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setMessage(data.message ?? "Failed to remove product.");
      return;
    }
    setMessage("Product removed.");
    removeStoreProduct(id);
    await loadProducts();
  }

  async function saveEditedProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editProductForm) return;
    const response = await fetch(buildApiUrl(`/api/products/${editProductForm._id}`), {
      method: "PUT",
      headers: getApiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({
        title: editProductForm.title,
        description: editProductForm.description,
        category: editProductForm.category,
        price: Number(editProductForm.price),
        stock: Number(editProductForm.stock),
        images: [editProductForm.image],
        ratings: Number(editProductForm.ratings),
      }),
    });
    const data = (await response.json()) as { message?: string };
    if (!response.ok) {
      setMessage(data.message ?? "Failed to update product.");
      return;
    }
    setMessage("Product updated.");
    upsertStoreProduct({
      _id: editProductForm._id,
      title: editProductForm.title,
      description: editProductForm.description,
      category: editProductForm.category,
      price: Number(editProductForm.price),
      stock: Number(editProductForm.stock),
      ratings: Number(editProductForm.ratings),
      images: [editProductForm.image],
    });
    setEditProductForm(null);
    await loadProducts();
  }

  return (
    <>
      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <h1 className="font-display text-3xl font-black text-foreground">Manage Products</h1>
        <p className="mt-1 text-sm text-muted">
          Use filters and table actions to manage your product catalog.
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search title/description"
            className="rounded-xl border border-black/15 px-3 py-2"
          />
          <input
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Filter by category"
            className="rounded-xl border border-black/15 px-3 py-2"
          />
          <button
            onClick={() => {
              const nextQuery = search.trim();
              setQuery(nextQuery);
              void loadProducts({ nextQuery, nextPage: 1 });
            }}
            className="rounded-xl bg-forestGreen px-4 py-2 text-white"
          >
            Apply filters
          </button>
          <button
            onClick={() => {
              setSearch("");
              setQuery("");
              setCategory("");
              void loadProducts({ nextQuery: "", nextCategory: "", nextPage: 1 });
            }}
            className="rounded-xl border border-black/15 px-4 py-2"
          >
            Reset
          </button>
        </div>

        {message ? (
          <p className="mt-3 rounded-lg bg-forestGreen/10 px-3 py-2 text-sm text-forestGreen">
            {message}
          </p>
        ) : null}
      </section>

      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <h2 className="text-xl font-black text-foreground">Add New Product</h2>
        <form onSubmit={addProduct} className="mt-3 grid gap-3">
          <input
            required
            placeholder="Title"
            value={productForm.title}
            onChange={(event) =>
              setProductForm((prev) => ({ ...prev, title: event.target.value }))
            }
            className="rounded-xl border border-black/15 px-3 py-2"
          />
          <textarea
            required
            placeholder="Description"
            value={productForm.description}
            onChange={(event) =>
              setProductForm((prev) => ({ ...prev, description: event.target.value }))
            }
            className="rounded-xl border border-black/15 px-3 py-2"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              placeholder="Category"
              value={productForm.category}
              onChange={(event) =>
                setProductForm((prev) => ({ ...prev, category: event.target.value }))
              }
              className="rounded-xl border border-black/15 px-3 py-2"
            />
            <input
              required
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              value={productForm.price}
              onChange={(event) =>
                setProductForm((prev) => ({ ...prev, price: event.target.value }))
              }
              className="rounded-xl border border-black/15 px-3 py-2"
            />
            <input
              required
              type="number"
              min="0"
              placeholder="Stock"
              value={productForm.stock}
              onChange={(event) =>
                setProductForm((prev) => ({ ...prev, stock: event.target.value }))
              }
              className="rounded-xl border border-black/15 px-3 py-2"
            />
            <input
              required
              type="number"
              min="0"
              max="5"
              step="0.1"
              placeholder="Ratings"
              value={productForm.ratings}
              onChange={(event) =>
                setProductForm((prev) => ({ ...prev, ratings: event.target.value }))
              }
              className="rounded-xl border border-black/15 px-3 py-2"
            />
          </div>
          <input
            required
            placeholder="Image URL"
            value={productForm.image}
            onChange={(event) =>
              setProductForm((prev) => ({ ...prev, image: event.target.value }))
            }
            className="rounded-xl border border-black/15 px-3 py-2"
          />
          <div className="rounded-xl border border-dashed border-black/15 p-3">
            <p className="mb-2 text-xs text-muted">Product image upload UI</p>
            <input
              type="file"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                const preview = URL.createObjectURL(file);
                setLocalImagePreview(preview);
              }}
              className="text-xs"
            />
            {localImagePreview ? (
              <p className="mt-2 text-xs text-muted">
                Uploaded preview ready. Use hosted URL for final publish.
              </p>
            ) : null}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-forestGreen px-4 py-2 text-white disabled:opacity-60"
          >
            {loading ? "Saving..." : "Add Product"}
          </button>
        </form>
      </section>

      <section className="rounded-2xl border border-black/10 bg-white p-5">
        <h2 className="text-xl font-black text-foreground">Products Table</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-2 py-2">
                  <button onClick={() => toggleSort("title")} className="inline-flex items-center gap-1">
                    Title
                    {sortKey === "title" ? (
                      sortDirection === "asc" ? (
                        <ArrowDownAZ className="size-3.5" />
                      ) : (
                        <ArrowUpZA className="size-3.5" />
                      )
                    ) : null}
                  </button>
                </th>
                <th className="px-2 py-2">
                  <button onClick={() => toggleSort("category")} className="inline-flex items-center gap-1">
                    Category
                    {sortKey === "category" ? (
                      sortDirection === "asc" ? (
                        <ArrowDownAZ className="size-3.5" />
                      ) : (
                        <ArrowUpZA className="size-3.5" />
                      )
                    ) : null}
                  </button>
                </th>
                <th className="px-2 py-2">
                  <button onClick={() => toggleSort("price")} className="inline-flex items-center gap-1">
                    Price
                    {sortKey === "price" ? (
                      sortDirection === "asc" ? (
                        <ArrowDownAZ className="size-3.5" />
                      ) : (
                        <ArrowUpZA className="size-3.5" />
                      )
                    ) : null}
                  </button>
                </th>
                <th className="px-2 py-2">
                  <button onClick={() => toggleSort("stock")} className="inline-flex items-center gap-1">
                    Stock
                    {sortKey === "stock" ? (
                      sortDirection === "asc" ? (
                        <ArrowDownAZ className="size-3.5" />
                      ) : (
                        <ArrowUpZA className="size-3.5" />
                      )
                    ) : null}
                  </button>
                </th>
                <th className="px-2 py-2">
                  <button onClick={() => toggleSort("ratings")} className="inline-flex items-center gap-1">
                    Rating
                    {sortKey === "ratings" ? (
                      sortDirection === "asc" ? (
                        <ArrowDownAZ className="size-3.5" />
                      ) : (
                        <ArrowUpZA className="size-3.5" />
                      )
                    ) : null}
                  </button>
                </th>
                <th className="px-2 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td className="px-2 py-3 text-muted" colSpan={6}>
                    Loading products...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td className="px-2 py-3 text-muted" colSpan={6}>
                    No products found.
                  </td>
                </tr>
              ) : (
                visibleProducts.map((product) => (
                  <tr key={product._id} className="border-t border-black/5">
                    <td className="px-2 py-2">{product.title}</td>
                    <td className="px-2 py-2">{product.category}</td>
                    <td className="px-2 py-2">${product.price.toFixed(2)}</td>
                    <td className="px-2 py-2">{product.stock}</td>
                    <td className="px-2 py-2">{product.ratings ?? 0}</td>
                    <td className="px-2 py-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            setEditProductForm({
                              _id: product._id,
                              title: product.title,
                              description: product.description,
                              category: product.category,
                              price: String(product.price),
                              stock: String(product.stock),
                              image: product.images?.[0] ?? "",
                              ratings: String(product.ratings ?? 4.5),
                            })
                          }
                          className="rounded-lg border border-black/15 px-2 py-1 text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removeProduct(product._id)}
                          className="rounded-lg border border-red-200 px-2 py-1 text-xs text-red-600"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            onClick={() => void loadProducts({ nextPage: Math.max(1, page - 1) })}
            disabled={page <= 1}
            className="rounded-lg border border-black/15 px-3 py-1 text-xs font-semibold disabled:opacity-50"
          >
            Previous
          </button>
          <p className="text-xs font-semibold text-muted">
            Page {page} of {totalPages}
          </p>
          <button
            onClick={() => void loadProducts({ nextPage: Math.min(totalPages, page + 1) })}
            disabled={page >= totalPages}
            className="rounded-lg border border-black/15 px-3 py-1 text-xs font-semibold disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </section>

      {editProductForm ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-black text-foreground">Edit Product</h3>
              <button
                onClick={() => setEditProductForm(null)}
                className="rounded-full p-1 hover:bg-black/5"
              >
                <X className="size-4" />
              </button>
            </div>
            <form onSubmit={saveEditedProduct} className="grid gap-3">
              <input
                required
                value={editProductForm.title}
                onChange={(event) =>
                  setEditProductForm((prev) =>
                    prev ? { ...prev, title: event.target.value } : prev,
                  )
                }
                className="rounded-xl border border-black/15 px-3 py-2"
              />
              <textarea
                required
                value={editProductForm.description}
                onChange={(event) =>
                  setEditProductForm((prev) =>
                    prev ? { ...prev, description: event.target.value } : prev,
                  )
                }
                className="rounded-xl border border-black/15 px-3 py-2"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  required
                  value={editProductForm.category}
                  onChange={(event) =>
                    setEditProductForm((prev) =>
                      prev ? { ...prev, category: event.target.value } : prev,
                    )
                  }
                  className="rounded-xl border border-black/15 px-3 py-2"
                />
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={editProductForm.price}
                  onChange={(event) =>
                    setEditProductForm((prev) =>
                      prev ? { ...prev, price: event.target.value } : prev,
                    )
                  }
                  className="rounded-xl border border-black/15 px-3 py-2"
                />
                <input
                  required
                  type="number"
                  min="0"
                  value={editProductForm.stock}
                  onChange={(event) =>
                    setEditProductForm((prev) =>
                      prev ? { ...prev, stock: event.target.value } : prev,
                    )
                  }
                  className="rounded-xl border border-black/15 px-3 py-2"
                />
                <input
                  required
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={editProductForm.ratings}
                  onChange={(event) =>
                    setEditProductForm((prev) =>
                      prev ? { ...prev, ratings: event.target.value } : prev,
                    )
                  }
                  className="rounded-xl border border-black/15 px-3 py-2"
                />
              </div>
              <input
                required
                value={editProductForm.image}
                onChange={(event) =>
                  setEditProductForm((prev) =>
                    prev ? { ...prev, image: event.target.value } : prev,
                  )
                }
                className="rounded-xl border border-black/15 px-3 py-2"
              />
              <button className="rounded-xl bg-forestGreen px-4 py-2 text-white">
                Save Product
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
