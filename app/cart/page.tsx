"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { useCart } from "@/hooks/use-cart";
import { useAppStore } from "@/store/use-app-store";

export default function CartPage() {
  const { items, totalPrice } = useCart();
  const { removeFromCart, updateQuantity, clearCart } = useAppStore();

  if (items.length === 0) {
    return (
      <div className="section-shell py-10">
        <EmptyState
          title="Your cart is empty"
          description="Add premium picks from the shop and they will appear here."
        />
      </div>
    );
  }

  return (
    <div className="section-shell py-10">
      <h1 className="text-3xl font-black text-forestGreen">Your cart</h1>
      <div className="mt-6 grid gap-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-3 rounded-3xl border border-forestGreen/10 bg-white p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <div className="relative size-16 overflow-hidden rounded-2xl">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div>
                <h2 className="font-black text-forestGreen">{item.title}</h2>
                <p className="text-sm text-forestGreen/70">${item.price} each</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="rounded-full border border-forestGreen/20 px-3 py-1"
              >
                <Minus className="size-4" />
              </button>
              <span className="text-sm font-bold text-forestGreen">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="rounded-full border border-forestGreen/20 px-3 py-1"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="inline-flex items-center rounded-full border border-red-200 px-4 py-2 text-sm font-bold text-red-500"
            >
              <Trash2 className="mr-1.5 size-4" />
              Remove
            </button>
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-3xl border border-forestGreen/10 bg-white p-6">
        <p className="text-lg font-black text-forestGreen">Total: ${totalPrice.toFixed(2)}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/checkout" className="rounded-full bg-forestGreen px-6 py-3 text-sm font-bold text-white">
            Proceed to checkout
          </Link>
          <button
            onClick={clearCart}
            className="rounded-full border border-forestGreen/20 px-6 py-3 text-sm font-bold text-forestGreen"
          >
            Clear cart
          </button>
        </div>
      </div>
    </div>
  );
}
