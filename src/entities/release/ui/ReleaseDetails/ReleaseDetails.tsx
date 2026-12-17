import { useState, type ReactNode } from "react";
import { formatPrice } from "@/shared/lib";
import { Badge } from "@/shared/ui";
import type { Release } from "../../model/types";
import { Tracklist } from "../Tracklist";
import styles from "./ReleaseDetails.module.css";

interface ReleaseDetailsProps {
  release: Release;
  action?: ReactNode;
}

export function ReleaseDetails({ release, action }: ReleaseDetailsProps) {
  const [hasImageError, setHasImageError] = useState(false);
  const isOutOfStock = release.stock === 0;

  return (
    <article className={styles.details}>
      {hasImageError ? (
        <div className={styles.coverPlaceholder}>No cover</div>
      ) : (
        <img
          className={styles.cover}
          src={release.coverUrl}
          alt={`${release.title} cover`}
          onError={() => setHasImageError(true)}
        />
      )}

      <div className={styles.content}>
        <div className={styles.info}>
          <h1 className={styles.title}>{release.title}</h1>
          <p className={styles.meta}>
            {release.artist.name} · {release.releaseYear}
          </p>
          <p className={styles.price}>{formatPrice(release.price)}</p>
          {isOutOfStock ? (
            <Badge variant="danger">Out of stock</Badge>
          ) : (
            <p className={styles.meta}>In stock</p>
          )}
          {action ? <div className={styles.actions}>{action}</div> : null}
        </div>

        <Tracklist tracks={release.tracklist} />
      </div>
    </article>
  );
}
