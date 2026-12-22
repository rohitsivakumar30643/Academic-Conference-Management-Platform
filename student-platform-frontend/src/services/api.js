import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Request interceptor to add JWT token
API.interceptors.request.use(
  (config) => {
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

// Response interceptor to handle errors
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth Services
export const authService = {
  login: async (email, password) => {
    try {
      // Clear any existing expired tokens first
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      const response = await API.post('/auth/login', { email, password });
      const responseData = response.data;
      
      if (responseData.success && responseData.data && responseData.data.token) {
        localStorage.setItem('token', responseData.data.token);
        localStorage.setItem('user', JSON.stringify(responseData.data.user));
        return {
          success: true,
          data: responseData.data,
          message: responseData.message
        };
      } else {
        throw new Error(responseData.message || 'Login failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      throw errorMessage;
    }
  },

  register: async (userData) => {
    try {
      const response = await API.post('/auth/register', userData);
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Registration failed';
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  },

  refreshToken: async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No token available for refresh');
      }
      
      const response = await API.post('/auth/refresh-token', {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      const responseData = response.data;
      if (responseData.success && responseData.data && responseData.data.token) {
        localStorage.setItem('token', responseData.data.token);
        return {
          success: true,
          data: responseData.data,
          message: responseData.message
        };
      } else {
        throw new Error(responseData.message || 'Token refresh failed');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message || 'Token refresh failed';
      throw errorMessage;
    }
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: () => {
    return localStorage.getItem('token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

// Conference Services
export const conferenceService = {
  getAll: async () => {
    try {
      const response = await API.get('/conferences');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch conferences';
    }
  },

  getById: async (id) => {
    try {
      const response = await API.get(`/conferences/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch conference';
    }
  },

  create: async (conferenceData) => {
    try {
      const response = await API.post('/conferences', conferenceData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to create conference';
    }
  },

  update: async (id, conferenceData) => {
    try {
      const response = await API.put(`/conferences/${id}`, conferenceData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update conference';
    }
  },

  delete: async (id) => {
    try {
      await API.delete(`/conferences/${id}`);
      return true;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete conference';
    }
  }
};

// Paper Services
export const paperService = {
  getAll: async () => {
    try {
      const response = await API.get('/papers');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch papers';
    }
  },

  getById: async (id) => {
    try {
      const response = await API.get(`/papers/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch paper';
    }
  },

  create: async (paperData) => {
    try {
      const response = await API.post('/papers', paperData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to submit paper';
    }
  },

  update: async (id, paperData) => {
    try {
      const response = await API.put(`/papers/${id}`, paperData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update paper';
    }
  },

  delete: async (id) => {
    try {
      await API.delete(`/papers/${id}`);
      return true;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete paper';
    }
  }
};

// User Services
export const userService = {
  getAll: async () => {
    try {
      const response = await API.get('/users');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch users';
    }
  },

  getById: async (id) => {
    try {
      const response = await API.get(`/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch user';
    }
  },

  create: async (userData) => {
    try {
      const response = await API.post('/users', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to create user';
    }
  },

  update: async (id, userData) => {
    try {
      const response = await API.put(`/users/${id}`, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update user';
    }
  },

  delete: async (id) => {
    try {
      await API.delete(`/users/${id}`);
      return true;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete user';
    }
  }
};

// Health Check
export const healthCheck = async () => {
  try {
    const response = await API.get('/health');
    return response.data;
  } catch (error) {
    throw 'Backend is not responding';
  }
};

export default API;
