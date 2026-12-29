import { createContext } from "react";
import type { User } from "@/entities/user";

export interface AuthContextValue {
  user: User | null;
  /** Resolves to false when no user has this email; rejects when the request fails */
  login: (email: string) => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);
