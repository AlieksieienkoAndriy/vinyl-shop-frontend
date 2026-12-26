import type { CartAction, CartState } from "./types";

export const EMPTY_CART: CartState = { items: [] };

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "add": {
      const { releaseId, quantity, stock } = action;
      if (!Number.isInteger(quantity) || quantity < 1 || stock < 1)
        return state;

      const existing = state.items.find((item) => item.releaseId === releaseId);

      if (existing === undefined) {
        const item = { releaseId, quantity: Math.min(quantity, stock) };
        return { items: [...state.items, item] };
      }

      const nextQuantity = Math.min(existing.quantity + quantity, stock);
      return {
        items: state.items.map((item) =>
          item.releaseId === releaseId
            ? { ...item, quantity: nextQuantity }
            : item,
        ),
      };
    }

    case "setQuantity": {
      const { releaseId, quantity, stock } = action;
      if (!Number.isInteger(quantity)) return state;

      // Less than 1 means "remove the position"
      if (quantity < 1) {
        return {
          items: state.items.filter((item) => item.releaseId !== releaseId),
        };
      }

      if (
        stock < 1 ||
        !state.items.some((item) => item.releaseId === releaseId)
      ) {
        return state;
      }

      return {
        items: state.items.map((item) =>
          item.releaseId === releaseId
            ? { ...item, quantity: Math.min(quantity, stock) }
            : item,
        ),
      };
    }

    case "remove":
      return {
        items: state.items.filter(
          (item) => item.releaseId !== action.releaseId,
        ),
      };

    case "clear":
      return EMPTY_CART;
  }
}

export function getTotalQuantity(state: CartState): number {
  return state.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getItemQuantity(state: CartState, releaseId: string): number {
  return (
    state.items.find((item) => item.releaseId === releaseId)?.quantity ?? 0
  );
}
