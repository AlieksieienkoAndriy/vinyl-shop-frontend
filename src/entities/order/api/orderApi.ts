import { request } from "@/shared/api";
import { mapOrder } from "../model/mapper";
import type { NewOrder, Order, OrderDto } from "../model/types";

// A real backend generates the number, the date and the status itself.
// json-server does not, so the mock does it here and the UI never notices.
function createOrderNumber(): string {
  return `VR-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
}

export async function createOrder(
  order: NewOrder,
  signal?: AbortSignal,
): Promise<Order> {
  const body = {
    ...order,
    status: "NEW",
    number: createOrderNumber(),
    createdAt: new Date().toISOString(),
  };

  const dto = await request<OrderDto>("/orders", {
    method: "POST",
    body: JSON.stringify(body),
    signal,
  });

  return mapOrder(dto);
}

export async function getOrderById(
  id: string,
  signal?: AbortSignal,
): Promise<Order> {
  const dto = await request<OrderDto>(`/orders/${encodeURIComponent(id)}`, {
    signal,
  });
  return mapOrder(dto);
}

export async function getOrdersByUserId(
  userId: string,
  signal?: AbortSignal,
): Promise<Order[]> {
  const dtos = await request<OrderDto[]>(
    `/orders?userId=${encodeURIComponent(userId)}&_sort=createdAt&_order=desc`,
    { signal },
  );

  return dtos.map(mapOrder);
}
