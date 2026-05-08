"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/mock-data";

type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

type AppStore = {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (item: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (item: Product) => void;
};

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      cart: [],
      wishlist: [],
      addToCart: (item) =>
        set((state) => {
          const existing = state.cart.find((cartItem) => cartItem.id === item.id);

          if (existing) {
            return {
              cart: state.cart.map((cartItem) =>
                cartItem.id === item.id
                  ? { ...cartItem, quantity: cartItem.quantity + 1 }
                  : cartItem,
              ),
            };
          }

          return {
            cart: [
              ...state.cart,
              {
                id: item.id,
                title: item.title,
                price: item.price,
                image: item.images?.[0] ?? item.image,
                quantity: 1,
              },
            ],
          };
        }),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item,
          ),
        })),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (item) =>
        set((state) => {
          const exists = state.wishlist.some((wishlistItem) => wishlistItem.id === item.id);
          return {
            wishlist: exists
              ? state.wishlist.filter((wishlistItem) => wishlistItem.id !== item.id)
              : [...state.wishlist, item],
          };
        }),
    }),
    { name: "kiddynest-store" },
  ),
);
