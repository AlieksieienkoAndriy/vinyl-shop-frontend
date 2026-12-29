import { Navigate, Outlet, useLocation } from "react-router";
import { ROUTES } from "@/shared/config";
import { useAuth } from "../../model/useAuth";

export function RequireAuth() {
  const { user } = useAuth();
  const location = useLocation();

  if (user === null) {
    // Rendering <Navigate> redirects before the protected page is drawn: no flicker.
    // replace: the protected page does not stay in the history ("Back" would loop)
    return (
      <Navigate
        to={ROUTES.login}
        replace
        state={{ from: location.pathname + location.search }}
      />
    );
  }

  return <Outlet />;
}
