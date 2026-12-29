import { Link } from "react-router";
import {
  describeDelivery,
  ORDER_STATUS_LABELS,
  OrderSummary,
  type Order,
} from "@/entities/order";
import { ROUTES } from "@/shared/config";
import { formatDate } from "@/shared/lib";
import styles from "./OrderPage.module.css";

interface OrderDetailsProps {
  order: Order;
}

export function OrderDetails({ order }: OrderDetailsProps) {
  return (
    <>
      <h1 className={styles.title}>Thank you for your order!</h1>
      <p>
        Order {order.number} · {ORDER_STATUS_LABELS[order.status]} ·{" "}
        {formatDate(order.createdAt)}
      </p>

      <div className={styles.layout}>
        <section>
          <h2>Contact</h2>
          <p>{order.contact.name}</p>
          <p>
            {order.contact.email} · {order.contact.phone}
          </p>

          <h2>Delivery</h2>
          <p>{describeDelivery(order.delivery)}</p>

          {order.comment !== null && (
            <>
              <h2>Comment</h2>
              <p>{order.comment}</p>
            </>
          )}
        </section>

        <OrderSummary
          items={order.items.map((item) => ({
            key: item.releaseId,
            title: item.title,
            quantity: item.quantity,
            total: item.unitPrice * item.quantity,
          }))}
          itemsTotal={order.itemsTotal}
          deliveryCost={order.deliveryCost}
          totalPrice={order.totalPrice}
        />
      </div>

      <p>
        <Link to={ROUTES.home}>Continue shopping</Link>
      </p>
    </>
  );
}
