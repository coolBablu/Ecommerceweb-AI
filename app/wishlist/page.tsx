"use client";

import { ProductCard } from "@/components/sections/product-card";
import { EmptyState } from "@/components/ui/empty-state";
import { useAppStore } from "@/store/use-app-store";

export default function WishlistPage() {
  const wishlist = useAppStore((state) => state.wishlist);

  return (
    <div className="section-shell py-10">
      <h1 className="text-3xl font-black text-forestGreen">Wishlist</h1>
      <p className="mt-2 text-sm text-forestGreen/75">Save your favorite picks and come back anytime.</p>

      <div className="mt-8">
        {wishlist.length === 0 ? (
          <EmptyState
            title="No items in wishlist"
            description="Tap the heart icon on products to save your favorites."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
