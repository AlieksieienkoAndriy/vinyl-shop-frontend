import { useParams } from "react-router";
import { BackButton } from "@/shared/ui";
import { ReleaseView } from "./ReleaseView";
import { ReleaseNotFound } from "./ReleaseNotFound";
import styles from "./ReleasePage.module.css";

export function ReleasePage() {
  const { id } = useParams();

  return (
    <>
      <div className={styles.back}>
        <BackButton />
      </div>
      {id ? <ReleaseView key={id} releaseId={id} /> : <ReleaseNotFound />}
    </>
  );
}
