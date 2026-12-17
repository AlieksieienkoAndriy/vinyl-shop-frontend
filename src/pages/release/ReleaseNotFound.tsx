import { ROUTES } from "@/shared/config";
import { Link } from "react-router";

export function ReleaseNotFound() {
  return (
    <>
      <h1>Release not found</h1>
      <p>This release does not exist or has been removed.</p>
      <Link to={ROUTES.home}>Back to catalog</Link>
    </>
  );
}
