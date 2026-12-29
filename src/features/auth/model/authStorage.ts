import type { User } from "@/entities/user";
import { GUEST } from "./authReducer";
import type { AuthState } from "./authReducer";

export const AUTH_STORAGE_KEY = "vinyl-shop:auth";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isUser(value: unknown): value is User {
  return (
    isObject(value) &&
    typeof value.id === "string" &&
    typeof value.email === "string" &&
    typeof value.name === "string"
  );
}

/** Turns the raw string from storage into a valid AuthState (never throws) */
export function readAuth(raw: string | null): AuthState {
  if (raw === null) return GUEST;

  try {
    const parsed: unknown = JSON.parse(raw);

    if (isObject(parsed) && isUser(parsed.user)) {
      return { user: parsed.user };
    }
  } catch {
    // Corrupted JSON: treat the visitor as a guest
  }

  return GUEST;
}
