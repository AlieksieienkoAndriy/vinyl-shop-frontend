import { getReleaseById, ReleaseDetails } from "@/entities/release";
import { useRequest } from "@/shared/hooks";
import { getRequestErrorMessage } from "@/shared/api";
import { Button, ErrorState } from "@/shared/ui";
import { ReleaseNotFound } from "./ReleaseNotFound";

interface ReleaseViewProps {
  releaseId: string;
}

export function ReleaseView({ releaseId }: ReleaseViewProps) {
  const { state, retry } = useRequest(getReleaseById, releaseId);

  switch (state.status) {
    case "loading":
      return <p role="status">Loading release…</p>;
    case "notFound":
      return <ReleaseNotFound />;
    case "error":
      return (
        <ErrorState
          message={getRequestErrorMessage(
            state.error,
            "Failed to load the release. Please try again.",
          )}
          onRetry={retry}
        />
      );
    case "success":
      return (
        <ReleaseDetails
          release={state.data}
          action={
            <Button disabled={state.data.stock === 0}>Add to cart</Button>
          }
        />
      );
  }
}
