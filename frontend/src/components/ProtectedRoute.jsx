import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { userInfo } = useAuth(); // Get the user info from global state

  // Check if user is logged in
  if (userInfo) {
    // If yes, show the page they asked for
    return <Outlet />; 
  } else {
    // If no, redirect them to the login page
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;