import { getReleases, ReleaseGrid, type Release } from "@/entities/release";
import { Button } from "@/shared/ui";
import styles from "./CatalogPage.module.css";
import { useEffect, useState } from "react";
import { ApiError, isAbortError } from "@/shared/api";

type CatalogState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; releases: Release[] };

function getErrorMessage(error: unknown) {
  return error instanceof ApiError && error.status === 0
    ? "Cannot reach the server. Check your connection and try again."
    : "Failed to load releases. Please try again.";
}

export function CatalogPage() {
  const [requestState, setRequestState] = useState<CatalogState>({
    status: "loading",
  });

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getReleases(controller.signal)
      .then((releases) => {
        setRequestState({ status: "success", releases });
      })
      .catch((error: unknown) => {
        if (isAbortError(error)) return;

        setRequestState({
          status: "error",
          message: getErrorMessage(error),
        });
        console.error(error);
      });

    return () => controller.abort();
  }, [attempt]);

  const handleRetry = () => {
    setRequestState({ status: "loading" });
    setAttempt((prev) => prev + 1);
  };

  const renderContent = () => {
    switch (requestState.status) {
      case "loading":
        return <p role="status">Loading releases...</p>;
      case "error":
        return (
          <>
            <p role="alert">{requestState.message}</p>
            <Button variant="secondary" onClick={handleRetry}>
              Try again
            </Button>
          </>
        );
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
  };

  return (
    <>
      <h1 className={styles.title}>Catalog</h1>

      {renderContent()}
    </>
  );
}
