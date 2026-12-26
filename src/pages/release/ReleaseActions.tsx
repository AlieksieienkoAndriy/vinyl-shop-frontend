import { useState } from "react";
import type { Release } from "@/entities/release";
import { AddToCartButton, useCart } from "@/features/cart";
import { QuantityStepper } from "@/shared/ui";
import styles from "./ReleasePage.module.css";

interface ReleaseActionsProps {
  release: Release;
}

export function ReleaseActions({ release }: ReleaseActionsProps) {
  const { getQuantity } = useCart();
  const [selected, setSelected] = useState(1);

  const inCart = getQuantity(release.id);
  const available = release.stock - inCart;

  // Derived value: the selection can never exceed what is still available
  const quantity = Math.min(selected, Math.max(available, 1));

  return (
    <div className={styles.actions}>
      {available > 0 && (
        <QuantityStepper
          value={quantity}
          max={available}
          onChange={setSelected}
        />
      )}
      <AddToCartButton release={release} quantity={quantity} />
      {inCart > 0 && <p className={styles.inCart}>In your cart: {inCart}</p>}
    </div>
  );
}
