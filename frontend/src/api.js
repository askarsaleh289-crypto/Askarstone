import axios from "axios";

const trimTrailingSlashes = (value) => String(value || "").replace(/\/+$/, "");
const PRODUCTION_API_URL = "https://askarstone-production.up.railway.app/api";

const defaultApiUrl = () => {
  if (typeof window === "undefined") return "http://localhost:5000/api";

  const host = window.location.hostname;
  const isLocalhost = host === "localhost" || host === "127.0.0.1";

  return isLocalhost ? "http://localhost:5000/api" : PRODUCTION_API_URL;
};

export const API_BASE_URL = trimTrailingSlashes(
  process.env.REACT_APP_API_URL || defaultApiUrl()
);

export const SERVER_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export const assetUrl = (path) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;

  const cleanPath = String(path).replace(/^\/+/, "");
  return encodeURI(`${SERVER_BASE_URL}/${cleanPath}`);
};

const API = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000
});
API.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default API;

