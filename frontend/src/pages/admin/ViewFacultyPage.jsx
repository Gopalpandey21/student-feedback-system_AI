import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import styles from './ViewFacultyPage.module.css'; // <-- Import CSS Module

const ViewFacultyPage = () => {
  const [facultyList, setFacultyList] = useState([]);
  const [semester, setSemester] = useState(''); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchFacultyBySemester = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = '/api/admin/faculty';
      if (semester) {
        url += `?semester=${semester}`;
      }
      const { data } = await axios.get(url);
      setFacultyList(data);
    } catch (err) {
      console.error("Error fetching faculty:", err);
      setError("Failed to fetch faculty list.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchFacultyBySemester();
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    fetchFacultyBySemester();
  };

  const handleClear = () => {
    setSemester('');
    // We need to fetch all faculty again (empty filter)
    // Since state update is async, we can't just call fetch immediately with state
    // So we manually call the base URL here or use a useEffect dependency on 'semester'
    // A simple manual call is safe here:
    (async () => {
        setLoading(true);
        try {
            const { data } = await axios.get('/api/admin/faculty');
            setFacultyList(data);
        } catch(e) { setError("Error resetting list"); }
        setLoading(false);
    })();
  };

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
            <h2 className={styles.title}>View Faculty by Semester</h2>
        </div>

        {/* --- Filter Section --- */}
        <form onSubmit={handleFilter} className={styles.filterCard}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>Filter by Semester:</label>
            <input 
              type="number" 
              placeholder="e.g. 2" 
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className={styles.input}
              min="1"
              max="8"
            />
          </div>
          <button type="submit" className={styles.searchBtn}>
            Search
          </button>
          <button type="button" onClick={handleClear} className={styles.clearBtn}>
            Clear Filter
          </button>
        </form>

        {/* --- Table Section --- */}
        {loading && <p className={styles.loading}>Loading faculty data...</p>}
        
        {error && <div className={styles.error}>{error}</div>}
        
        {!loading && !error && (
          <div className={styles.tableCard}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Courses Taught</th>
                </tr>
              </thead>
              <tbody>
                {facultyList.length > 0 ? (
                  facultyList.map((faculty) => (
                    <tr key={faculty._id}>
                      <td style={{fontWeight: '600', color: '#2c3e50'}}>
                        {faculty.name}
                      </td>
                      <td>{faculty.department}</td>
                      <td className={styles.emailText}>{faculty.email}</td>
                      <td>
                        {faculty.coursesTaught && faculty.coursesTaught.length > 0 
                          ? faculty.coursesTaught.map(c => (
                              <span key={c._id} className={styles.courseTag}>
                                {c.title}
                              </span>
                            )) 
                          : <span style={{color: '#bdc3c7'}}>No active courses</span>
                        }
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className={styles.empty}>
                      No faculty found matching your criteria.
                    </td>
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

export default ViewFacultyPage;