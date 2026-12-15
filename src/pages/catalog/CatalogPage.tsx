import { getReleases, ReleaseGrid, type Release } from "@/entities/release";
import { Button } from "@/shared/ui";
import styles from "./CatalogPage.module.css";
import { useEffect, useState } from "react";

type CatalogState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; releases: Release[] };

export function CatalogPage() {
  const [requestState, setRequestState] = useState<CatalogState>({
    status: "loading",
  });

  useEffect(() => {
    getReleases()
      .then((releases) => {
        setRequestState({ status: "success", releases });
      })
      .catch((error) => {
        setRequestState({
          status: "error",
          message: "Failed to load releases. Please try again.",
        });
        console.error(error);
      });
  }, []);

  function renderContent() {
    switch (requestState.status) {
      case "loading":
        return <p role="status">Loading releases...</p>;
      case "error":
        return <p role="alert">{requestState.message}</p>;
      case "success":
        if (requestState.releases.length === 0) {
          return <p>No releases found.</p>;
        }
        return (
          <ReleaseGrid
            releases={requestState.releases}
            renderAction={(release) => (
              <Button disabled={release.stock === 0}>Add to cart</Button>
            )}
          />
        );
    }
  }

  return (
    <>
      <h1 className={styles.title}>Catalog</h1>

      {renderContent()}
    </>
  );
}
