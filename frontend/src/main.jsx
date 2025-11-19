import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import axios from 'axios';
import { AuthProvider } from './context/AuthContext.jsx';
import { AdminAuthProvider } from './context/AdminAuthContext.jsx'; // 1. Import AdminAuthProvider

axios.defaults.withCredentials = true;

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <AdminAuthProvider> {/* 2. Wrap your App with AdminAuthProvider too */}
        <App />
      </AdminAuthProvider>
    </AuthProvider>
  </React.StrictMode>,
);