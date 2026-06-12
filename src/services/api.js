// src/services/api.js
// Axios base instance — auto-attaches JWT Bearer token to every request.
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — inject JWT token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('luxe_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 (token expired / invalid)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token invalid or expired — clear session
      localStorage.removeItem('luxe_jwt_token');
      localStorage.removeItem('luxe_mongo_user');
    }
    return Promise.reject(error);
  }
);

export default api;
