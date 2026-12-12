const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error(
    "Environment variable VITE_API_URL is not set. Create a .env.local file based on .env.example",
  );
}

// Strip trailing slashes to avoid double slashes in request URLs
export const API_URL = apiUrl.replace(/\/+$/, "");
