"use client";

import { useMemo } from "react";
import { useAppStore } from "@/store/use-app-store";

export function useCart() {
  const cart = useAppStore((state) => state.cart);

  const totalItems = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart],
  );
  const totalPrice = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  );

  return { items: cart, totalItems, totalPrice };
}
