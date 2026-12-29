import { useEffect, useId, useRef, type FormEvent } from "react";
import { classNames } from "@/shared/lib";
import { Button, TextField } from "@/shared/ui";
import type { CheckoutFormValues } from "../../model/formState";
import type { CheckoutErrors } from "../../model/validation";
import { DeliveryOptions } from "../DeliveryOptions";
import styles from "./CheckoutForm.module.css";

const COMMENT_MAX_LENGTH = 500;

interface CheckoutFormProps {
  values: CheckoutFormValues;
  errors: CheckoutErrors;
  submitCount: number;
  isSubmitting: boolean;
  submitError: string | null;
  itemsTotal: number;
  onFieldChange: <K extends keyof CheckoutFormValues>(
    field: K,
    value: CheckoutFormValues[K],
  ) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function CheckoutForm({
  values,
  errors,
  submitCount,
  isSubmitting,
  submitError,
  itemsTotal,
  onFieldChange,
  onSubmit,
}: CheckoutFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const id = useId();
  const commentId = `${id}-comment`;
  const commentErrorId = `${id}-comment-error`;
  const agreedErrorId = `${id}-agreed-error`;

  // After a failed submit the errors are already rendered, so the invalid
  // fields carry aria-invalid. A handler could not see that yet: the state
  // update is applied after it. That is why the search runs in an effect.
  useEffect(() => {
    if (submitCount === 0) return;

    formRef.current
      ?.querySelector<HTMLElement>('[aria-invalid="true"]')
      ?.focus();
  }, [submitCount]);

  const hasCommentError = errors.comment !== undefined;
  const hasAgreedError = errors.agreed !== undefined;

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate>
      <fieldset className={styles.section}>
        <legend className={styles.legend}>Contact</legend>

        <TextField
          label="Name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          onChange={(event) => onFieldChange("name", event.target.value)}
        />

        <div className={styles.row}>
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            value={values.email}
            error={errors.email}
            onChange={(event) => onFieldChange("email", event.target.value)}
          />
          <TextField
            label="Phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            error={errors.phone}
            onChange={(event) => onFieldChange("phone", event.target.value)}
          />
        </div>
      </fieldset>

      <fieldset className={styles.section}>
        <legend className={styles.legend}>Delivery</legend>

        <DeliveryOptions
          value={values.deliveryMethod}
          itemsTotal={itemsTotal}
          onChange={(method) => onFieldChange("deliveryMethod", method)}
        />

        {values.deliveryMethod === "branch" && (
          <div className={styles.row}>
            <TextField
              label="City"
              autoComplete="address-level2"
              value={values.city}
              error={errors.city}
              onChange={(event) => onFieldChange("city", event.target.value)}
            />
            <TextField
              label="Branch number"
              inputMode="numeric"
              value={values.branchNumber}
              error={errors.branchNumber}
              onChange={(event) =>
                onFieldChange("branchNumber", event.target.value)
              }
            />
          </div>
        )}

        {values.deliveryMethod === "courier" && (
          <>
            <div className={styles.row}>
              <TextField
                label="City"
                autoComplete="address-level2"
                value={values.city}
                error={errors.city}
                onChange={(event) => onFieldChange("city", event.target.value)}
              />
              <TextField
                label="Street"
                autoComplete="address-line1"
                value={values.street}
                error={errors.street}
                onChange={(event) =>
                  onFieldChange("street", event.target.value)
                }
              />
            </div>
            <div className={styles.row}>
              <TextField
                label="Building"
                value={values.building}
                error={errors.building}
                onChange={(event) =>
                  onFieldChange("building", event.target.value)
                }
              />
              <TextField
                label="Apartment (optional)"
                value={values.apartment}
                error={errors.apartment}
                onChange={(event) =>
                  onFieldChange("apartment", event.target.value)
                }
              />
            </div>
          </>
        )}
      </fieldset>

      <fieldset className={styles.section}>
        <legend className={styles.legend}>Details</legend>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={commentId}>
            Comment (optional)
          </label>
          <textarea
            id={commentId}
            className={classNames(
              styles.textarea,
              hasCommentError && styles.controlInvalid,
            )}
            value={values.comment}
            aria-invalid={hasCommentError || undefined}
            aria-describedby={hasCommentError ? commentErrorId : undefined}
            onChange={(event) => onFieldChange("comment", event.target.value)}
          />
          <p className={styles.label}>
            {COMMENT_MAX_LENGTH - values.comment.length} characters left
          </p>
          {hasCommentError && (
            <p id={commentErrorId} className={styles.error} role="alert">
              {errors.comment}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label className={styles.checkbox}>
            <input
              type="checkbox"
              checked={values.agreed}
              aria-invalid={hasAgreedError || undefined}
              aria-describedby={hasAgreedError ? agreedErrorId : undefined}
              onChange={(event) =>
                onFieldChange("agreed", event.target.checked)
              }
            />
            I accept the terms
          </label>
          {hasAgreedError && (
            <p id={agreedErrorId} className={styles.error} role="alert">
              {errors.agreed}
            </p>
          )}
        </div>
      </fieldset>

      {submitError !== null && (
        <p className={styles.error} role="alert">
          {submitError}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Placing order…" : "Place order"}
      </Button>
    </form>
  );
}
