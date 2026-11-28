import { useCallback, useMemo, useState, type ReactNode } from "react";

import {
  CartContext,
  type CartContextValue,
  type CartItem,
} from "./cartContextObject";
import { menuItems } from "../data/menu";
import type { Dish } from "../types/menu";

const menuLookup = new Map<number, Dish>(menuItems.map((dish) => [dish.id, dish]));

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = useCallback((dish: Dish) => {
    const canonicalDish = menuLookup.get(dish.id) ?? dish;
    if (!canonicalDish.available) return;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => entry.dish.id === canonicalDish.id
      );
      if (existingIndex === -1) {
        return [...prev, { dish: canonicalDish, quantity: 1 }];
      }
      return prev.map((entry, idx) =>
        idx === existingIndex
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry
      );
    });
  }, []);

  const incrementItem = useCallback((dishId: number) => {
    setItems((prev) =>
      prev.map((entry) => {
        if (entry.dish.id !== dishId) return entry;
        if (!entry.dish.available) return entry;
        return { ...entry, quantity: entry.quantity + 1 };
      })
    );
  }, []);

  const decrementItem = useCallback((dishId: number) => {
    setItems((prev) =>
      prev.flatMap((entry) => {
        if (entry.dish.id !== dishId) return [entry];
        const nextQty = entry.quantity - 1;
        return nextQty > 0 ? [{ ...entry, quantity: nextQty }] : [];
      })
    );
  }, []);

  const removeItem = useCallback((dishId: number) => {
    setItems((prev) => prev.filter((entry) => entry.dish.id !== dishId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const quantitiesByDishId = useMemo(() => {
    const map: Record<number, number> = {};
    for (const entry of items) {
      map[entry.dish.id] = entry.quantity;
    }
    return map;
  }, [items]);

  const { totalItems, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, entry) => {
        acc.totalItems += entry.quantity;
        acc.subtotal += entry.dish.price * entry.quantity;
        return acc;
      },
      { totalItems: 0, subtotal: 0 }
    );
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      quantitiesByDishId,
      totalItems,
      subtotal,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    }),
    [
      items,
      quantitiesByDishId,
      totalItems,
      subtotal,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
