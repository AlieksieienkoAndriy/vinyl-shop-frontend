import { ROUTES } from "@/shared/config";
import { useLocation, useNavigate } from "react-router";
import { Button } from "../Button";

export function BackButton() {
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
    <Button variant="secondary" onClick={handleBack}>
      Back
    </Button>
  );
}
