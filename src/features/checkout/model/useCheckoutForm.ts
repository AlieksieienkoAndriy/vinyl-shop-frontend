import { useReducer, useState } from "react";
import type { User } from "@/entities/user";
import {
  checkoutReducer,
  getInitialValues,
  type CheckoutFormValues,
} from "./formState";
import { validateCheckout, type CheckoutErrors } from "./validation";

export function useCheckoutForm(user: User) {
  // The third argument is an init function: it runs once with `user`
  const [values, dispatch] = useReducer(
    checkoutReducer,
    user,
    getInitialValues,
  );
  const [submitCount, setSubmitCount] = useState(0);

  // Derived data: always in sync with the values, never stored in state
  const allErrors = validateCheckout(values);

  // Errors are shown only after the first submit attempt,
  // then they update live while the user fixes the fields
  const errors: CheckoutErrors = submitCount > 0 ? allErrors : {};

  function setField<K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K],
  ) {
    dispatch({ type: "setField", field, value });
  }

  /** Counts the attempt and tells whether the form is valid */
  function attemptSubmit(): boolean {
    setSubmitCount((prev) => prev + 1);
    return Object.keys(allErrors).length === 0;
  }

  return { values, errors, submitCount, setField, attemptSubmit };
}
