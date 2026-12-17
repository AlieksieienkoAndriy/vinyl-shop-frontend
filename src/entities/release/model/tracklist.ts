import type { Track } from "./types";

export interface TrackSide {
  side: string;
  tracks: Track[];
  durationSeconds: number | null;
}

export function getSideByTrack(trackPosition: string): string {
  return trackPosition.charAt(0).toUpperCase();
}

export function groupTracks(tracks: Track[]): TrackSide[] {
  const sides = new Map<string, TrackSide>();

  tracks.forEach((track) => {
    const side = getSideByTrack(track.position);
    const trackSide = sides.get(side);

    if (trackSide !== undefined) {
      trackSide.tracks.push(track);
      trackSide.durationSeconds =
        trackSide.durationSeconds === null || track.durationSeconds === null
          ? null
          : trackSide.durationSeconds + track.durationSeconds;
    } else {
      const newSide: TrackSide = {
        side,
        tracks: [track],
        durationSeconds: track.durationSeconds,
      };

      sides.set(side, newSide);
    }
  });

  return Array.from(sides.values());
}
