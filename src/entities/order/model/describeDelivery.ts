import type { OrderDelivery } from "./types";

export function describeDelivery(delivery: OrderDelivery): string {
  switch (delivery.method) {
    case "pickup":
      return "Store pickup";
    case "branch":
      return `Carrier branch No. ${delivery.branchNumber}, ${delivery.city}`;
    case "courier": {
      const apartment =
        delivery.apartment === null ? "" : `, apt. ${delivery.apartment}`;
      return `Courier: ${delivery.street} ${delivery.building}${apartment}, ${delivery.city}`;
    }
  }
}
