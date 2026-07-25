import axios from "axios";
import { BASE_API } from "../lib/api.js";

const API = axios.create({
  baseURL: `${BASE_API}/auth`,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
export const registerUser = (data) => API.post("/register", data);

export const loginUser = (data) => API.post("/login", data);