// src/lib/api.ts
import axios, {
  AxiosError,
  AxiosHeaders,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from "./tokens";

// ---- Config ----
const BASE_URL =
  import.meta.env.VITE_API_URL ?? "https://jsonplaceholder.typicode.com";
const REFRESH_ENDPOINT = "/auth/refresh"; // <-- change to your API route

// ---- Axios instances ----
export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: { Accept: "application/json" },
});

const refreshClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// ---- Helpers ----
function ensureAxiosHeaders(
  h?: InternalAxiosRequestConfig["headers"]
): AxiosHeaders {
  if (h instanceof AxiosHeaders) return h;
  return new AxiosHeaders(h as any);
}

function toError(e: AxiosError) {
  if (!e.response)
    return { message: e.message || "Network error", status: 0, data: null };
  const { status, statusText, data } = e.response;
  return {
    message: (data as any)?.message || statusText || "Request failed",
    status,
    data,
  };
}

// ---- Request interceptor (auth + defaults) ----
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = getAccessToken();
  const headers = ensureAxiosHeaders(config.headers);

  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (!headers.has("Accept")) headers.set("Accept", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  config.headers = headers;
  return config;
});

// ---- Refresh queue (prevents parallel refresh calls) ----
let isRefreshing = false;
let waiters: Array<(t: string | null) => void> = [];
const notifyWaiters = (t: string | null) => {
  waiters.forEach((w) => w(t));
  waiters = [];
};

async function doRefresh(): Promise<string | null> {
  const r = getRefreshToken();
  if (!r) return null;
  try {
    const res = await refreshClient.post(REFRESH_ENDPOINT, { refreshToken: r });
    const newAccess = res.data?.accessToken as string | undefined;   // <-- adjust field names if needed
    const newRefresh = res.data?.refreshToken as string | undefined; // <-- adjust field names if needed
    if (newAccess) {
      setTokens({ accessToken: newAccess, refreshToken: newRefresh ?? r });
      localStorage.setItem("access", newAccess);
      if (newRefresh) localStorage.setItem("refresh", newRefresh);
      return newAccess;
    }
    return null;
  } catch {
    return null;
  }
}

// ---- Response interceptor (401 -> refresh -> retry) ----
api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    if (!error.response) throw toError(error);

    if (error.response.status === 401 && original && !original._retry) {
      original._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        const newToken = await doRefresh();
        isRefreshing = false;
        notifyWaiters(newToken);
      }

      const newToken: string | null = await new Promise((resolve) =>
        waiters.push(resolve)
      );

      if (newToken) {
        const hdrs = ensureAxiosHeaders(original.headers);
        hdrs.set("Authorization", `Bearer ${newToken}`);
        original.headers = hdrs;
        return api.request(original);
      } else {
        clearTokens();
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        throw { message: "Unauthorized", status: 401, data: null };
      }
    }

    throw toError(error);
  }
);

// ---- Tiny request helper + exported methods ----
async function request<T>(
  method: AxiosRequestConfig["method"],
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig
): Promise<T> {
  const res: AxiosResponse<T> = await api.request({ method, url, data, ...config });
  return res.data;
}

export const http = {
  get:    <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>("get", url, undefined, config),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    request<T>("delete", url, undefined, config),
  post:   <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
    request<T>("post", url, body, config),
  put:    <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
    request<T>("put", url, body, config),
  patch:  <T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig) =>
    request<T>("patch", url, body, config),
};

