import axios from 'axios';

import { ApiError } from './api-error';
import { env } from './env';

/**
 * Shared axios instance. Use this for every request so base URL, headers,
 * auth and error normalisation are configured in one place.
 */
export const apiClient = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: 15_000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  // Attach auth here, e.g.:
  // const token = useAuthStore.getState().token;
  // if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    // Handle global cases here (e.g. 401 → refresh token or redirect to login).
    return Promise.reject(ApiError.fromAxiosError(error));
  },
);
