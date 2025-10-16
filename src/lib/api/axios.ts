import axios from 'axios';
import { API_CONFIG } from './config';

// Create axios instance
export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to add auth token and consistent seed
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Ensure params object exists
    if (!config.params) {
      config.params = {};
    }

    // Log request details for debugging
    // console.log('API Request:', {
    //   url: config.url,
    //   baseURL: config.baseURL,
    //   params: config.params,
    //   method: config.method,
    // });

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    // console.log('API Response:', {
    //   url: response.config.url,
    //   status: response.status,
    //   data: response.data,
    // });
    return response;
  },
  (error) => {
    // console.error('API Error:', {
    //   url: error.config?.url,
    //   status: error.response?.status,
    //   message: error.message,
    // });
    return Promise.reject(error);
  }
);
