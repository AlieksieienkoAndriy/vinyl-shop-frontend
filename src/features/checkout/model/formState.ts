import type { User } from "@/entities/user";
import type { DeliveryMethodCode } from "./delivery";

export interface CheckoutFormValues {
  name: string;
  email: string;
  phone: string;
  deliveryMethod: DeliveryMethodCode;
  city: string;
  branchNumber: string;
  street: string;
  building: string;
  apartment: string;
  comment: string;
  agreed: boolean;
}

// One union member per field: `value` always has the type of its `field`
export interface SetFieldAction<
  K extends keyof CheckoutFormValues = keyof CheckoutFormValues,
> {
  type: "setField";
  field: K;
  value: CheckoutFormValues[K];
}

export type CheckoutAction = SetFieldAction;

export function getInitialValues(user: User): CheckoutFormValues {
  return {
    name: user.name,
    email: user.email,
    phone: "",
    deliveryMethod: "pickup",
    city: "",
    branchNumber: "",
    street: "",
    building: "",
    apartment: "",
    comment: "",
    agreed: false,
  };
}

export function checkoutReducer(
  state: CheckoutFormValues,
  action: CheckoutAction,
): CheckoutFormValues {
  return { ...state, [action.field]: action.value };
}
