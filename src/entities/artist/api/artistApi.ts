import { request } from "@/shared/api";
import { mapArtist } from "../model/mapper";
import type { Artist, ArtistDto } from "../model/types";

export async function getArtistById(
  id: string,
  signal?: AbortSignal,
): Promise<Artist> {
  const dto = await request<ArtistDto>(`/artists/${encodeURIComponent(id)}`, {
    signal,
  });
  return mapArtist(dto);
}
