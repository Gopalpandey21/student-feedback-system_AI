import React, { useState } from 'react';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import styles from '../../pages/admin/AddCoursePage.module.css'; // Reusing existing styles

const UploadQuestionsPage = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage(null);
    setError(null);
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!file) {
        setError("Please select a JSON file first.");
        return;
    }

    // Create FormData object to send file
    const formData = new FormData();
    // 'questionFile' must match the backend multer config used in adminRoutes.js
    formData.append('questionFile', file); 

    try {
      const config = {
        headers: {
          // Important for sending files
          'Content-Type': 'multipart/form-data',
        },
      };

      const { data } = await axios.post('/api/admin/questions/upload', formData, config);
      setMessage(data.message);
      setFile(null);
      // Reset file input manually if needed
      e.target.reset();
    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <AdminSidebar />
      <main className={styles.container}>
        <div className={styles.header}>
            <h2 className={styles.title}>Upload Feedback Questions JSON</h2>
        </div>
        
        {message && <div className={styles.success}>{message}</div>}
        {error && <div className={styles.error}>{error}</div>}

        <form onSubmit={submitHandler} className={styles.formCard}>
            <p style={{marginBottom: '15px', color: '#666'}}>
                Warning: Uploading a new file will replace all existing questions.
            </p>
            <div className={styles.formGroup}>
                <label className={styles.label}>Select .json File:</label>
                <input 
                    type="file" 
                    accept=".json"
                    onChange={handleFileChange}
                    className={styles.input} 
                    style={{padding: '10px'}}
                />
            </div>
            <button type="submit" className={styles.submitButton} disabled={!file}>
                Upload Questions
            </button>
        </form>
      </main>
    </div>
  );
};

export default UploadQuestionsPage;