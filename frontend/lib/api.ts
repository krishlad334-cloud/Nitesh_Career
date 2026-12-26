import axios from "axios";

const DEFAULT_API_URL =
  process.env.NODE_ENV === "production"
    ? "https://nitesh-portfolio-k3yb.onrender.com/api"
    : "http://localhost:5000/api";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_URL
).replace(/\/+$/, "");

export const BACKEND_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, "");

export const ADMIN_TOKEN_KEY = "nm_admin_tab_token";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    // Clear any legacy cross-tab localStorage token so each tab stays strictly isolated
    window.localStorage.removeItem("nm_admin_token");
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token?: string | null): void {
  if (typeof window === "undefined" || !token) return;
  try {
    window.localStorage.removeItem("nm_admin_token");
    window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
  } catch {
    // Ignore storage errors
  }
}

export function clearAdminToken(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem("nm_admin_token");
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
}

export const apiClient = axios.create({
  baseURL: typeof window !== "undefined" ? "/api-proxy" : API_BASE_URL,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getAdminToken();
  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = (error as { response?: { status?: number } })?.response?.status;
    const reqUrl = String((error as { config?: { url?: string } })?.config?.url || "");
    if (status === 401 && !reqUrl.includes("/auth/login")) {
      clearAdminToken();
    }
    return Promise.reject(error);
  }
);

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
