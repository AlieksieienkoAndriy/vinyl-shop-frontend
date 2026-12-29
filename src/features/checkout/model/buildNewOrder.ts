import type { NewOrder, OrderDelivery } from "@/entities/order";
import type { User } from "@/entities/user";
import type { CartLine } from "@/features/cart";
import { getDeliveryCost } from "./delivery";
import type { CheckoutFormValues } from "./formState";

function buildDelivery(values: CheckoutFormValues): OrderDelivery {
  switch (values.deliveryMethod) {
    case "pickup":
      return { method: "pickup" };
    case "branch":
      return {
        method: "branch",
        city: values.city.trim(),
        branchNumber: values.branchNumber.trim(),
      };
    case "courier": {
      const apartment = values.apartment.trim();
      return {
        method: "courier",
        city: values.city.trim(),
        street: values.street.trim(),
        building: values.building.trim(),
        apartment: apartment === "" ? null : apartment,
      };
    }
  }
}

export function getItemsTotal(lines: CartLine[]): number {
  return lines
    .filter((line) => line.status !== "unavailable")
    .reduce((sum, line) => sum + line.release.price * line.quantity, 0);
}

export function buildNewOrder(
  values: CheckoutFormValues,
  user: User,
  lines: CartLine[],
): NewOrder {
  const items = lines
    .filter((line) => line.status !== "unavailable")
    .map((line) => ({
      releaseId: line.release.id,
      title: line.release.title,
      artistName: line.release.artist.name,
      unitPrice: line.release.price,
      quantity: line.quantity,
    }));

  const itemsTotal = getItemsTotal(lines);
  const deliveryCost = getDeliveryCost(values.deliveryMethod, itemsTotal);
  const comment = values.comment.trim();

  return {
    userId: user.id,
    contact: {
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    },
    delivery: buildDelivery(values),
    comment: comment === "" ? null : comment,
    items,
    itemsTotal,
    deliveryCost,
    totalPrice: itemsTotal + deliveryCost,
  };
}
