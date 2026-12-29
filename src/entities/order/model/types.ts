export type OrderStatus =
  "NEW" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  NEW: "New",
  CONFIRMED: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

/** A snapshot: the order keeps the price and the title as they were at purchase time */
export interface OrderItem {
  releaseId: string;
  title: string;
  artistName: string;
  unitPrice: number;
  quantity: number;
}

// Discriminated union: the fields depend on the delivery method
export type OrderDelivery =
  | { method: "pickup" }
  | { method: "branch"; city: string; branchNumber: string }
  | {
      method: "courier";
      city: string;
      street: string;
      building: string;
      apartment: string | null;
    };

export interface OrderContact {
  name: string;
  email: string;
  phone: string;
}

export interface Order {
  id: string;
  number: string;
  userId: string;
  status: OrderStatus;
  contact: OrderContact;
  delivery: OrderDelivery;
  comment: string | null;
  items: OrderItem[];
  /** All sums are in kopecks */
  itemsTotal: number;
  deliveryCost: number;
  totalPrice: number;
  createdAt: string;
}

/** What the client sends; the server adds the rest */
export type NewOrder = Omit<Order, "id" | "number" | "status" | "createdAt">;

// What the server returns: ids may be numbers, optional fields may be missing
export type OrderDeliveryDto =
  | { method: "pickup" }
  | { method: "branch"; city: string; branchNumber: string }
  | {
      method: "courier";
      city: string;
      street: string;
      building: string;
      apartment?: string | null;
    };

export interface OrderDto extends Omit<Order, "id" | "delivery" | "comment"> {
  id: string | number;
  delivery: OrderDeliveryDto;
  comment?: string | null;
}
