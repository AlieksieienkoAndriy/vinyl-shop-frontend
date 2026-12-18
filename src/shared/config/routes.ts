export const ROUTES = {
  home: "/",
  cart: "/cart",
  login: "/login",
  profile: "/profile",
  releasePattern: "/releases/:id",
  release: (id: string) => `/releases/${encodeURIComponent(id)}`,
  artistPattern: "/artists/:id",
  artist: (id: string) => `/artists/${encodeURIComponent(id)}`,
} as const;
