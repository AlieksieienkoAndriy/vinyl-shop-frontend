import { classNames, formatPrice } from "@/shared/lib";
import { Button } from "@/shared/ui";
import type { CartTotals } from "../../model/cartLines";
import styles from "./CartSummary.module.css";

interface CartSummaryProps {
  totals: CartTotals;
  onClear: () => void;
}

export function CartSummary({ totals, onClear }: CartSummaryProps) {
  const isCheckoutBlocked = totals.totalQuantity === 0 || totals.hasUnavailable;

  return (
    <aside className={styles.summary} aria-label="Order summary">
      <p className={styles.row}>
        <span>Items</span>
        <span>{totals.totalQuantity}</span>
      </p>
      <p className={classNames(styles.row, styles.total)}>
        <span>Total</span>
        <span>{formatPrice(totals.totalPrice)}</span>
      </p>

      {/* Checkout appears in stage 11: for now the button does nothing */}
      <Button disabled={isCheckoutBlocked}>Checkout</Button>

      {totals.hasUnavailable && (
        <p className={styles.hint}>Remove unavailable items to continue.</p>
      )}

      <Button variant="secondary" onClick={onClear}>
        Clear cart
      </Button>
    </aside>
  );
}
