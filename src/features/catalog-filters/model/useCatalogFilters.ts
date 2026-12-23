import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { useDebounce } from "@/shared/hooks";
import {
  DEFAULT_FILTER_VALUES,
  parseFilterValues,
  toSearchParams,
  type CatalogFilterValues,
} from "./catalogFilters";

export function useCatalogFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Lazy initializer: the URL is parsed only on the first render
  const [filters, setFilters] = useState(() => parseFilterValues(searchParams));

  // Safe to debounce: `filters` is state, so its reference changes only on real updates
  const appliedFilters = useDebounce(filters, 300);

  // Mirror the applied filters into the URL (one-way: state -> URL)
  useEffect(() => {
    const nextParams = toSearchParams(appliedFilters);

    // The guard prevents a pointless navigation and any chance of a loop
    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [appliedFilters, searchParams, setSearchParams]);

  function updateFilters(patch: Partial<CatalogFilterValues>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTER_VALUES);
  }

  return { filters, appliedFilters, updateFilters, resetFilters };
}
