export interface ArtistDto {
  id: string;
  name: string;
  bio?: string | null;
  photoUrl?: string | null;
}

export interface Artist {
  id: string;
  name: string;
  bio: string | null;
  photoUrl: string | null;
}

// Projection of Artist used inside other entities (e.g. Release)
export type ArtistShort = Pick<Artist, "id" | "name">;
