import { API_URL } from "@/shared/config";
import { ApiError } from "./ApiError";
import { isAbortError } from "./isAbortError";

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);

  // Content-Type is only needed for requests with a body (create, update)
  if (init?.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;

  try {
    response = await fetch(`${API_URL}${path}`, { ...init, headers });
  } catch (error) {
    // Aborting a request is not a network error, rethrow it unchanged
    if (isAbortError(error)) {
      throw error;
    }
    throw new ApiError(0, "Unable to reach the server");
  }

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `Request failed: ${response.status} ${response.statusText}`,
    );
  }

  // The server sends raw data and TypeScript cannot verify its shape.
  // We trust the API contract; entity mappers are the next line of defense.
  return (await response.json()) as T;
}
