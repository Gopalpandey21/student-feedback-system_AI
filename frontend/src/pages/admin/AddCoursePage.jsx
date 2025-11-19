import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';
import styles from './AddCoursePage.module.css'; // <-- Import CSS Module

const AddCoursePage = () => {
  const [courseCode, setCourseCode] = useState('');
  const [title, setTitle] = useState('');
  const [semester, setSemester] = useState('');
  const [selectedFacultyId, setSelectedFacultyId] = useState(''); 
  const [facultyList, setFacultyList] = useState([]); 
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // Fetch faculty list for dropdown
  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const { data } = await axios.get('/api/faculty'); 
        setFacultyList(data);
        if (data.length > 0) {
          setSelectedFacultyId(data[0].facultyId);
        }
      } catch (err) {
        console.error('Error fetching faculty for course:', err);
      }
    };
    fetchFaculty();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      const { data } = await axios.post('/api/admin/course', {
        courseCode,
        title,
        semester: Number(semester),
        facultyId: selectedFacultyId,
      });

      setSuccess(`Course ${data.title} added successfully!`);
      setCourseCode('');
      setTitle('');
      setSemester('');
    } catch (err) {
      console.error('Error adding course:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || 'Failed to add course.');
    }
  };

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Add New Course</h2>
        </div>

        <form onSubmit={submitHandler} className={styles.formCard}>
          
          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <div className={styles.formGroup}>
            <label className={styles.label}>Course Code:</label>
            <input 
              type="text" 
              value={courseCode} 
              onChange={(e) => setCourseCode(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. CSE-301"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Course Title:</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. Data Structures"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Semester:</label>
            <input 
              type="number" 
              value={semester} 
              onChange={(e) => setSemester(e.target.value)} 
              required 
              className={styles.input}
              placeholder="e.g. 3"
              min="1"
              max="8"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Assign Faculty:</label>
            <select
              value={selectedFacultyId}
              onChange={(e) => setSelectedFacultyId(e.target.value)}
              required
              className={styles.select}
            >
              <option value="">-- Select Faculty --</option>
              {facultyList.map((faculty) => (
                <option key={faculty._id} value={faculty.facultyId}> 
                  {faculty.name} ({faculty.department})
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className={styles.submitButton}>
            Create Course
          </button>
        </form>
      </main>
    </div>
  );
};

export default AddCoursePage;