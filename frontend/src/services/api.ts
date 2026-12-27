import axios from 'axios';

// Create axios instance with base URL pointing to the backend
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1', // Backend URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Helper function for GET requests
export const fetchFromBackend = async (
  endpoint: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  data?: any
) => {
  try {
    let response;
    
    switch (method) {
      case 'GET':
        response = await api.get(endpoint);
        break;
      case 'POST':
        response = await api.post(endpoint, data);
        break;
      case 'PUT':
        response = await api.put(endpoint, data);
        break;
      case 'DELETE':
        response = await api.delete(endpoint);
        break;
      default:
        response = await api.get(endpoint);
    }
    
    return {
      data: response.data,
      status: response.status,
      statusText: response.statusText,
    };
  } catch (error: any) {
    console.error(`API Error [${method} ${endpoint}]:`, error.message);
    
    if (error.response) {
      // Server responded with error status
      throw new Error(
        error.response.data?.detail ||
        error.response.data?.message ||
        `Error ${error.response.status}`
      );
    } else if (error.request) {
      // No response received
      throw new Error('No response received from server. Please check if the backend is running.');
    } else {
      // Error setting up the request
      throw new Error(error.message || 'Request failed');
    }
  }
};

// Helper function for POST requests
export const postToBackend = async (
  endpoint: string,
  data: any
): Promise<any> => {
  return fetchFromBackend(endpoint, 'POST', data);
};

// Helper function for PUT requests
export const putToBackend = async (
  endpoint: string,
  data: any
): Promise<any> => {
  return fetchFromBackend(endpoint, 'PUT', data);
};

// Helper function for DELETE requests
export const deleteFromBackend = async (
  endpoint: string
): Promise<any> => {
  return fetchFromBackend(endpoint, 'DELETE');
};

export default api;
