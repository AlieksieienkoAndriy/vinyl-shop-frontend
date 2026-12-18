import { useParams } from "react-router";
import { BackButton } from "@/shared/ui";
import { ArtistNotFound } from "./ArtistNotFound";
import { ArtistView } from "./ArtistView";
import styles from "./ArtistPage.module.css";

export function ArtistPage() {
  const { id } = useParams();

  return (
    <>
      <div className={styles.back}>
        <BackButton />
      </div>
      {id ? <ArtistView key={id} artistId={id} /> : <ArtistNotFound />}
    </>
  );
}
