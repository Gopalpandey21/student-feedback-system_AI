import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import styles from './AddFacultyPage.module.css'; // <-- Import CSS Module

const AddFacultyPage = () => {
  const [facultyId, setFacultyId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const { data } = await axios.post('/api/admin/faculty', {
        facultyId,
        name,
        email,
        department,
        imageUrl,
      });

      setSuccess(`Faculty ${data.name} added successfully!`);
      // Clear form
      setFacultyId('');
      setName('');
      setEmail('');
      setDepartment('');
      setImageUrl('');
    } catch (err) {
      console.error('Error adding faculty:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Failed to add faculty.');
    }
  };

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Add New Faculty</h2>
        </div>

        <form onSubmit={submitHandler} className={styles.formCard}>
          
          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <div className={styles.formGroup}>
            <label className={styles.label}>Faculty ID:</label>
            <input 
              type="text" 
              value={facultyId} 
              onChange={(e) => setFacultyId(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. FAC001"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Name:</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. Dr. Amit Verma"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email:</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. amit@university.edu"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Department:</label>
            <input 
              type="text" 
              value={department} 
              onChange={(e) => setDepartment(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. Computer Science"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Image URL (Optional):</label>
            <input 
              type="text" 
              value={imageUrl} 
              onChange={(e) => setImageUrl(e.target.value)} 
              className={styles.input}
              placeholder="https://..."
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Add Faculty Member
          </button>
        </form>
      </main>
    </div>
  );
};

export default AddFacultyPage;