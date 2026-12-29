import { Link, useNavigate } from "react-router";
import {
  CartLineItem,
  CartSummary,
  getCartTotals,
  useCart,
  useCartReleases,
} from "@/features/cart";
import { getRequestErrorMessage } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { ErrorState } from "@/shared/ui";
import styles from "./CartPage.module.css";

export function CartPage() {
  const { items, setQuantity, removeFromCart, clearCart } = useCart();
  const { state, retry, lines, notices } = useCartReleases();
  const navigate = useNavigate();

  const noticesBlock =
    notices.length > 0 ? (
      <ul className={styles.notices} role="status">
        {notices.map((notice) => (
          <li key={notice}>{notice}</li>
        ))}
      </ul>
    ) : null;

  function renderContent() {
    // An empty cart needs no request and no catalog data
    if (items.length === 0) {
      return (
        <>
          {noticesBlock}
          <p>Your cart is empty.</p>
          <Link to={ROUTES.home}>Browse the catalog</Link>
        </>
      );
    }

    switch (state.status) {
      case "loading":
        return <p role="status">Loading your cart…</p>;
      case "notFound":
        return <p>Cart data not found.</p>;
      case "error":
        return (
          <ErrorState
            message={getRequestErrorMessage(
              state.error,
              "Failed to load your cart. Please try again.",
            )}
            onRetry={retry}
          />
        );
      case "success":
        return (
          <>
            {noticesBlock}
            <div className={styles.layout}>
              <ul className={styles.list}>
                {lines.map((line) => (
                  <CartLineItem
                    key={line.release.id}
                    line={line}
                    onQuantityChange={(quantity) =>
                      setQuantity(line.release, quantity)
                    }
                    onRemove={() => removeFromCart(line.release.id)}
                  />
                ))}
              </ul>
              <CartSummary
                totals={getCartTotals(lines)}
                onClear={clearCart}
                onCheckout={() => navigate(ROUTES.checkout)}
              />
            </div>
          </>
        );
    }
  }

  return (
    <>
      <h1 className={styles.title}>Cart</h1>

      {renderContent()}
    </>
  );
}
