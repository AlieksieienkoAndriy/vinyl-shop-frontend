import { formatDuration } from "@/shared/lib";
import { groupTracks } from "../../model/tracklist";
import type { Track } from "../../model/types";
import styles from "./Tracklist.module.css";

interface TracklistProps {
  tracks: Track[];
}

export function Tracklist({ tracks }: TracklistProps) {
  if (tracks.length === 0) return null;

  const sides = groupTracks(tracks);

  return (
    <section className={styles.tracklist}>
      <h2 className={styles.title}>Tracklist</h2>

      {sides.map((trackSide) => (
        <div key={trackSide.side} className={styles.side}>
          <div className={styles.sideHeader}>
            <h3 className={styles.sideTitle}>Side {trackSide.side}</h3>
            {trackSide.durationSeconds !== null && (
              <span className={styles.duration}>
                {formatDuration(trackSide.durationSeconds)}
              </span>
            )}
          </div>

          <ol className={styles.tracks}>
            {trackSide.tracks.map((track) => (
              <li key={track.position} className={styles.track}>
                <span className={styles.position}>{track.position}</span>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.duration}>
                  {track.durationSeconds !== null
                    ? formatDuration(track.durationSeconds)
                    : "–"}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
