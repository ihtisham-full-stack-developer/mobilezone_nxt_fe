import axios from "axios";
import { API_BASE_URL } from "@/constants/api";
import { getAccessToken } from "@/lib/session";

/**
 * App HTTP client — talks to Django at http://127.0.0.1:8000/api
 */
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
});

function isPublicAuthUrl(url = "") {
  return /auth\/(signup|login)\/?/.test(url);
}

axiosInstance.interceptors.request.use((config) => {
  if (config.url && !config.url.includes("?") && !config.url.endsWith("/")) {
    config.url = `${config.url}/`;
  }

  if (!isPublicAuthUrl(config.url)) {
    const access = getAccessToken();
    if (access) {
      config.headers.Authorization = `Bearer ${access}`;
    }
  }

  if (config.data instanceof FormData) {
    if (typeof config.headers.delete === "function") {
      config.headers.delete("Content-Type");
    } else {
      delete config.headers["Content-Type"];
    }
  } else if (config.data && typeof config.data === "object") {
    config.headers["Content-Type"] = "application/json";
  }
  return config;
});

export default axiosInstance;
