import useAuthStore from "@/store/auth";
import { Times } from "@/utils/times";
import toast from "@/utils/toast";
import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";
import qs from "qs";
import { baseURL } from "./base_url";

// --- CONFIGURE THIS ---
const REFRESH_ENDPOINT = "/base/api/v1/v1/refresh";

type RefreshResponse = {
  access_token: string;
  refresh_token?: string; // optional if your backend returns it
};

const logoutTriggerCodes: Record<number, boolean> = { 401: true, 403: true };

const baseApi: AxiosInstance = axios.create({
  baseURL,
  timeout: Times.MINUTE * 2,
  paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" }),
});

// Use a clean client for refresh so it doesn't hit these interceptors.
const refreshApi: AxiosInstance = axios.create({
  baseURL,
  timeout: Times.MINUTE * 2,
});

// Single-flight promise to serialize refresh attempts
let refreshPromise: Promise<string | null> | null = null;

// Helper: perform token refresh (single flight)
async function doRefresh(): Promise<string | null> {
  const { refresh_token, loginHandler, logoutHandler } =
    useAuthStore?.getState();

  if (!refresh_token) {
    // nothing to refresh with
    return null;
  }

  try {
    const headers: any = {
      ["Access-Control-Allow-Origin"]: "*",
      ...(refresh_token ? { Authorization: `Bearer ${refresh_token}` } : {}),
    };

    const res = await refreshApi.post<RefreshResponse>(
      REFRESH_ENDPOINT,
      {
        refresh_token,
      },
      { headers }
    );
    const newAccess = res.data.access_token;
    const newRefresh = res.data.refresh_token ?? refresh_token;
    // Adjust this to your store’s API. The idea: update access/refresh tokens in state.
    loginHandler?.({
      token: newAccess,
      refresh_token: newRefresh,
    });

    return newAccess || null;
  } catch (err) {
    const e = err as AxiosError;

    // If refresh fails with 401/403, force logout
    const status = e.response?.status ?? 0;
    if (logoutTriggerCodes[status]) {
      logoutHandler?.();
    }
    return null;
  }
}

baseApi.interceptors.request.use(
  (config) => {
    const { token, branch } = useAuthStore?.getState() || ({} as any);

    if (config.headers) {
      const defaultHeaders: any = {
        ["Access-Control-Allow-Origin"]: "*",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };

      config.headers = { ...config.headers, ...defaultHeaders };

      // carry country on GETs as you had
      config.params =
        config.method?.toLowerCase() === "get"
          ? {
              ...config.params,
              country_id: branch?.country_ids || branch?.country_id,
            }
          : config.params;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

baseApi.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const err = error as AxiosError;
    const status = err.response?.status ?? 0;
    const originalRequest = err.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // If this error is from the refresh endpoint itself, or we already retried once, bail early.
    const isRefreshCall = (originalRequest?.url || "").includes(
      REFRESH_ENDPOINT
    );
    if (isRefreshCall) {
      // refresh failed -> handled in doRefresh; ensure we bubble up
      return Promise.reject(err);
    }

    if (logoutTriggerCodes[status]) {
      // Avoid infinite retry loops
      if (originalRequest._retry) {
        // We already tried refreshing for this request and it still failed -> logout + reject
        const { logoutHandler } = useAuthStore?.getState();
        logoutHandler?.();
        return Promise.reject(err);
      }

      // Show a quick heads-up (optional)
      toast(`${err.message} (api: ${originalRequest?.url})`);

      // Mark so we don't retry more than once per request
      originalRequest._retry = true;

      // Ensure only one refresh runs at a time
      if (!refreshPromise) {
        refreshPromise = doRefresh().finally(() => {
          // small delay is optional; ensures state is settled before retry waves
          setTimeout(() => {
            refreshPromise = null;
          }, 0);
        });
      }

      const newAccess = await refreshPromise;

      if (newAccess) {
        // Update the Authorization header for both the retried request and default client
        originalRequest.headers = {
          ...(originalRequest.headers || {}),
          Authorization: `Bearer ${newAccess}`,
        };
        baseApi.defaults.headers.common.Authorization = `Bearer ${newAccess}`;

        // Retry original request with new token
        try {
          return await baseApi(originalRequest);
        } catch (retryErr) {
          // If the retried call still fails, and it’s 401/403, logout
          const retryStatus = (retryErr as AxiosError).response?.status ?? 0;
          if (logoutTriggerCodes[retryStatus]) {
            const { logoutHandler } = useAuthStore?.getState();
            logoutHandler?.();
          }
          return Promise.reject(retryErr);
        }
      } else {
        // No new token -> logout
        const { logoutHandler } = useAuthStore?.getState();
        logoutHandler?.();
      }
    }

    // Non-auth errors, or we deliberately reject after logout/refresh failure
    return Promise.reject(err);
  }
);

export default baseApi;
