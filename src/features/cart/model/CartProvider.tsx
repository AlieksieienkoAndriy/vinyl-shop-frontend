import { useMemo, type ReactNode } from "react";
import { usePersistedReducer } from "@/shared/hooks";
import { CartContext, type CartContextValue } from "./cartContext";
import { cartReducer, getItemQuantity, getTotalQuantity } from "./cartReducer";
import { CART_STORAGE_KEY, readCart } from "./cartStorage";

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = usePersistedReducer(
    cartReducer,
    CART_STORAGE_KEY,
    readCart,
  );

  // Without useMemo a new object on every render would re-render all consumers
  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      totalQuantity: getTotalQuantity(state),
      getQuantity: (releaseId) => getItemQuantity(state, releaseId),
      addToCart: (release, quantity = 1) =>
        dispatch({
          type: "add",
          releaseId: release.id,
          quantity,
          stock: release.stock,
        }),
      setQuantity: (release, quantity) =>
        dispatch({
          type: "setQuantity",
          releaseId: release.id,
          quantity,
          stock: release.stock,
        }),
      removeFromCart: (releaseId) => dispatch({ type: "remove", releaseId }),
      clearCart: () => dispatch({ type: "clear" }),
    }),
    [state, dispatch],
  );

  // React 19 also allows <CartContext value={value}>; .Provider works in every version
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
