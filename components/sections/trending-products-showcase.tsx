"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, List, Star } from "lucide-react";
import type { Product } from "@/lib/mock-data";
import { useAppStore } from "@/store/use-app-store";

type TrendingProductsShowcaseProps = {
  products: Product[];
};

type FilterKey = "all" | "indoor" | "books";
type ViewMode = "list" | "grid";

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: "all", label: "All Items" },
  { key: "indoor", label: "Indoor Play" },
  { key: "books", label: "Kids Books" },
];

export function TrendingProductsShowcase({ products }: TrendingProductsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const addToCart = useAppStore((state) => state.addToCart);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "indoor") {
      return products.filter((item) =>
        ["toys", "activity-kits", "gaming"].includes(item.category),
      );
    }
    if (activeFilter === "books") {
      return products.filter((item) =>
        ["learning", "stationery"].includes(item.category),
      );
    }
    return products;
  }, [activeFilter, products]);

  const visibleProducts = filteredProducts.slice(0, 6);

  return (
    <section className="section-shell">
      <div className="rounded-3xl border border-black/10 bg-surface p-4 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-black text-foreground sm:text-3xl">
            Trending Toy
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold sm:text-sm ${
                  activeFilter === filter.key
                    ? "bg-foreground text-white"
                    : "bg-black/[0.05] text-muted"
                }`}
              >
                {filter.label} ({filteredProducts.length})
              </button>
            ))}
            <div className="ml-1 inline-flex rounded-full border border-black/10 bg-white p-1">
              <button
                onClick={() => setViewMode("list")}
                className={`rounded-full p-1.5 ${
                  viewMode === "list" ? "bg-forestGreen text-white" : "text-muted"
                }`}
                aria-label="List view"
              >
                <List className="size-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-full p-1.5 ${
                  viewMode === "grid" ? "bg-forestGreen text-white" : "text-muted"
                }`}
                aria-label="Grid view"
              >
                <LayoutGrid className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_260px]">
          <div
            className={
              viewMode === "list"
                ? "grid gap-3 md:grid-cols-2"
                : "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
            }
          >
            {visibleProducts.map((product) => {
              const primaryImage = product.images?.[0] ?? product.image;
              const cardIsList = viewMode === "list";
              return (
                <article
                  key={product.id}
                  className={`overflow-hidden rounded-2xl border border-black/10 bg-white ${
                    cardIsList ? "flex items-center p-3" : "p-3"
                  }`}
                >
                  <Link
                    href={`/shop/${product.id}`}
                    className={`relative overflow-hidden rounded-xl ${
                      cardIsList
                        ? "mr-3 h-24 w-24 shrink-0"
                        : "mb-3 block aspect-[4/3] w-full"
                    }`}
                  >
                    <Image
                      src={primaryImage}
                      alt={product.title}
                      fill
                      sizes={cardIsList ? "96px" : "(max-width: 1024px) 50vw, 33vw"}
                      className="object-cover"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 inline-flex items-center text-xs text-muted">
                      <Star className="mr-1 size-3.5 fill-yellow-400 text-yellow-400" />
                      {product.rating.toFixed(1)}
                    </div>
                    <Link
                      href={`/shop/${product.id}`}
                      className="line-clamp-2 text-sm font-black text-foreground sm:text-base"
                    >
                      {product.title}
                    </Link>
                    <p className="mt-1 text-sm font-bold text-forestGreen">
                      ${product.price.toFixed(2)}
                      <span className="ml-1 text-xs font-semibold text-muted line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    </p>
                    <button
                      onClick={() => addToCart(product)}
                      className="mt-2 rounded-full bg-forestGreen px-3 py-1.5 text-xs font-bold text-white transition hover:opacity-90"
                    >
                      Add To Cart
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="relative hidden min-h-[380px] overflow-hidden rounded-2xl lg:block">
            <Image
              src="https://images.pexels.com/photos/1767434/pexels-photo-1767434.jpeg?auto=compress&cs=tinysrgb&w=900"
              alt="Promotional banner"
              fill
              sizes="260px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-amber-500/70 via-orange-500/75 to-rose-500/80" />
            <div className="relative flex h-full flex-col justify-between p-4 text-white">
              <p className="text-center text-xs font-black uppercase tracking-widest">
                #savethedate
              </p>
              <div className="pb-4 text-center">
                <p className="text-3xl font-black leading-tight">Happy Kids Day</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-white/90">
                  Special toys festival
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
