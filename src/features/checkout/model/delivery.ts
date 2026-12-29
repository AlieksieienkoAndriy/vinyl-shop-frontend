export const DELIVERY_OPTIONS = [
  { value: "pickup", label: "Store pickup" },
  { value: "branch", label: "Carrier branch" },
  { value: "courier", label: "Courier" },
] as const;

export type DeliveryMethodCode = (typeof DELIVERY_OPTIONS)[number]["value"];

export function isDeliveryMethod(value: string): value is DeliveryMethodCode {
  return DELIVERY_OPTIONS.some((option) => option.value === value);
}

/** In kopecks. Record forces a price for every method */
const BASE_COST: Record<DeliveryMethodCode, number> = {
  pickup: 0,
  branch: 8000,
  courier: 15000,
};

export const FREE_DELIVERY_FROM = 300000;

export function getDeliveryCost(
  method: DeliveryMethodCode,
  itemsTotal: number,
): number {
  if (method === "pickup") return 0;
  return itemsTotal >= FREE_DELIVERY_FROM ? 0 : BASE_COST[method];
}
