import { Link } from "react-router";
import { ROUTES } from "@/shared/config";

export function NotFoundPage() {
  return (
    <>
      <h1>Page not found</h1>
      <p>Try another path.</p>
      <Link to={ROUTES.home}>Back to catalog</Link>
    </>
  );
}
