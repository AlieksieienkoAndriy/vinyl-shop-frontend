import { useEffect, useState } from "react";
import { getReleasesByIds, type Release } from "@/entities/release";
import { useRequest, type RequestState } from "@/shared/hooks";
import {
  getIdsKey,
  getReconcileNotices,
  parseIdsKey,
  reconcileCart,
  type CartLine,
} from "./cartLines";
import { useCart } from "./useCart";

interface CartReleases {
  state: RequestState<Release[]>;
  retry: () => void;
  /** The current cart reconciled with the catalog */
  lines: CartLine[];
  /** What changed since the page was opened */
  notices: string[];
}

// Stable reference: a new [] on every render would break the dependencies below
const NO_RELEASES: Release[] = [];

// Module level: its identity never changes, so useRequest does not re-run
function loadCartReleases(idsKey: string, signal: AbortSignal) {
  return getReleasesByIds(parseIdsKey(idsKey), signal);
}

export function useCartReleases(): CartReleases {
  const { items, removeFromCart, setQuantity } = useCart();

  // Snapshot: useState ignores later changes, so removing a line or changing
  // a quantity never triggers a new request, and the notices stay stable
  const [initialItems] = useState(items);

  const { state, retry } = useRequest(
    loadCartReleases,
    getIdsKey(initialItems),
  );

  const isLoaded = state.status === "success";
  const releases = state.status === "success" ? state.data : NO_RELEASES;

  // Derived data: calculated on every render, never stored
  const lines = reconcileCart(items, releases).lines;
  const notices = isLoaded
    ? getReconcileNotices(reconcileCart(initialItems, releases))
    : [];

  // Synchronizes the cart (an external store) with the catalog.
  // Idempotent: once the cart is correct, the effect does nothing.
  useEffect(() => {
    if (!isLoaded) return;

    const { lines: currentLines, removedIds } = reconcileCart(items, releases);

    for (const id of removedIds) {
      removeFromCart(id);
    }

    for (const line of currentLines) {
      if (line.status === "reduced") {
        setQuantity(line.release, line.quantity);
      }
    }
  }, [isLoaded, items, releases, removeFromCart, setQuantity]);

  return { state, retry, lines, notices };
}
