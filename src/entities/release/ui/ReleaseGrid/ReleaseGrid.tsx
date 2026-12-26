import { memo, type ReactNode } from "react";
import type { Release } from "../../model/types";
import { ReleaseCard } from "../ReleaseCard";
import styles from "./ReleaseGrid.module.css";

interface ReleaseGridProps {
  releases: Release[];
  renderAction?: (release: Release) => ReactNode;
}

// memo: skips re-rendering while `releases` and `renderAction` keep their references
export const ReleaseGrid = memo(function ReleaseGrid({
  releases,
  renderAction,
}: ReleaseGridProps) {
  return (
    <ul className={styles.list}>
      {releases.map((release) => (
        <li key={release.id} className={styles.item}>
          <ReleaseCard release={release} action={renderAction?.(release)} />
        </li>
      ))}
    </ul>
  );
});
