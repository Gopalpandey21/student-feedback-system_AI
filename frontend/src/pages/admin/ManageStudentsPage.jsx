import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import styles from './ManageStudentsPage.module.css'; // <-- Import CSS Module

const ManageStudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [attendanceFilter, setAttendanceFilter] = useState(0);

  const fetchStudents = async (attendance) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/admin/students?attendance=${attendance}`);
      setStudents(data);
    } catch (err) {
      console.error('Error fetching students:', err);
      setError('Failed to load students. Are you logged in as an Admin?');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudents(attendanceFilter);
  }, []);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchStudents(attendanceFilter);
  };

  // Helper to color code attendance
  const getAttendanceStyle = (percentage) => {
    if (percentage >= 75) return { backgroundColor: '#d4edda', color: '#155724' }; // Green
    if (percentage >= 60) return { backgroundColor: '#fff3cd', color: '#856404' }; // Yellow
    return { backgroundColor: '#f8d7da', color: '#721c24' }; // Red
  };

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Manage Students</h2>
        </div>

        {/* --- Filter Form --- */}
        <form onSubmit={handleFilterSubmit} className={styles.filterSection}>
          <label htmlFor="attendance" className={styles.filterLabel}>
            Filter by Attendance (%):
          </label>
          <input
            type="number"
            id="attendance"
            value={attendanceFilter}
            onChange={(e) => setAttendanceFilter(e.target.value)}
            min="0"
            max="100"
            className={styles.input}
          />
          <button type="submit" className={styles.filterButton}>Apply Filter</button>
        </form>

        {/* --- Student Table --- */}
        {loading && <p className={styles.loading}>Loading students...</p>}
        
        {error && <div className={styles.error}>{error}</div>}
        
        {!loading && !error && (
          <div className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Semester</th>
                  <th>Attendance</th>
                </tr>
              </thead>
              <tbody>
                {students.length > 0 ? (
                  students.map((student) => (
                    <tr key={student._id}>
                      <td className={styles.studentId}>{student.studentId}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.semester}</td>
                      <td>
                        <span 
                          className={styles.attendanceBadge}
                          style={getAttendanceStyle(student.attendance)}
                        >
                          {student.attendance}%
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className={styles.empty}>No students found matching criteria.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default ManageStudentsPage;