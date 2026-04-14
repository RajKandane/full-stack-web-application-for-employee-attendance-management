import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const AuthContext = createContext();

const API_URL = process.env.REACT_APP_BACKEND_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired session
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const errorMsg = error.response?.data?.error || 'Session expired';

      if (errorMsg.includes('expired') || errorMsg.includes('Invalid')) {
        localStorage.removeItem('token');
        localStorage.removeItem('employee');
        localStorage.removeItem('loginTime');

        toast.error('Session expired. Please login again.');

        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const AuthProvider = ({ children }) => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  // Handle refresh + session expiry
  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedEmployee = localStorage.getItem('employee');
    const loginTime = localStorage.getItem('loginTime');

    if (token && storedEmployee) {
      setEmployee(JSON.parse(storedEmployee));

      if (loginTime) {
        const diff = Date.now() - loginTime;

        if 
        (diff > 15 * 60 * 1000) 
        //(diff > 1 * 60 * 1000) 
        {
          // Session already expired
          localStorage.removeItem('token');
          localStorage.removeItem('employee');
          localStorage.removeItem('loginTime');
          setEmployee(null);
          window.location.href = '/login';
        } else {
          // Continue remaining session time
          setTimeout(() => {
            localStorage.removeItem('token');
            localStorage.removeItem('employee');
            localStorage.removeItem('loginTime');
            setEmployee(null);
            toast.error('Session expired. Please login again.');
            window.location.href = '/login';
          }, 
           15 * 60 * 1000 - diff);
          //1 * 60 * 1000 - diff);
        }
      }
    }

    setLoading(false);
  }, []);

  // LOGIN FUNCTION (UPDATED)
  const login = async (username, password) => {
    const response = await api.post('/api/auth/login', { username, password });
    const { token, employee } = response.data;
    
    localStorage.setItem('token', token);
    localStorage.setItem('employee', JSON.stringify(employee));

    // Save login time
    localStorage.setItem('loginTime', Date.now());

    setEmployee(employee);

    // Auto logout after 15 minutes
    setTimeout(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('employee');
      localStorage.removeItem('loginTime');
      setEmployee(null);
      toast.error('Session expired. Please login again.');
      window.location.href = '/login';
    }, 
     15 * 60 * 1000);
    //  1 * 60 * 1000);

    return employee;
  };

  // LOGOUT FUNCTION
  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('employee');
      localStorage.removeItem('loginTime');
      setEmployee(null);
    }
  };

  return (
    <AuthContext.Provider value={{ employee, login, logout, loading, api }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export { api };