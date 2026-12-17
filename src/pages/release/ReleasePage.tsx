import { useLocation, useNavigate, useParams } from "react-router";
import { ROUTES } from "@/shared/config";
import { Button } from "@/shared/ui";
import styles from "./ReleasePage.module.css";
import { ReleaseView } from "./ReleaseView";
import { ReleaseNotFound } from "./ReleaseNotFound";

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  function handleBack() {
    // "default" means this is the first page in the history: nowhere to go back to
    if (location.key === "default") {
      navigate(ROUTES.home);
    } else {
      navigate(-1);
    }
  }

  return (
    <div className={styles.back}>
      <Button variant="secondary" onClick={handleBack}>
        Back
      </Button>
    </div>
  );
}

export function ReleasePage() {
  const { id } = useParams();

  return (
    <>
      <BackButton />
      {id ? <ReleaseView key={id} releaseId={id} /> : <ReleaseNotFound />}
    </>
  );
}
