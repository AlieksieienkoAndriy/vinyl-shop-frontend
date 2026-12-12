import type { Artist, ArtistDto } from "./types";

export function mapArtist(dto: ArtistDto): Artist {
  return {
    id: dto.id,
    name: dto.name,
    bio: dto.bio ?? null,
    photoUrl: dto.photoUrl ?? null,
  };
}
