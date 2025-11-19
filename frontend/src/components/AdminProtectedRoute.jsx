import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';

const AdminProtectedRoute = () => {
  const { adminInfo } = useAdminAuth(); // Get admin info from global state

  if (adminInfo) {
    return <Outlet />; 
  } else {
    return <Navigate to="/admin/login" replace />;
  }
};

export default AdminProtectedRoute;