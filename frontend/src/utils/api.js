import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 errors - token expired or invalid
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired - clear it immediately
      const currentPath = window.location.pathname;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Only redirect if not already on login/signup pages
      if (currentPath !== '/login' && currentPath !== '/signup') {
        // Update the page state without full reload if possible
        window.dispatchEvent(new CustomEvent('auth:logout'));
        setTimeout(() => {
          window.location.href = '/login?expired=true';
        }, 100);
      }
    }
    return Promise.reject(error);
  }
);

export default api;

