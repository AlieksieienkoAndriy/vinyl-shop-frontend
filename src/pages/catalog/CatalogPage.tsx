import { getReleases, ReleaseGrid } from "@/entities/release";
import {
  CatalogFilters,
  filterReleases,
  useCatalogFilters,
} from "@/features/catalog-filters";
import { getRequestErrorMessage } from "@/shared/api";
import { useRequest } from "@/shared/hooks";
import { Button, ErrorState } from "@/shared/ui";
import styles from "./CatalogPage.module.css";

// Declared at module level on purpose: its identity never changes,
// so useRequest does not re-run the request on every render.
// The catalog has no argument, so the first parameter is unused.
function loadReleases(_arg: undefined, signal: AbortSignal) {
  return getReleases(signal);
}

export function CatalogPage() {
  const { state, retry } = useRequest(loadReleases, undefined);
  const { filters, appliedFilters, updateFilters, resetFilters } =
    useCatalogFilters();

  function renderContent() {
    switch (state.status) {
      case "loading":
        return <p role="status">Loading releases…</p>;
      case "notFound":
        return <p>Releases not found.</p>;
      case "error":
        return (
          <ErrorState
            message={getRequestErrorMessage(
              state.error,
              "Failed to load releases. Please try again.",
            )}
            onRetry={retry}
          />
        );
      case "success": {
        if (state.data.length === 0) {
          return <p>No releases found.</p>;
        }

        // Derived data: computed on every render, never stored in state
        const visibleReleases = filterReleases(state.data, appliedFilters);

        if (visibleReleases.length === 0) {
          return (
            <>
              <p>No releases match your filters.</p>
              <Button variant="secondary" onClick={resetFilters}>
                Reset filters
              </Button>
            </>
          );
        }

        return (
          <>
            <p className={styles.count}>
              Showing {visibleReleases.length} of {state.data.length} releases
            </p>
            <ReleaseGrid
              releases={visibleReleases}
              renderAction={(release) => (
                <Button disabled={release.stock === 0}>Add to cart</Button>
              )}
            />
          </>
        );
      }
    }
  }

  return (
    <>
      <h1 className={styles.title}>Catalog</h1>

      <CatalogFilters
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {renderContent()}
    </>
  );
}
