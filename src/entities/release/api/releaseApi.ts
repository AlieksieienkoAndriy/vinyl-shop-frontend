import { request } from "@/shared/api";
import { mapRelease } from "../model/mapper";
import type { Release, ReleaseDto } from "../model/types";

// json-server specific: embeds the artist into each release.
// A real backend will return the embedded artist itself, and this will go away.
const WITH_ARTIST = "_expand=artist";

export async function getReleases(signal?: AbortSignal): Promise<Release[]> {
  const dtos = await request<ReleaseDto[]>(`/releases?${WITH_ARTIST}`, {
    signal,
  });
  return dtos.map(mapRelease);
}

export async function getReleaseById(
  id: string,
  signal?: AbortSignal,
): Promise<Release> {
  const dto = await request<ReleaseDto>(
    `/releases/${encodeURIComponent(id)}?${WITH_ARTIST}`,
    { signal },
  );
  return mapRelease(dto);
}

export async function getReleasesByArtistId(
  artistId: string,
  signal?: AbortSignal,
): Promise<Release[]> {
  const dtos = await request<ReleaseDto[]>(
    `/releases?artistId=${encodeURIComponent(artistId)}&${WITH_ARTIST}`,
    { signal },
  );
  return dtos.map(mapRelease);
}
