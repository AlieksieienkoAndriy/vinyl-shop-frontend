import type { Release } from "@/entities/release";
import type { CartItem } from "./types";

export type CartLineStatus = "ok" | "reduced" | "unavailable";

export interface CartLine {
  release: Release;
  /** What the cart should hold after the correction */
  quantity: number;
  /** What the cart holds right now */
  requestedQuantity: number;
  status: CartLineStatus;
}

export interface ReconciledCart {
  lines: CartLine[];
  /** Cart items whose release no longer exists in the catalog */
  removedIds: string[];
}

export function reconcileCart(
  items: CartItem[],
  releases: Release[],
): ReconciledCart {
  const releasesById = new Map(
    releases.map((release): [string, Release] => [release.id, release]),
  );
  const lines: CartLine[] = [];
  const removedIds: string[] = [];

  for (const item of items) {
    const release = releasesById.get(item.releaseId);

    if (release === undefined) {
      removedIds.push(item.releaseId);
    } else if (release.stock === 0) {
      lines.push({
        release,
        quantity: item.quantity,
        requestedQuantity: item.quantity,
        status: "unavailable",
      });
    } else if (item.quantity > release.stock) {
      lines.push({
        release,
        quantity: release.stock,
        requestedQuantity: item.quantity,
        status: "reduced",
      });
    } else {
      lines.push({
        release,
        quantity: item.quantity,
        requestedQuantity: item.quantity,
        status: "ok",
      });
    }
  }

  return { lines, removedIds };
}

export interface CartTotals {
  /** In kopecks */
  totalPrice: number;
  totalQuantity: number;
  hasUnavailable: boolean;
}

export function getCartTotals(lines: CartLine[]): CartTotals {
  let totalPrice = 0;
  let totalQuantity = 0;
  let hasUnavailable = false;

  for (const line of lines) {
    if (line.status === "unavailable") {
      hasUnavailable = true;
      continue;
    }

    totalPrice += line.release.price * line.quantity;
    totalQuantity += line.quantity;
  }

  return { totalPrice, totalQuantity, hasUnavailable };
}

export function getReconcileNotices({
  lines,
  removedIds,
}: ReconciledCart): string[] {
  const notices: string[] = [];

  if (removedIds.length === 1) {
    notices.push("1 item is no longer sold and was removed from your cart.");
  } else if (removedIds.length > 1) {
    notices.push(
      `${removedIds.length} items are no longer sold and were removed from your cart.`,
    );
  }

  for (const line of lines) {
    if (line.status === "reduced") {
      notices.push(
        `"${line.release.title}": only ${line.quantity} in stock, quantity reduced from ${line.requestedQuantity}.`,
      );
    } else if (line.status === "unavailable") {
      notices.push(
        `"${line.release.title}" is out of stock. Remove it to continue.`,
      );
    }
  }

  return notices;
}

// A primitive key for useRequest: arrays would be a new reference on every render
export function getIdsKey(items: CartItem[]): string {
  return items
    .map((item) => item.releaseId)
    .toSorted()
    .join(",");
}

export function parseIdsKey(key: string): string[] {
  return key === "" ? [] : key.split(",");
}
