import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import styles from './EnrollStudentPage.module.css'; // <-- Import CSS Module

const EnrollStudentPage = () => {
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('');
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const studentRes = await axios.get('/api/admin/students?attendance=0');
        setStudents(studentRes.data);

        const courseRes = await axios.get('/api/courses');
        setCourses(courseRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };
    fetchData();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!selectedStudent || !selectedCourse) {
      setError('Please select both a student and a course.');
      return;
    }

    try {
      const { data } = await axios.post('/api/admin/enroll', {
        studentId: selectedStudent,
        courseId: selectedCourse
      });
      setMessage(data.message); 
    } catch (err) {
      setError(err.response?.data?.message || 'Enrollment failed');
    }
  };

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Enroll Student in Course</h2>
        </div>
        
        <form onSubmit={submitHandler} className={styles.formCard}>
          
          {error && <div className={styles.error}>{error}</div>}
          {message && <div className={styles.success}>{message}</div>}
          
          <div className={styles.formGroup}>
            <label className={styles.label}>Select Student:</label>
            <select 
              value={selectedStudent} 
              onChange={(e) => setSelectedStudent(e.target.value)}
              className={styles.select}
            >
              <option value="">-- Choose Student --</option>
              {students.map((s) => (
                <option key={s._id} value={s._id}>
                  {s.name} ({s.studentId})
                </option>
              ))}
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Select Course:</label>
            <select 
              value={selectedCourse} 
              onChange={(e) => setSelectedCourse(e.target.value)}
              className={styles.select}
            >
              <option value="">-- Choose Course --</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.title} ({c.courseCode}) - {c.faculty?.name}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className={styles.submitButton}>
            Enroll Student
          </button>
        </form>
      </main>
    </div>
  );
};

export default EnrollStudentPage;