import { useEffect, useState } from "react";
import { ApiError, isAbortError } from "@/shared/api";

export type RequestState<T> =
  | { status: "loading" }
  | { status: "error"; error: unknown }
  | { status: "notFound" }
  | { status: "success"; data: T };

export function useRequest<A, T>(
  load: (arg: A, signal: AbortSignal) => Promise<T>,
  arg: A,
): { state: RequestState<T>; retry: () => void } {
  const [state, setState] = useState<RequestState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    load(arg, controller.signal)
      .then((data) => setState({ status: "success", data }))
      .catch((error: unknown) => {
        if (isAbortError(error)) return;

        if (error instanceof ApiError && error.status === 404) {
          setState({ status: "notFound" });
          return;
        }

        setState({ status: "error", error });
        console.error(error);
      });

    return () => controller.abort();
  }, [load, arg, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((prev) => prev + 1);
  }

  return { state, retry };
}
