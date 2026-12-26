import { createContext } from "react";
import type { Release } from "@/entities/release";
import type { CartItem } from "./types";

export interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  getQuantity: (releaseId: string) => number;
  addToCart: (release: Release, quantity?: number) => void;
  setQuantity: (release: Release, quantity: number) => void;
  removeFromCart: (releaseId: string) => void;
  clearCart: () => void;
}

// null by default: there is no sensible value outside the provider
export const CartContext = createContext<CartContextValue | null>(null);
