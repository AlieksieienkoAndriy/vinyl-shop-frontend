import type { Artist } from "@/entities/artist";
import { ReleaseGrid, type Release } from "@/entities/release";
import { Button, ImageWithFallback } from "@/shared/ui";
import styles from "./ArtistDetails.module.css";

interface ArtistDetailsProps {
  artist: Artist;
  releases: Release[];
}

export function ArtistDetails({ artist, releases }: ArtistDetailsProps) {
  return (
    <article className={styles.details}>
      <header className={styles.header}>
        <ImageWithFallback
          className={styles.photo}
          src={artist.photoUrl}
          alt={`${artist.name} photo`}
          fallbackText="No photo"
        />

        <div className={styles.info}>
          <h1 className={styles.name}>{artist.name}</h1>
          {artist.bio !== null && <p className={styles.bio}>{artist.bio}</p>}
        </div>
      </header>

      <section className={styles.releases}>
        <h2 className={styles.releasesTitle}>Releases ({releases.length})</h2>

        {releases.length > 0 ? (
          <ReleaseGrid
            releases={releases}
            renderAction={(release) => (
              <Button disabled={release.stock === 0}>Add to cart</Button>
            )}
          />
        ) : (
          <p>No releases of this artist in the store yet.</p>
        )}
      </section>
    </article>
  );
}
