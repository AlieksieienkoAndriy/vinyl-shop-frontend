import { EMPTY_CART } from "./cartReducer";
import type { CartItem, CartState } from "./types";

export const CART_STORAGE_KEY = "vinyl-shop:cart";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isCartItem(value: unknown): value is CartItem {
  return (
    isObject(value) &&
    typeof value.releaseId === "string" &&
    typeof value.quantity === "number" &&
    Number.isInteger(value.quantity) &&
    value.quantity >= 1
  );
}

/** Turns the raw string from storage into a valid CartState (never throws) */
export function readCart(raw: string | null): CartState {
  if (raw === null) return EMPTY_CART;

  try {
    const parsed: unknown = JSON.parse(raw);

    if (isObject(parsed) && Array.isArray(parsed.items)) {
      return { items: parsed.items.filter(isCartItem) };
    }
  } catch {
    // Corrupted JSON: fall through to the empty cart
  }

  return EMPTY_CART;
}
