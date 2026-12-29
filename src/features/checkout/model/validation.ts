import { validateEmail } from "@/shared/lib";
import type { CheckoutFormValues } from "./formState";

export type CheckoutErrors = Partial<Record<keyof CheckoutFormValues, string>>;

export function validateCheckout(values: CheckoutFormValues): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (values.name.trim().length < 2) errors.name = "Enter your name";

  const emailError = validateEmail(values.email);
  if (emailError !== null) errors.email = emailError;

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 12) {
    errors.phone = "Enter a valid phone number";
  }

  // Only the fields of the chosen delivery method are checked
  if (values.deliveryMethod === "branch") {
    if (values.city.trim() === "") errors.city = "Enter a city";
    if (!/^\d+$/.test(values.branchNumber.trim())) {
      errors.branchNumber = "Enter the branch number";
    }
  }

  if (values.deliveryMethod === "courier") {
    if (values.city.trim() === "") errors.city = "Enter a city";
    if (values.street.trim() === "") errors.street = "Enter a street";
    if (values.building.trim() === "")
      errors.building = "Enter a building number";
  }

  if (values.comment.length > 500) {
    errors.comment = "The comment is too long (500 characters max)";
  }

  if (!values.agreed) errors.agreed = "You must accept the terms";

  return errors;
}
