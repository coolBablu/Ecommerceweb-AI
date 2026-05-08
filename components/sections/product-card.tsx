"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star, Tag } from "lucide-react";
import type { Product } from "@/lib/mock-data";
import { useAppStore } from "@/store/use-app-store";

type ProductCardProps = {
  product: Product;
  noShadow?: boolean;
};

export function ProductCard({ product, noShadow = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, wishlist } = useAppStore();
  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const primaryImage = product.images?.[0] ?? product.image;

  return (
    <motion.article
      whileHover={{ y: -6 }}
      className={`group overflow-hidden rounded-3xl border border-forestGreen/10 bg-white ${noShadow ? "" : "shadow-lg shadow-black/5"}`}
    >
      <Link href={`/shop/${product.id}`} className="block">
        <div className="relative overflow-hidden p-4">
          <span className="absolute left-4 top-4 z-10 inline-flex items-center rounded-full bg-yellow-300 px-3 py-1 text-xs font-black text-forestGreen">
            <Tag className="mr-1 size-3" />
            -{discountPercent}%
          </span>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={(event) => {
              event.preventDefault();
              toggleWishlist(product);
            }}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/40 bg-white/85 p-2 text-sm text-forestGreen shadow"
          >
            <Heart className={`size-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
          </motion.button>
          <motion.figure
            className="relative h-72 overflow-hidden rounded-2xl"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
          >
            <Image src={primaryImage} alt={product.title} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.figure>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-widest text-forestGreen/60">{product.tag}</p>
          <p className="inline-flex items-center text-xs text-muted">
            <Star className="mr-1 size-3.5 fill-yellow-400 text-yellow-400" />
            {product.rating} ({product.reviews})
          </p>
        </div>
        <Link href={`/shop/${product.id}`} className="line-clamp-1 text-lg font-black text-foreground">
          {product.title}
        </Link>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-end gap-2">
            <p className="text-xl font-black text-foreground">${product.price}</p>
            <p className="text-sm text-muted line-through">${product.originalPrice}</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => addToCart(product)}
            className="inline-flex items-center rounded-full bg-forestGreen px-4 py-2 text-xs font-bold uppercase tracking-wide text-white transition hover:opacity-90"
          >
            <ShoppingCart className="mr-1.5 size-3.5" />
            Add to cart
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
