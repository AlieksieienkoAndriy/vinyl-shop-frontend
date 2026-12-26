import { useMemo } from "react";
import { getReleases, ReleaseGrid, type Release } from "@/entities/release";
import {
  CatalogFilters,
  filterReleases,
  useCatalogFilters,
} from "@/features/catalog-filters";
import { getRequestErrorMessage } from "@/shared/api";
import { useRequest } from "@/shared/hooks";
import { Button, ErrorState } from "@/shared/ui";
import styles from "./CatalogPage.module.css";
import { AddToCartButton } from "@/features/cart";

// Stable reference: a new [] on every render would defeat useMemo below
const EMPTY_RELEASES: Release[] = [];

// Module level: it uses nothing from the component, so its identity never changes
// and memo(ReleaseGrid) is not defeated by a new function on every render
function renderAddToCart(release: Release) {
  return <AddToCartButton release={release} />;
}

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

  const releases = state.status === "success" ? state.data : EMPTY_RELEASES;

  // Keeps the same reference until the data or the applied filters change
  const visibleReleases = useMemo(
    () => filterReleases(releases, appliedFilters),
    [releases, appliedFilters],
  );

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
      case "success":
        if (releases.length === 0) {
          return <p>No releases found.</p>;
        }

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
              Showing {visibleReleases.length} of {releases.length} releases
            </p>
            <ReleaseGrid
              releases={visibleReleases}
              renderAction={renderAddToCart}
            />
          </>
        );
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
