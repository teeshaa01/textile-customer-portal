import axios from 'axios';
import { mockAxiosAdapter } from './mockAdapter';

export const TOKEN_STORAGE_KEY = 'surattex_token';
export const USER_STORAGE_KEY = 'surattex_user';

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const IS_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== 'false';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  ...(IS_MOCK_API ? { adapter: mockAxiosAdapter } : {}),
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const requestUrl = error?.config?.url || '';
    const isLoginAttempt = requestUrl.includes('/auth/login');

    if (status === 401 && !isLoginAttempt) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(USER_STORAGE_KEY);
      window.dispatchEvent(
        new CustomEvent('auth:expired', {
          detail: {
            message:
              error?.response?.data?.message ||
              'Your session has expired. Please sign in again.',
          },
        })
      );
    }

    return Promise.reject(error);
  }
);

export default api;
