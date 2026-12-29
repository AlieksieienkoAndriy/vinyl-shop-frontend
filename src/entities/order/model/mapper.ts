import type { Order, OrderDelivery, OrderDeliveryDto, OrderDto } from "./types";

function mapDelivery(dto: OrderDeliveryDto): OrderDelivery {
  switch (dto.method) {
    case "pickup":
      return { method: "pickup" };
    case "branch":
      return {
        method: "branch",
        city: dto.city,
        branchNumber: dto.branchNumber,
      };
    case "courier":
      return {
        method: "courier",
        city: dto.city,
        street: dto.street,
        building: dto.building,
        apartment: dto.apartment ?? null,
      };
  }
}

export function mapOrder(dto: OrderDto): Order {
  return {
    id: String(dto.id),
    number: dto.number,
    userId: dto.userId,
    status: dto.status,
    contact: {
      name: dto.contact.name,
      email: dto.contact.email,
      phone: dto.contact.phone,
    },
    delivery: mapDelivery(dto.delivery),
    comment: dto.comment ?? null,
    items: dto.items.map((item) => ({
      releaseId: item.releaseId,
      title: item.title,
      artistName: item.artistName,
      unitPrice: item.unitPrice,
      quantity: item.quantity,
    })),
    itemsTotal: dto.itemsTotal,
    deliveryCost: dto.deliveryCost,
    totalPrice: dto.totalPrice,
    createdAt: dto.createdAt,
  };
}
