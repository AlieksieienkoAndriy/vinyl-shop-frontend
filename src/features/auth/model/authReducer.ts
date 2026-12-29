import type { User } from "@/entities/user";

export interface AuthState {
  user: User | null;
}

export type AuthAction = { type: "login"; user: User } | { type: "logout" };

export const GUEST: AuthState = { user: null };

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "login":
      return { user: action.user };
    case "logout":
      // Already a guest: return the same state so React skips the re-render
      return state.user === null ? state : GUEST;
  }
}
