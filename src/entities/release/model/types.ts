import type { ArtistShort } from "@/entities/artist";

export interface TrackDto {
  position: string;
  title: string;
  durationSeconds?: number | null;
}

export interface ReleaseDto {
  id: string;
  artistId: string;
  // Embedded by the server (json-server adds it via ?_expand=artist)
  artist: {
    id: string;
    name: string;
  };
  title: string;
  releaseYear: number;
  price: number;
  stock: number;
  tracklist: TrackDto[];
  coverUrl: string;
}

export interface Track {
  position: string;
  title: string;
  durationSeconds: number | null;
}

export interface Release {
  id: string;
  artist: ArtistShort;
  title: string;
  releaseYear: number;
  /** Price in kopecks (integer) */
  price: number;
  stock: number;
  tracklist: Track[];
  coverUrl: string;
}
