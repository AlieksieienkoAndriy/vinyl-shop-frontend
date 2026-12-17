import { useEffect, useState } from "react";
import {
  getReleaseById,
  ReleaseDetails,
  type Release,
} from "@/entities/release";
import { ApiError, isAbortError } from "@/shared/api";
import { Button } from "@/shared/ui";
import { ReleaseNotFound } from "./ReleaseNotFound";

interface ReleaseViewProps {
  releaseId: string;
}

type ReleaseState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "notFound" }
  | { status: "success"; release: Release };

function getErrorMessage(error: unknown): string {
  return error instanceof ApiError && error.status === 0
    ? "Cannot reach the server. Check your connection and try again."
    : "Failed to load the release. Please try again.";
}

export function ReleaseView({ releaseId }: ReleaseViewProps) {
  const [state, setState] = useState<ReleaseState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getReleaseById(releaseId, controller.signal)
      .then((release) => setState({ status: "success", release }))
      .catch((error: unknown) => {
        if (isAbortError(error)) return;

        if (error instanceof ApiError && error.status === 404) {
          setState({ status: "notFound" });
          return;
        }

        setState({ status: "error", message: getErrorMessage(error) });
        console.error(error);
      });

    return () => controller.abort();
  }, [releaseId, attempt]);

  function handleRetry() {
    setState({ status: "loading" });
    setAttempt((prev) => prev + 1);
  }

  switch (state.status) {
    case "loading":
      return <p role="status">Loading release…</p>;
    case "notFound":
      return <ReleaseNotFound />;
    case "error":
      return (
        <>
          <p role="alert">{state.message}</p>
          <Button variant="secondary" onClick={handleRetry}>
            Try again
          </Button>
        </>
      );
    case "success":
      return (
        <ReleaseDetails
          release={state.release}
          action={
            <Button disabled={state.release.stock === 0}>Add to cart</Button>
          }
        />
      );
  }
}
