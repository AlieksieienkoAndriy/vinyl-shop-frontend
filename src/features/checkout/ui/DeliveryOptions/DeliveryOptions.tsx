import { formatPrice } from "@/shared/lib";
import {
  DELIVERY_OPTIONS,
  getDeliveryCost,
  type DeliveryMethodCode,
} from "../../model/delivery";
import styles from "./DeliveryOptions.module.css";

interface DeliveryOptionsProps {
  value: DeliveryMethodCode;
  /** In kopecks: the price of delivery depends on it */
  itemsTotal: number;
  onChange: (method: DeliveryMethodCode) => void;
}

export function DeliveryOptions({
  value,
  itemsTotal,
  onChange,
}: DeliveryOptionsProps) {
  return (
    <div
      className={styles.options}
      role="radiogroup"
      aria-label="Delivery method"
    >
      {DELIVERY_OPTIONS.map((option) => {
        const cost = getDeliveryCost(option.value, itemsTotal);

        return (
          <label key={option.value} className={styles.option}>
            <input
              type="radio"
              name="delivery"
              value={option.value}
              checked={value === option.value}
              // option.value is already typed, so no string check is needed
              onChange={() => onChange(option.value)}
            />
            <span className={styles.optionName}>{option.label}</span>
            <span className={styles.optionPrice}>
              {cost === 0 ? "Free" : formatPrice(cost)}
            </span>
          </label>
        );
      })}
    </div>
  );
}
