import { Link } from "react-router";
import { ROUTES } from "@/shared/config";
import { classNames, formatPrice } from "@/shared/lib";
import { Badge, Button, ImageWithFallback, QuantityStepper } from "@/shared/ui";
import type { CartLine } from "../../model/cartLines";
import styles from "./CartLineItem.module.css";

interface CartLineItemProps {
  line: CartLine;
  onQuantityChange: (quantity: number) => void;
  onRemove: () => void;
}

export function CartLineItem({
  line,
  onQuantityChange,
  onRemove,
}: CartLineItemProps) {
  const { release } = line;
  const isUnavailable = line.status === "unavailable";

  return (
    <li
      className={classNames(
        styles.item,
        isUnavailable && styles.itemUnavailable,
      )}
    >
      <ImageWithFallback
        className={styles.cover}
        src={release.coverUrl}
        alt={`${release.title} cover`}
        fallbackText="No cover"
        loading="lazy"
      />

      <div className={styles.info}>
        <h2 className={styles.title}>
          <Link className={styles.titleLink} to={ROUTES.release(release.id)}>
            {release.title}
          </Link>
        </h2>
        <p className={styles.meta}>
          {release.artist.name} · {formatPrice(release.price)} each
        </p>

        <div className={styles.controls}>
          {isUnavailable ? (
            <Badge variant="danger">Out of stock</Badge>
          ) : (
            <>
              <QuantityStepper
                value={line.quantity}
                max={release.stock}
                onChange={onQuantityChange}
              />
              <p className={styles.lineTotal}>
                {formatPrice(release.price * line.quantity)}
              </p>
            </>
          )}

          <Button
            variant="secondary"
            aria-label={`Remove ${release.title} from cart`}
            onClick={onRemove}
          >
            Remove
          </Button>
        </div>
      </div>
    </li>
  );
}
