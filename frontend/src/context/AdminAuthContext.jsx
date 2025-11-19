// frontend/src/context/AdminAuthContext.jsx

import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [adminInfo, setAdminInfoState] = useState(() => {
    const storedAdmin = localStorage.getItem('adminInfo');
    return storedAdmin ? JSON.parse(storedAdmin) : null;
  });

  const setAdminInfo = (data) => {
    setAdminInfoState(data);
    if (data) {
      localStorage.setItem('adminInfo', JSON.stringify(data));
    } else {
      localStorage.removeItem('adminInfo');
    }
  };

  const logoutAdmin = async () => {
    try {
      await axios.post('/api/admin/logout');
    } catch (error) {
      console.error('Admin Logout Error:', error);
    } finally {
      localStorage.removeItem('adminInfo');
      setAdminInfoState(null);

      // Crucially, delete the specific admin cookie from the browser too (frontend-side)
      document.cookie = 'jwtAdmin=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      
      window.location.href = '/admin/login';
    }
  };

  return (
    <AdminAuthContext.Provider value={{ adminInfo, setAdminInfo, logoutAdmin }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  return useContext(AdminAuthContext);
};