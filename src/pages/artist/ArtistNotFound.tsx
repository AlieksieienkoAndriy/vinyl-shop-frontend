import { Link } from "react-router";
import { ROUTES } from "@/shared/config";

export function ArtistNotFound() {
  return (
    <>
      <h1>Artist not found</h1>
      <p>This artist does not exist or has been removed.</p>
      <Link to={ROUTES.home}>Back to catalog</Link>
    </>
  );
}
