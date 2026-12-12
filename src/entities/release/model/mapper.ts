import type { Release, ReleaseDto, Track, TrackDto } from "./types";

function mapTrack(dto: TrackDto): Track {
  return {
    position: dto.position,
    title: dto.title,
    durationSeconds: dto.durationSeconds ?? null,
  };
}

export function mapRelease(dto: ReleaseDto): Release {
  return {
    id: dto.id,
    artist: {
      id: dto.artist.id,
      name: dto.artist.name,
    },
    title: dto.title,
    releaseYear: dto.releaseYear,
    price: dto.price,
    stock: dto.stock,
    tracklist: dto.tracklist.map(mapTrack),
    coverUrl: dto.coverUrl,
  };
}
