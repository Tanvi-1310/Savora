import { createContext, useContext } from "react";

import type { Dish } from "../types/menu";

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export interface CartContextValue {
  items: CartItem[];
  quantitiesByDishId: Record<number, number>;
  totalItems: number;
  subtotal: number;
  addItem: (dish: Dish) => void;
  incrementItem: (dishId: number) => void;
  decrementItem: (dishId: number) => void;
  removeItem: (dishId: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | undefined>(
  undefined
);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
