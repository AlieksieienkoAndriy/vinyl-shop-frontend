import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import type { Release } from "../../model/types";
import styles from "./ReleaseCard.module.css";
import { Badge } from "@/shared/ui";
import { ROUTES } from "@/shared/config";
import { classNames, formatPrice } from "@/shared/lib";

interface ReleaseCardProps {
  release: Release;
  action?: ReactNode;
}

export function ReleaseCard({ release, action }: ReleaseCardProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const isOutOfStock = release.stock === 0;

  return (
    <article className={styles.releaseCard}>
      <div className={styles.coverWrapper}>
        {hasImageError ? (
          <div className={styles.coverPlaceholder}>No cover</div>
        ) : (
          <img
            className={classNames(
              styles.cover,
              isOutOfStock && styles.coverOutOfStock,
            )}
            src={release.coverUrl}
            alt={`${release.title} cover`}
            loading="lazy"
            onError={() => setHasImageError(true)}
          />
        )}

        {isOutOfStock && (
          <Badge variant="danger" className={styles.badgeOutOfStock}>
            Out of stock
          </Badge>
        )}
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link
            className={styles.link}
            to={ROUTES.release(release.id)}
            title={release.title}
          >
            {release.title}
          </Link>
        </h2>
        <p className={styles.description}>
          {release.artist.name} · {release.releaseYear}
        </p>

        <div className={styles.footer}>
          <p className={styles.price}>{formatPrice(release.price)}</p>
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
      </div>
    </article>
  );
}
