import axios from 'axios';
import { store } from '../store';
import { logout } from '../features/auth/authSlice';

// Use an environment variable or constant for Base URL
const BASE_URL = 'https://api.yourdomain.com/v1';

export const baseApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Request Interceptor
baseApi.interceptors.request.use(
  (config) => {
    const state = store.getState();
    const token = state.auth.userToken;

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor for generic error handling & token refresh logic
baseApi.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check for 401 Unauthorized (e.g. token expired)
    if (error.response && error.response.status === 401) {
      console.log('Session expired. Logging out...');
      store.dispatch(logout());
      // Handle navigation to login screen if needed, usually handled by React component listening to auth state
    }
    
    // Global toast or error notification can go here
    if (error.response && error.response.status >= 500) {
      console.warn('Server Error, please try again later.');
    }

    return Promise.reject(error);
  }
);
