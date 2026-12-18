import type { ReactNode } from "react";
import { Link } from "react-router";
import { ROUTES } from "@/shared/config";
import { classNames, formatPrice } from "@/shared/lib";
import { Badge, ImageWithFallback } from "@/shared/ui";
import type { Release } from "../../model/types";
import styles from "./ReleaseCard.module.css";

interface ReleaseCardProps {
  release: Release;
  action?: ReactNode;
}

export function ReleaseCard({ release, action }: ReleaseCardProps) {
  const isOutOfStock = release.stock === 0;

  return (
    <article className={styles.releaseCard}>
      <div className={styles.coverWrapper}>
        <ImageWithFallback
          className={classNames(
            styles.cover,
            isOutOfStock && styles.coverOutOfStock,
          )}
          src={release.coverUrl}
          alt={`${release.title} cover`}
          fallbackText="No cover"
          loading="lazy"
        />

        {isOutOfStock && (
          <Badge variant="danger" className={styles.badgeOutOfStock}>
            Out of stock
          </Badge>
        )}
      </div>

      <div className={styles.body}>
        <h2 className={styles.title}>
          <Link
            className={styles.titleLink}
            to={ROUTES.release(release.id)}
            title={release.title}
          >
            {release.title}
          </Link>
        </h2>
        <p className={styles.description}>
          <Link
            className={styles.artistLink}
            to={ROUTES.artist(release.artist.id)}
          >
            {release.artist.name}
          </Link>{" "}
          · {release.releaseYear}
        </p>

        <div className={styles.footer}>
          <p className={styles.price}>{formatPrice(release.price)}</p>
          {action ? <div className={styles.action}>{action}</div> : null}
        </div>
      </div>
    </article>
  );
}
