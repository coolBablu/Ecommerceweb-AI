"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star, Truck } from "lucide-react";
import type { Product } from "@/lib/mock-data";
import { useAppStore } from "@/store/use-app-store";

type ProductDetailViewProps = {
  product: Product;
};

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const images = useMemo(
    () => (product.images?.length ? product.images : [product.image]),
    [product.images, product.image],
  );
  const [activeImage, setActiveImage] = useState(images[0]);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const [isZooming, setIsZooming] = useState(false);
  const { addToCart, toggleWishlist, wishlist } = useAppStore();
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="section-shell py-10">
      <div className="grid gap-8 rounded-[2rem] border border-forestGreen/10 bg-white p-6 shadow-lg shadow-black/5 lg:grid-cols-2 lg:p-10">
        <div>
          <div
            className="relative min-h-96 overflow-hidden rounded-3xl border border-black/10 bg-slate-50"
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - rect.left) / rect.width) * 100;
              const y = ((event.clientY - rect.top) / rect.height) * 100;
              setZoomOrigin(`${x}% ${y}%`);
            }}
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
          >
            <Image
              src={activeImage}
              alt={product.title}
              fill
              className="object-cover transition duration-200"
              style={{
                transform: isZooming ? "scale(1.7)" : "scale(1)",
                transformOrigin: zoomOrigin,
              }}
              priority
            />
          </div>
          <div className="mt-4 grid grid-cols-5 gap-3">
            {images.slice(0, 5).map((image) => (
              <button
                key={image}
                onClick={() => setActiveImage(image)}
                className={`relative aspect-square overflow-hidden rounded-xl border ${
                  activeImage === image
                    ? "border-forestGreen ring-2 ring-forestGreen/20"
                    : "border-black/15"
                }`}
              >
                <Image src={image} alt={`${product.title} preview`} fill className="object-cover" />
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">
            Hover image to zoom • Click thumbnails to view more product photos
          </p>
        </div>

        <div>
          <p className="inline-flex rounded-full bg-forestGreen/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-forestGreen">
            {product.tag}
          </p>
          <h1 className="mt-4 text-4xl font-black text-foreground">{product.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-4 flex items-center gap-3">
            <p className="text-3xl font-black text-foreground">${product.price}</p>
            <p className="text-lg text-muted line-through">${product.originalPrice}</p>
          </div>
          <p className="mt-2 inline-flex items-center text-sm text-muted">
            <Star className="mr-1 size-4 fill-yellow-400 text-yellow-400" />
            {product.rating} ({product.reviews} verified reviews)
          </p>

          <div className="mt-6 rounded-2xl border border-black/10 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-foreground">Product highlights</p>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              <li>- Premium quality checked materials</li>
              <li>- Parent-approved and kid-friendly design</li>
              <li>- Easy returns within 7 days</li>
              <li>- Fast dispatch across India</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              onClick={() => addToCart(product)}
              className="inline-flex items-center rounded-full bg-forestGreen px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
            >
              <ShoppingCart className="mr-1.5 size-4" />
              Add to cart
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className="inline-flex items-center rounded-full border border-forestGreen/20 px-6 py-3 text-sm font-bold text-forestGreen transition hover:bg-forestGreen/10"
            >
              <Heart
                className={`mr-1.5 size-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`}
              />
              {isWishlisted ? "Wishlisted" : "Add to wishlist"}
            </button>
          </div>

          <div className="mt-8 rounded-2xl bg-forestGreen/5 p-4">
            <p className="inline-flex items-center text-sm font-semibold text-forestGreen">
              <Truck className="mr-1.5 size-4" />
              Free delivery on orders above $60
            </p>
            <p className="mt-1 text-sm text-forestGreen/75">
              Order today to receive it in 2-5 business days.
            </p>
          </div>
          <Link href="/shop" className="mt-6 inline-block text-sm font-bold text-forestGreen">
            ← Back to shop
          </Link>
        </div>
      </div>
    </div>
  );
}
