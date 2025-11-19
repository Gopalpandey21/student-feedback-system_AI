import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../../context/AdminAuthContext'; // <-- 1. Import the AdminAuth hook

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { setAdminInfo } = useAdminAuth(); // <-- 2. Get the setAdminInfo function

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const { data } = await axios.post('/api/admin/login', {
        email,
        password,
      });

      console.log('Admin Login Successful:', data);
      
      setAdminInfo(data); // <-- 3. (CRITICAL) Save admin info to global state
      
      navigate('/admin/dashboard'); 

    } catch (err) {
      console.error('Admin Login Error:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Admin login failed');
    }
  };

  return (
    <div>
      <h2>Admin Login</h2>
      <form onSubmit={submitHandler}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        
        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <button type="submit">Login as Admin</button>
      </form>
    </div>
  );
};

export default AdminLoginPage;