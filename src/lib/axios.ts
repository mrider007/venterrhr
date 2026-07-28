import axios, { AxiosInstance, AxiosResponse, AxiosError } from "axios";

export interface ApiError {
  message: string;
  status?: number;
  data?: any;
}

function extractStringMessage(val: any): string | null {
  if (!val) return null;

  if (typeof val === "string") {
    const trimmed = val.trim();
    if ((trimmed.startsWith("{") && trimmed.endsWith("}")) || (trimmed.startsWith("[") && trimmed.endsWith("]"))) {
      try {
        const parsed = JSON.parse(trimmed);
        const extracted = extractStringMessage(parsed);
        if (extracted) return extracted;
      } catch {
        // Not valid JSON
      }
    }
    return trimmed;
  }

  if (Array.isArray(val)) {
    const messages = val.map((item) => extractStringMessage(item)).filter(Boolean);
    return messages.length > 0 ? messages.join(", ") : null;
  }

  if (typeof val === "object") {
    if (val.message) {
      const msg = extractStringMessage(val.message);
      if (msg) return msg;
    }
    if (val.error && typeof val.error !== "object") {
      const err = extractStringMessage(val.error);
      if (err) return err;
    }
    if (val.detail) {
      const d = extractStringMessage(val.detail);
      if (d) return d;
    }
    for (const key of Object.keys(val)) {
      if (key !== "statusCode" && key !== "status" && key !== "timestamp" && key !== "path") {
        const extracted = extractStringMessage(val[key]);
        if (extracted) return extracted;
      }
    }
  }

  return null;
}

export function formatErrorMessage(err: any): string {
  if (!err) return "An unexpected error occurred. Please try again.";

  if (err.response && err.response.data) {
    const extracted = extractStringMessage(err.response.data);
    if (extracted) return extracted;
  }

  const extracted = extractStringMessage(err);
  if (extracted) return extracted;

  return "An unexpected error occurred. Please try again.";
}

const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("venterr_token");
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for unified error formatting and 401 handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    const cleanMessage = formatErrorMessage(error);
    const apiError: ApiError = {
      message: cleanMessage,
      status: error.response?.status,
      data: error.response?.data,
    };

    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("venterr_token");
      localStorage.removeItem("venterr_refreshToken");
      if (window.location.pathname !== "/login" && window.location.pathname !== "/accept-invite") {
        window.location.href = "/login";
      }
    }

    return Promise.reject(apiError);
  }
);

export const api = {
  get: <T>(url: string, config?: any): Promise<T> =>
    apiClient.get(url, config).then((res: AxiosResponse<T>) => res.data),

  post: <T>(url: string, data?: any, config?: any): Promise<T> =>
    apiClient.post(url, data, config).then((res: AxiosResponse<T>) => res.data),

  put: <T>(url: string, data?: any, config?: any): Promise<T> =>
    apiClient.put(url, data, config).then((res: AxiosResponse<T>) => res.data),

  patch: <T>(url: string, data?: any, config?: any): Promise<T> =>
    apiClient.patch(url, data, config).then((res: AxiosResponse<T>) => res.data),

  delete: <T>(url: string, config?: any): Promise<T> =>
    apiClient.delete(url, config).then((res: AxiosResponse<T>) => res.data),
};

export default apiClient;
