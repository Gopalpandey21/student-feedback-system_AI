import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import styles from './LoginPage.module.css';
import { useAuth } from '../context/AuthContext'; 
import clgimg from '../assets/clgimg.jpg'; 
// Imported as collageBg

const LoginPage = () => {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { setUserInfo } = useAuth(); 

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const { data } = await axios.post('/api/students/login', {
        studentId,
        password,
      });

      console.log('Login Successful:', data);
      
      setUserInfo(data); 
      
      navigate('/dashboard'); 

    } catch (err) {
      console.error('Login Error:', err.response?.data?.message);
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div 
      className={styles.loginContainer} 
      style={{ backgroundImage: `url(${clgimg})` }} // Use the correct variable name
    >
      <div className={styles.loginBox}>
        <h1>Student Login</h1>
        <form onSubmit={submitHandler}>
          <div className={styles.formGroup}>
            <label htmlFor="studentId">Student ID:</label>
            <input
              type="text"
              id="studentId"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && <p className={styles.error}>{error}</p>}
          
          <button type="submit" className={styles.loginButton}>Login</button>
        </form>
        <p style={{ marginTop: '20px' }}>
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;