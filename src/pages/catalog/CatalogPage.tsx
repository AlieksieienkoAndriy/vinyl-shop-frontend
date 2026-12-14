import { ReleaseGrid } from "@/entities/release";
import { releases } from "./mockReleases";
import { Button } from "@/shared/ui";
import styles from "./CatalogPage.module.css";

export function CatalogPage() {
  const areReleasesAvailable = releases.length > 0;

  return (
    <>
      <h1 className={styles.title}>Catalog</h1>
      {areReleasesAvailable ? (
        <ReleaseGrid
          releases={releases}
          renderAction={(release) => (
            <Button disabled={release.stock === 0}>Add to cart</Button>
          )}
        />
      ) : (
        <p>No releases found.</p>
      )}
    </>
  );
}
