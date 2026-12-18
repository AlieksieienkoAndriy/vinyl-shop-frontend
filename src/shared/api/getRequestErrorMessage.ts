import { ApiError } from "./ApiError";

export function getRequestErrorMessage(
  error: unknown,
  fallbackMessage: string,
): string {
  return error instanceof ApiError && error.status === 0
    ? "Cannot reach the server. Check your connection and try again."
    : fallbackMessage;
}
