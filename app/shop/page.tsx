import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductCard } from "@/components/sections/product-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { categories } from "@/lib/mock-data";
import { getStorefrontProducts } from "@/lib/storefront-products";

type ShopPageProps = {
  searchParams: Promise<{
    category?: string;
    sort?: string;
    q?: string;
    page?: string;
  }>;
};

const PAGE_SIZE = 6;

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const products = await getStorefrontProducts();
  const selectedCategory = params.category;
  const sort = params.sort ?? "featured";
  const query = params.q?.toLowerCase() ?? "";
  const currentPage = Math.max(1, Number(params.page ?? 1));

  let filteredProducts = [...products];

  if (selectedCategory) {
    filteredProducts = filteredProducts.filter((product) => product.category === selectedCategory);
  }

  if (query) {
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.title.toLowerCase().includes(query) || product.description.toLowerCase().includes(query),
    );
  }

  if (sort === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);
  if (sort === "rating") filteredProducts.sort((a, b) => b.rating - a.rating);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="section-shell py-10">
      <SectionHeading
        eyebrow="Shop"
        title="Discover premium kids essentials"
        description="Filter by category, sort your way, and find your next family favorite."
      />

      <form className="mb-8 grid gap-3 rounded-3xl border border-forestGreen/10 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
        <select
          name="category"
          defaultValue={selectedCategory ?? ""}
          className="rounded-xl border border-forestGreen/20 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-forestGreen/30"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <select
          name="sort"
          defaultValue={sort}
          className="rounded-xl border border-forestGreen/20 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-forestGreen/30"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to high</option>
          <option value="price-desc">Price: High to low</option>
          <option value="rating">Top rated</option>
        </select>
        <input
          name="q"
          defaultValue={params.q}
          placeholder="Search products..."
          className="rounded-xl border border-forestGreen/20 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-forestGreen/30"
        />
        <button
          type="submit"
          className="rounded-xl bg-forestGreen px-4 py-2 text-sm font-bold text-white transition hover:opacity-90"
        >
          Apply filters
        </button>
      </form>

      {paginatedProducts.length === 0 ? (
        <EmptyState
          title="No products found"
          description="Try changing category or search to discover more premium collections."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="mt-8 flex items-center justify-center gap-2">
        {Array.from({ length: totalPages }).map((_, index) => {
          const page = index + 1;
          const search = new URLSearchParams();
          if (selectedCategory) search.set("category", selectedCategory);
          if (sort) search.set("sort", sort);
          if (params.q) search.set("q", params.q);
          search.set("page", String(page));

          return (
            <Link
              key={page}
              href={`/shop?${search.toString()}`}
              className={`rounded-full px-4 py-2 text-sm font-bold ${page === currentPage ? "bg-forestGreen text-white" : "bg-white text-forestGreen"}`}
            >
              {page}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
