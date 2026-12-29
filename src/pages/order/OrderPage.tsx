import { useParams } from "react-router";
import { OrderNotFound } from "./OrderNotFound";
import { OrderView } from "./OrderView";

export function OrderPage() {
  const { id } = useParams();

  return id ? <OrderView key={id} orderId={id} /> : <OrderNotFound />;
}
