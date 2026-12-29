import { Link } from "react-router";
import { getOrdersByUserId, ORDER_STATUS_LABELS } from "@/entities/order";
import { getRequestErrorMessage } from "@/shared/api";
import { ROUTES } from "@/shared/config";
import { useRequest } from "@/shared/hooks";
import { formatDate, formatPrice } from "@/shared/lib";
import { ErrorState } from "@/shared/ui";
import styles from "./ProfilePage.module.css";

interface OrderHistoryProps {
  userId: string;
}

export function OrderHistory({ userId }: OrderHistoryProps) {
  const { state, retry } = useRequest(getOrdersByUserId, userId);

  switch (state.status) {
    case "loading":
      return <p role="status">Loading your orders…</p>;
    case "notFound":
      return <p>You have no orders yet.</p>;
    case "error":
      return (
        <ErrorState
          message={getRequestErrorMessage(
            state.error,
            "Failed to load your orders. Please try again.",
          )}
          onRetry={retry}
        />
      );
    case "success":
      if (state.data.length === 0) {
        return <p>You have no orders yet.</p>;
      }

      return (
        <ul className={styles.history}>
          {state.data.map((order) => (
            <li key={order.id} className={styles.historyItem}>
              <Link to={ROUTES.order(order.id)}>{order.number}</Link>
              <span>{formatDate(order.createdAt)}</span>
              <span>{ORDER_STATUS_LABELS[order.status]}</span>
              <span>{formatPrice(order.totalPrice)}</span>
            </li>
          ))}
        </ul>
      );
  }
}
