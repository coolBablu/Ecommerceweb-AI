"use client";

import { FormEvent, useState } from "react";
import { buildApiUrl, getApiHeaders } from "@/lib/api-client";

type CategoryRow = {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  totalProducts: number;
  avgPrice: number;
  totalStock: number;
};

type AdminCategoriesManagerProps = {
  initialCategories: CategoryRow[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminCategoriesManager({ initialCategories }: AdminCategoriesManagerProps) {
  const [categories, setCategories] = useState(initialCategories);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function addCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch(buildApiUrl("/api/categories"), {
        method: "POST",
        headers: getApiHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          name: name.trim(),
          slug: (slug || slugify(name)).trim(),
          description: description.trim() || undefined,
        }),
      });
      const data = (await response.json()) as { message?: string; _id?: string; name?: string; slug?: string; description?: string };
      if (!response.ok) {
        setMessage(data.message ?? "Failed to add category.");
        return;
      }

      setCategories((prev) => [
        {
          _id: String(data._id ?? Date.now()),
          name: data.name ?? name,
          slug: data.slug ?? slugify(name),
          description: data.description ?? description,
          totalProducts: 0,
          avgPrice: 0,
          totalStock: 0,
        },
        ...prev,
      ]);
      setName("");
      setSlug("");
      setDescription("");
      setMessage("Category added. You can now use this category in product forms.");
    } catch {
      setMessage("Failed to add category.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <h1 className="text-2xl font-black text-foreground">Categories</h1>
        <p className="mt-1 text-sm text-muted">
          Add new categories here, then use them while creating products.
        </p>

        <form onSubmit={addCategory} className="mt-4 grid gap-3 md:grid-cols-4">
          <input
            required
            value={name}
            onChange={(event) => {
              const nextName = event.target.value;
              setName(nextName);
              if (!slug) {
                setSlug(slugify(nextName));
              }
            }}
            placeholder="Category name"
            className="rounded-xl border border-black/10 px-3 py-2 text-sm"
          />
          <input
            required
            value={slug}
            onChange={(event) => setSlug(slugify(event.target.value))}
            placeholder="Slug (auto)"
            className="rounded-xl border border-black/10 px-3 py-2 text-sm"
          />
          <input
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Description (optional)"
            className="rounded-xl border border-black/10 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-forestGreen px-4 py-2 text-sm text-white disabled:opacity-60"
          >
            {loading ? "Adding..." : "Add category"}
          </button>
        </form>
        {message ? <p className="mt-3 text-xs text-forestGreen">{message}</p> : null}
      </section>

      <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-2 py-2">Category</th>
                <th className="px-2 py-2">Slug</th>
                <th className="px-2 py-2">Products</th>
                <th className="px-2 py-2">Average Price</th>
                <th className="px-2 py-2">Total Stock</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((row) => (
                <tr key={row._id} className="border-t border-black/5 hover:bg-black/[0.02]">
                  <td className="px-2 py-2 capitalize">{row.name}</td>
                  <td className="px-2 py-2 text-xs text-muted">{row.slug}</td>
                  <td className="px-2 py-2">{row.totalProducts}</td>
                  <td className="px-2 py-2">${row.avgPrice.toFixed(2)}</td>
                  <td className="px-2 py-2">{row.totalStock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
