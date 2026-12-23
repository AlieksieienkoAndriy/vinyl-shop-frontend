import type { Release } from "@/entities/release";

const KOPECKS_IN_UAH = 100;

export const SORT_OPTIONS = [
  { value: "title", label: "Title (A-Z)" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "year-asc", label: "Year: oldest first" },
  { value: "year-desc", label: "Year: newest first" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["value"];

export const DEFAULT_SORT: SortKey = "title";

export function isSortKey(value: string): value is SortKey {
  return SORT_OPTIONS.some((option) => option.value === value);
}

export interface CatalogFilterValues {
  search: string;
  sort: SortKey;
  /** Whole hryvnias; null means no limit */
  minPriceUah: number | null;
  maxPriceUah: number | null;
  inStockOnly: boolean;
}

export const DEFAULT_FILTER_VALUES: CatalogFilterValues = {
  search: "",
  sort: DEFAULT_SORT,
  minPriceUah: null,
  maxPriceUah: null,
  inStockOnly: false,
};

export function areFiltersDefault(values: CatalogFilterValues): boolean {
  return (
    values.search.trim() === "" &&
    values.sort === DEFAULT_SORT &&
    values.minPriceUah === null &&
    values.maxPriceUah === null &&
    !values.inStockOnly
  );
}

export function isPriceRangeValid({
  minPriceUah,
  maxPriceUah,
}: Pick<CatalogFilterValues, "minPriceUah" | "maxPriceUah">): boolean {
  return (
    minPriceUah === null || maxPriceUah === null || minPriceUah <= maxPriceUah
  );
}

function searchReleases(releases: Release[], query: string): Release[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return releases;

  return releases.filter((release) => {
    const haystack = `${release.title} ${release.artist.name}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

function sortReleases(releases: Release[], sort: SortKey): Release[] {
  switch (sort) {
    case "title":
      return releases.toSorted((a, b) => a.title.localeCompare(b.title));
    case "price-asc":
      return releases.toSorted((a, b) => a.price - b.price);
    case "price-desc":
      return releases.toSorted((a, b) => b.price - a.price);
    case "year-asc":
      return releases.toSorted((a, b) => a.releaseYear - b.releaseYear);
    case "year-desc":
      return releases.toSorted((a, b) => b.releaseYear - a.releaseYear);
  }
}

export function filterReleases(
  releases: Release[],
  values: CatalogFilterValues,
): Release[] {
  const applyPriceRange = isPriceRangeValid(values);

  const matching = searchReleases(releases, values.search).filter((release) => {
    if (values.inStockOnly && release.stock === 0) return false;

    if (applyPriceRange) {
      const { minPriceUah, maxPriceUah } = values;
      if (minPriceUah !== null && release.price < minPriceUah * KOPECKS_IN_UAH)
        return false;
      if (maxPriceUah !== null && release.price > maxPriceUah * KOPECKS_IN_UAH)
        return false;
    }

    return true;
  });

  return sortReleases(matching, values.sort);
}

function parsePrice(raw: string | null): number | null {
  if (raw === null || raw.trim() === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

export function parseFilterValues(
  params: URLSearchParams,
): CatalogFilterValues {
  const sort = params.get("sort");

  return {
    search: params.get("q") ?? "",
    sort: sort !== null && isSortKey(sort) ? sort : DEFAULT_SORT,
    minPriceUah: parsePrice(params.get("min")),
    maxPriceUah: parsePrice(params.get("max")),
    inStockOnly: params.get("inStock") === "1",
  };
}

export function toSearchParams(values: CatalogFilterValues): URLSearchParams {
  const params = new URLSearchParams();
  const search = values.search.trim();

  if (search !== "") params.set("q", search);
  if (values.sort !== DEFAULT_SORT) params.set("sort", values.sort);
  if (values.minPriceUah !== null)
    params.set("min", String(values.minPriceUah));
  if (values.maxPriceUah !== null)
    params.set("max", String(values.maxPriceUah));
  if (values.inStockOnly) params.set("inStock", "1");

  return params;
}
