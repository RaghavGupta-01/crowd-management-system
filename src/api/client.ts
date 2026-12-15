import axios from 'axios';
import { tokenStorage } from '../utils/tokenStorage';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(undefined, (error) => {
  const isLogin = error.config?.url?.includes('/api/auth/login');
  if (
    error.response?.status === 401 &&
    !isLogin &&
    window.location.pathname !== '/login'
  ) {
    tokenStorage.clear();
    window.location.assign('/login');
  }

  const rawData = error.response?.data;
  let data:
    | { errorMessage?: string; message?: string; error?: string }
    | undefined;

  if (typeof rawData === 'string') {
    try {
      data = JSON.parse(rawData);
    } catch {
      data = { errorMessage: rawData };
    }
  } else if (rawData && typeof rawData === 'object') {
    data = rawData as {
      errorMessage?: string;
      message?: string;
      error?: string;
    };
  }

  const message =
    data?.errorMessage || data?.message || data?.error || error.message;

  return Promise.reject(new Error(message));
});
