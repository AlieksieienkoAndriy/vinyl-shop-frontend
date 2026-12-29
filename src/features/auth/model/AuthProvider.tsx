import { useMemo, type ReactNode } from "react";
import { getUserByEmail } from "@/entities/user";
import { usePersistedReducer } from "@/shared/hooks";
import { AuthContext, type AuthContextValue } from "./authContext";
import { authReducer } from "./authReducer";
import { AUTH_STORAGE_KEY, readAuth } from "./authStorage";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  // The same generic hook as for the cart: it does not know what it stores
  const [state, dispatch] = usePersistedReducer(
    authReducer,
    AUTH_STORAGE_KEY,
    readAuth,
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user: state.user,
      login: async (email) => {
        const user = await getUserByEmail(email);
        if (user === null) return false;

        dispatch({ type: "login", user });
        return true;
      },
      logout: () => dispatch({ type: "logout" }),
    }),
    [state.user, dispatch],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
