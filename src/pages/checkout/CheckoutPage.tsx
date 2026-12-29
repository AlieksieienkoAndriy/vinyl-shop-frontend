import { useState, type FormEvent } from "react";
import { Navigate } from "react-router";
import { createOrder } from "@/entities/order";
import { OrderSummary } from "@/entities/order";
import type { User } from "@/entities/user";
import { useAuth } from "@/features/auth";
import { getCartTotals, useCart, useCartReleases } from "@/features/cart";
import {
  buildNewOrder,
  CheckoutForm,
  getDeliveryCost,
  getItemsTotal,
  useCheckoutForm,
} from "@/features/checkout";
import { getRequestErrorMessage } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { ErrorState } from "@/shared/ui";
import styles from "./CheckoutPage.module.css";

interface CheckoutViewProps {
  user: User;
}

function CheckoutView({ user }: CheckoutViewProps) {
  const { items, clearCart } = useCart();
  const { state, retry, lines } = useCartReleases();
  const { values, errors, submitCount, setField, attemptSubmit } =
    useCheckoutForm(user);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  // 1. The order has just been placed. This check goes first: clearCart()
  //    empties the cart, and without it the page would redirect to the cart
  if (placedOrderId !== null) {
    return <Navigate to={ROUTES.order(placedOrderId)} replace />;
  }

  // 2. Nothing to order
  if (items.length === 0) {
    return <Navigate to={ROUTES.cart} replace />;
  }

  // 3. The catalog data is not ready
  if (state.status === "loading") {
    return <p role="status">Loading your order…</p>;
  }

  if (state.status === "error") {
    return (
      <ErrorState
        message={getRequestErrorMessage(
          state.error,
          "Failed to load your cart. Please try again.",
        )}
        onRetry={retry}
      />
    );
  }

  if (state.status === "notFound") {
    return <Navigate to={ROUTES.cart} replace />;
  }

  // 4. Unavailable items block the checkout: the user must fix the cart first
  const totals = getCartTotals(lines);

  if (totals.hasUnavailable || totals.totalQuantity === 0) {
    return <Navigate to={ROUTES.cart} replace />;
  }

  // Derived data: calculated on every render, never stored
  const orderLines = lines.filter((line) => line.status !== "unavailable");
  const itemsTotal = getItemsTotal(lines);
  const deliveryCost = getDeliveryCost(values.deliveryMethod, itemsTotal);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    if (!attemptSubmit()) return; // errors are shown, no request

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const order = await createOrder(buildNewOrder(values, user, lines));

      // The redirect is derived from this state, not called imperatively
      setPlacedOrderId(order.id);
      clearCart();
    } catch (error) {
      console.error(error);
      setSubmitError(
        getRequestErrorMessage(
          error,
          "Could not place the order. Please try again.",
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <h1 className={styles.title}>Checkout</h1>

      <div className={styles.layout}>
        <CheckoutForm
          values={values}
          errors={errors}
          submitCount={submitCount}
          isSubmitting={isSubmitting}
          submitError={submitError}
          itemsTotal={itemsTotal}
          onFieldChange={setField}
          onSubmit={handleSubmit}
        />

        <OrderSummary
          items={orderLines.map((line) => ({
            key: line.release.id,
            title: line.release.title,
            quantity: line.quantity,
            total: line.release.price * line.quantity,
          }))}
          itemsTotal={itemsTotal}
          deliveryCost={deliveryCost}
          totalPrice={itemsTotal + deliveryCost}
        />
      </div>
    </>
  );
}

export function CheckoutPage() {
  const { user } = useAuth();

  // The route is protected, but TypeScript does not know it
  if (user === null) return null;

  return <CheckoutView user={user} />;
}
