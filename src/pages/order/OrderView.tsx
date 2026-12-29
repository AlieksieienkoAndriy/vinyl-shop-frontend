import { getOrderById } from "@/entities/order";
import { useAuth } from "@/features/auth";
import { getRequestErrorMessage } from "@/shared/api";
import { useRequest } from "@/shared/hooks";
import { ErrorState } from "@/shared/ui";
import { OrderDetails } from "./OrderDetails";
import { OrderNotFound } from "./OrderNotFound";

interface OrderViewProps {
  orderId: string;
}

export function OrderView({ orderId }: OrderViewProps) {
  const { user } = useAuth();
  const { state, retry } = useRequest(getOrderById, orderId);

  switch (state.status) {
    case "loading":
      return <p role="status">Loading order…</p>;
    case "notFound":
      return <OrderNotFound />;
    case "error":
      return (
        <ErrorState
          message={getRequestErrorMessage(
            state.error,
            "Failed to load the order. Please try again.",
          )}
          onRetry={retry}
        />
      );
    case "success":
      // A courtesy check only: the server must enforce this as well
      if (user === null || state.data.userId !== user.id) {
        return <OrderNotFound />;
      }
      return <OrderDetails order={state.data} />;
  }
}
