import { classNames, formatPrice } from "@/shared/lib";
import styles from "./OrderSummary.module.css";

export interface OrderSummaryItem {
  key: string;
  title: string;
  quantity: number;
  /** In kopecks */
  total: number;
}

interface OrderSummaryProps {
  items: OrderSummaryItem[];
  itemsTotal: number;
  deliveryCost: number;
  totalPrice: number;
}

export function OrderSummary({
  items,
  itemsTotal,
  deliveryCost,
  totalPrice,
}: OrderSummaryProps) {
  return (
    <aside className={styles.summary} aria-label="Order summary">
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.key} className={styles.item}>
            <span className={styles.itemName}>
              {item.title} × {item.quantity}
            </span>
            <span>{formatPrice(item.total)}</span>
          </li>
        ))}
      </ul>

      <p className={styles.row}>
        <span>Items</span>
        <span>{formatPrice(itemsTotal)}</span>
      </p>
      <p className={styles.row}>
        <span>Delivery</span>
        <span>{deliveryCost === 0 ? "Free" : formatPrice(deliveryCost)}</span>
      </p>
      <p className={classNames(styles.row, styles.total)}>
        <span>Total</span>
        <span>{formatPrice(totalPrice)}</span>
      </p>
    </aside>
  );
}
