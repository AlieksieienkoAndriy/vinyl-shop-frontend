import { useEffect, useState } from "react";
import { getArtistById, type Artist } from "@/entities/artist";
import { getReleasesByArtistId, type Release } from "@/entities/release";
import { ApiError, isAbortError } from "@/shared/api";
import { Button } from "@/shared/ui";
import { ArtistDetails } from "./ArtistDetails";
import { ArtistNotFound } from "./ArtistNotFound";

interface ArtistViewProps {
  artistId: string;
}

type ArtistState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "notFound" }
  | { status: "success"; artist: Artist; releases: Release[] };

function getErrorMessage(error: unknown): string {
  return error instanceof ApiError && error.status === 0
    ? "Cannot reach the server. Check your connection and try again."
    : "Failed to load the artist. Please try again.";
}

export function ArtistView({ artistId }: ArtistViewProps) {
  const [state, setState] = useState<ArtistState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all([
      getArtistById(artistId, controller.signal),
      getReleasesByArtistId(artistId, controller.signal),
    ])
      .then(([artist, releases]) => {
        setState({ status: "success", artist, releases });
      })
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
  }, [artistId, attempt]);

  function handleRetry() {
    setState({ status: "loading" });
    setAttempt((prev) => prev + 1);
  }

  switch (state.status) {
    case "loading":
      return <p role="status">Loading artist…</p>;
    case "notFound":
      return <ArtistNotFound />;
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
      return <ArtistDetails artist={state.artist} releases={state.releases} />;
  }
}
