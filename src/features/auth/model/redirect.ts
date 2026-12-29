import { ROUTES } from "@/shared/config";

export function getSafeRedirect(state: unknown, fallback: string): string {
  if (typeof state === "object" && state !== null && "from" in state) {
    const { from } = state;

    if (
      typeof from === "string" &&
      from.startsWith("/") &&
      !from.startsWith("//") &&
      from !== ROUTES.login
    ) {
      return from;
    }
  }

  return fallback;
}
