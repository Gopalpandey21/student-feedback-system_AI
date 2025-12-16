import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import styles from './SignUpPage.module.css'; // Import the CSS Module
import clgimg from '../assets/clgimg.jpg'; // Import the image

const SignUpPage = () => {
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [semester, setSemester] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      const { data } = await axios.post('/api/students/register', {
        name,
        studentId,
        email,
        password,
        semester: Number(semester),
      });

      console.log('Registration Successful:', data);
      alert('Account created! You can now log in.');
      navigate('/login'); 
      
    } catch (err) {
      console.error('Sign Up Error:', err.response?.data?.message);
      setError(err.response?.data?.message || 'Sign up failed');
    }
  };

  return (
    <div 
      className={styles.formContainer} // Use the correct class from CSS module
      style={{ backgroundImage: `url(${clgimg})` }} // Apply background image here
    >
      {/* Remove the extra wrapper div, the formContainer is the wrapper */}
      
      <div className={styles.formBox}>
        <h1>Create Your Account</h1>
        <form onSubmit={submitHandler}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name:</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">University Email:</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="studentId">Student ID:</label>
            <input
              id="studentId"
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="semester">Semester:</label>
            <input
              id="semester"
              type="number"
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && <p className={styles.error}>{error}</p>}
          
          <button type="submit" className={styles.submitButton}>Sign Up</button>
        </form>
        
        <p className={styles.loginLink}>
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;