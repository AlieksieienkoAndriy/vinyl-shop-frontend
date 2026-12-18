import { getArtistById, type Artist } from "@/entities/artist";
import { getReleasesByArtistId, type Release } from "@/entities/release";
import { getRequestErrorMessage } from "@/shared/api";
import { useRequest } from "@/shared/hooks";
import { ErrorState } from "@/shared/ui";
import { ArtistDetails } from "./ArtistDetails";
import { ArtistNotFound } from "./ArtistNotFound";

interface ArtistViewProps {
  artistId: string;
}

interface ArtistPageData {
  artist: Artist;
  releases: Release[];
}

// Declared at module level on purpose: its identity never changes,
// so useRequest does not re-run the request on every render.
async function loadArtistPage(
  artistId: string,
  signal: AbortSignal,
): Promise<ArtistPageData> {
  const [artist, releases] = await Promise.all([
    getArtistById(artistId, signal),
    getReleasesByArtistId(artistId, signal),
  ]);

  return { artist, releases };
}

export function ArtistView({ artistId }: ArtistViewProps) {
  const { state, retry } = useRequest(loadArtistPage, artistId);

  switch (state.status) {
    case "loading":
      return <p role="status">Loading artist…</p>;
    case "notFound":
      return <ArtistNotFound />;
    case "error":
      return (
        <ErrorState
          message={getRequestErrorMessage(
            state.error,
            "Failed to load the artist. Please try again.",
          )}
          onRetry={retry}
        />
      );
    case "success":
      return (
        <ArtistDetails
          artist={state.data.artist}
          releases={state.data.releases}
        />
      );
  }
}
