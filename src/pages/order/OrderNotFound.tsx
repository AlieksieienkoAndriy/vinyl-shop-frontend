import { Link } from "react-router";
import { ROUTES } from "@/shared/config";

export function OrderNotFound() {
  return (
    <>
      <h1>Order not found</h1>
      <p>This order does not exist.</p>
      <Link to={ROUTES.home}>Back to catalog</Link>
    </>
  );
}
