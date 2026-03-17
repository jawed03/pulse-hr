import axios from 'axios';

// Create an axios instance with default configuration
const api = axios.create({
  baseURL: 'https://wkp5ez9o0m.execute-api.eu-west-2.amazonaws.com/prod/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
}); 

// Request interceptor for adding auth tokens if needed
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });

    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      // Redirect to login if needed
      window.location.href = '/login';
    }

    // Don't reject CORS errors, let them bubble up
    if (error.message?.includes('CORS')) {
      console.warn('CORS error detected. Backend may need CORS configuration.');
    }

    return Promise.reject(error);
  }
);

export default api;