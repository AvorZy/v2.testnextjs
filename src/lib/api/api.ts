// lib/api/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",
  withCredentials: true,
});

// Interceptor to suppress 401 errors in console
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't log 401 errors for /api/users (silent auth checks)
    if (error.config?.url?.includes('/api/users') && error.response?.status === 401) {
      return Promise.reject(error);
    }
    
    // Log other errors normally
    if (error.response) {
      console.error('API Error:', {
        status: error.response.status,
        url: error.config?.url,
        message: error.response.data?.message
      });
    }
    
    return Promise.reject(error);
  }
);

export default api;