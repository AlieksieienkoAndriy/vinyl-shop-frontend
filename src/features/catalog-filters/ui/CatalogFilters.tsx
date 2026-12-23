import { useId, type FormEvent } from "react";
import { classNames } from "@/shared/lib";
import { Button } from "@/shared/ui";
import {
  areFiltersDefault,
  isPriceRangeValid,
  isSortKey,
  SORT_OPTIONS,
  type CatalogFilterValues,
} from "../model/catalogFilters";
import styles from "./CatalogFilters.module.css";

interface CatalogFiltersProps {
  filters: CatalogFilterValues;
  onChange: (patch: Partial<CatalogFilterValues>) => void;
  onReset: () => void;
}

function parsePriceInput(raw: string): number | null {
  return raw === "" ? null : Number(raw);
}

export function CatalogFilters({
  filters,
  onChange,
  onReset,
}: CatalogFiltersProps) {
  const id = useId();
  const searchId = `${id}-search`;
  const sortId = `${id}-sort`;
  const minPriceId = `${id}-min-price`;
  const maxPriceId = `${id}-max-price`;
  const priceErrorId = `${id}-price-error`;

  const isRangeValid = isPriceRangeValid(filters);
  const priceInputClassName = classNames(
    styles.control,
    styles.priceInput,
    !isRangeValid && styles.controlInvalid,
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Enter in the search field must not submit the form and reload the page
    event.preventDefault();
  }

  return (
    <form className={styles.form} role="search" onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={searchId}>
          Search
        </label>
        <input
          id={searchId}
          className={styles.control}
          type="search"
          placeholder="Title or artist"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={sortId}>
          Sort by
        </label>
        <select
          id={sortId}
          className={styles.control}
          value={filters.sort}
          onChange={(event) => {
            const value = event.target.value;
            if (isSortKey(value)) onChange({ sort: value });
          }}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.priceRange}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={minPriceId}>
            Min price (UAH)
          </label>
          <input
            id={minPriceId}
            className={priceInputClassName}
            type="number"
            min={0}
            value={filters.minPriceUah ?? ""}
            aria-invalid={!isRangeValid}
            aria-describedby={isRangeValid ? undefined : priceErrorId}
            onChange={(event) =>
              onChange({ minPriceUah: parsePriceInput(event.target.value) })
            }
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={maxPriceId}>
            Max price (UAH)
          </label>
          <input
            id={maxPriceId}
            className={priceInputClassName}
            type="number"
            min={0}
            value={filters.maxPriceUah ?? ""}
            aria-invalid={!isRangeValid}
            aria-describedby={isRangeValid ? undefined : priceErrorId}
            onChange={(event) =>
              onChange({ maxPriceUah: parsePriceInput(event.target.value) })
            }
          />
        </div>
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(event) => onChange({ inStockOnly: event.target.checked })}
        />
        In stock only
      </label>

      <Button
        variant="secondary"
        onClick={onReset}
        disabled={areFiltersDefault(filters)}
      >
        Reset
      </Button>

      {!isRangeValid && (
        <p id={priceErrorId} className={styles.error} role="alert">
          Min price cannot be greater than max price
        </p>
      )}
    </form>
  );
}
