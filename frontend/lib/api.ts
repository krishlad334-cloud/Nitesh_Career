import axios from "axios";

const DEFAULT_API_URL =
  process.env.NODE_ENV === "production"
    ? "https://nitesh-portfolio-k3yb.onrender.com/api"
    : "http://localhost:5000/api";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");

export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export function resolveAssetUrl(url?: string | null): string {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://") || url.startsWith("data:")) {
    return url;
  }
  if (url.startsWith("/")) {
    return `${BACKEND_ORIGIN}${url}`;
  }
  return url;
}

export async function serverFetchApi<T>(
  path: string,
  fallback: T
): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return fallback;
    const json = await res.json();
    return (json?.data as T) ?? fallback;
  } catch {
    return fallback;
  }
}

export async function serverFetchApiFull<T>(
  path: string
): Promise<{ data: T | null; meta?: Record<string, unknown> }> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return { data: null };
    const json = await res.json();
    return { data: json?.data ?? null, meta: json?.meta };
  } catch {
    return { data: null };
  }
}
