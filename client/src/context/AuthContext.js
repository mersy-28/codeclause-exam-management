import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create context
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    isAuthenticated: false,
    user: null,
    token: null,
    loading: true,
  });

  useEffect(() => {
    // Check for token in localStorage
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (token && user) {
      // Set auth token header
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setAuth({
        isAuthenticated: true,
        user,
        token,
        loading: false,
      });

      // Verify token and get current user
      loadUser(token);
    } else {
      setAuth({ ...auth, loading: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load user data using token
  const loadUser = async (token) => {
    try {
      const res = await axios.get('http://localhost:5000/api/auth/me');
      setAuth({
        isAuthenticated: true,
        user: res.data.user,
        token,
        loading: false,
      });
    } catch (err) {
      console.error('Error loading user:', err);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setAuth({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false,
      });
    }
  };

  // Login user
  const loginUser = async (userData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', userData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Set auth token header
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      
      setAuth({
        isAuthenticated: true,
        user: res.data.user,
        token: res.data.token,
        loading: false,
      });
      
      return res.data;
    } catch (err) {
      console.error('Login error:', err);
      throw err.response?.data || { message: 'An error occurred during login' };
    }
  };

  // Register user
  const registerUser = async (userData) => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', userData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      // Set auth token header
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      
      setAuth({
        isAuthenticated: true,
        user: res.data.user,
        token: res.data.token,
        loading: false,
      });
      
      return res.data;
    } catch (err) {
      console.error('Registration error:', err);
      throw err.response?.data || { message: 'An error occurred during registration' };
    }
  };

  // Logout user
  const logoutUser = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Remove auth token header
    delete axios.defaults.headers.common['Authorization'];
    
    setAuth({
      isAuthenticated: false,
      user: null,
      token: null,
      loading: false,
    });
  };

  return (
    <AuthContext.Provider value={{ 
      auth, 
      loginUser, 
      registerUser, 
      logoutUser 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
