import axios, { InternalAxiosRequestConfig, AxiosResponse, AxiosError } from "axios";
import { storage } from "@/lib/localStorage";
import { store } from "@/redux/store";
import { logout } from "@/redux/slices/authSlice";
import { appToast } from "@/lib/toast";

const baseURL = process.env.NEXT_PUBLIC_BACKEND_URL;

const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = storage.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    if (response.data && response.data.statusCode === 401) {
      store.dispatch(logout());
      storage.removeToken();
      if (typeof window !== "undefined") {
        const path = window.location.pathname;
        if (path !== "/login" && path !== "/register") {
          appToast.warning("Your session has expired. Please sign in again.");
          window.location.href = "/login";
        }
      }
    }
    return response;
  },
  (error: AxiosError) => {
    const isUnauthorized =
      error.response?.status === 401 ||
      (error.response?.data as { statusCode?: number } | undefined)?.statusCode === 401;

    if (isUnauthorized) {
      store.dispatch(logout());
      storage.removeToken();
      if (typeof window !== "undefined") {
        const path = window.location.pathname;
        if (path !== "/login" && path !== "/register") {
          appToast.warning("Your session has expired. Please sign in again.");
          window.location.href = "/login";
        }
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;