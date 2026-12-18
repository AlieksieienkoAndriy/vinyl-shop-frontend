import type { ReactNode } from "react";
import { Link } from "react-router";
import { ROUTES } from "@/shared/config";
import { formatPrice } from "@/shared/lib";
import { Badge, ImageWithFallback } from "@/shared/ui";
import type { Release } from "../../model/types";
import { Tracklist } from "../Tracklist";
import styles from "./ReleaseDetails.module.css";

interface ReleaseDetailsProps {
  release: Release;
  action?: ReactNode;
}

export function ReleaseDetails({ release, action }: ReleaseDetailsProps) {
  const isOutOfStock = release.stock === 0;

  return (
    <article className={styles.details}>
      <ImageWithFallback
        className={styles.cover}
        src={release.coverUrl}
        alt={`${release.title} cover`}
        fallbackText="No cover"
      />

      <div className={styles.content}>
        <div className={styles.info}>
          <h1 className={styles.title}>{release.title}</h1>
          <p className={styles.meta}>
            <Link className={styles.link} to={ROUTES.artist(release.artist.id)}>
              {release.artist.name}
            </Link>{" "}
            · {release.releaseYear}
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
