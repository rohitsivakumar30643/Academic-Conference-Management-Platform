/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';
import { formatErrorMessage } from '../utils/validation';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = authService.getToken();
    if (token && !user) {
      // Validate token and get user info
      const currentUser = authService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);
      }
    }
    setLoading(false);
  }, [user]);

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.login(email, password);
      
      if (response.success && response.data) {
        setUser(response.data.user);
        return { success: true, data: response.data, message: response.message };
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (err) {
      const errorMessage = formatErrorMessage(err);
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setLoading(false);
    }
  };

  const refreshToken = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.refreshToken();
      
      if (response.success && response.data) {
        setUser(response.data.user);
        return { success: true, data: response.data, message: response.message };
      } else {
        throw new Error(response.message || 'Token refresh failed');
      }
    } catch (err) {
      const errorMessage = formatErrorMessage(err);
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.register(userData);
      
      return { success: true, data: response };
    } catch (err) {
      const errorMessage = formatErrorMessage(err);
      setError(errorMessage);
      return {
        success: false,
        message: errorMessage
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    authService.logout();
  };

  const clearError = () => {
    setError(null);
  };

  const isAdmin = () => {
    return user?.role?.toUpperCase() === 'ADMIN';
  };

  const isReviewer = () => {
    return user?.role?.toUpperCase() === 'REVIEWER';
  };

  const isParticipant = () => {
    return user?.role?.toUpperCase() === 'PARTICIPANT';
  };

  const isAuthenticated = () => {
    return !!user && !!authService.getToken();
  };

  const value = {
    user,
    login,
    register,
    logout,
    refreshToken,
    clearError,
    isAdmin,
    isReviewer,
    isParticipant,
    isAuthenticated,
    loading,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
