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
  const status = error.response?.status;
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

  const isExpiredToken =
    status === 401 || (status === 403 && /token/i.test(message ?? ''));

  if (isExpiredToken && !isLogin) {
    tokenStorage.clear();
    try {
      sessionStorage.clear();
    } catch {
      // Ignore storage errors in restricted environments
    }
    if (window.location.pathname !== '/login') {
      window.location.assign('/login');
    }
  }

  return Promise.reject(new Error(message));
});
