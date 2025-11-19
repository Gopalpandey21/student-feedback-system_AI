// frontend/src/context/AuthContext.jsx

import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfoState] = useState(() => {
    const storedUser = localStorage.getItem('userInfo');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const setUserInfo = (data) => {
    setUserInfoState(data);
    if (data) {
      localStorage.setItem('userInfo', JSON.stringify(data));
    } else {
      localStorage.removeItem('userInfo');
    }
  };

  const logout = async () => {
    try {
      await axios.post('/api/students/logout');
    } catch (error) {
      console.error('Logout API Error:', error);
    } finally {
      localStorage.removeItem('userInfo');
      setUserInfoState(null);
      
      // Crucially, delete the specific student cookie from the browser too (frontend-side)
      // This is important if for some reason the backend cookie deletion fails
      document.cookie = 'jwtStudent=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';

      window.location.href = '/login'; 
    }
  };

  return (
    <AuthContext.Provider value={{ userInfo, setUserInfo, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};