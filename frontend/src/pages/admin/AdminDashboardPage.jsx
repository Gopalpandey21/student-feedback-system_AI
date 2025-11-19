import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from "../../components/AdminSidebar";
import styles from './AdminDashboardPage.module.css'; // <-- Import CSS Module

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const { data } = await axios.get('/api/admin/stats');
        setStats(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching admin stats:', err);
        setError('Failed to load admin dashboard. Are you logged in as an Admin?');
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.dashboardContainer}>
        <div className={styles.header}>
          <h2 className={styles.title}>Admin Dashboard</h2>
        </div>

        {loading && <p className={styles.loading}>Loading admin stats...</p>}
        
        {error && <div className={styles.error}>{error}</div>}
        
        {!loading && !error && stats && (
          <div className={styles.statsGrid}>
            
            {/* Card 1: Overall Ratings */}
            <div className={`${styles.card} ${styles.ratingCard}`}>
              <h3 className={styles.cardTitle}>Overall Rating</h3>
              <p className={styles.statValue}>4.1 / 5</p>
              <p className={styles.subText}>Average across all faculty & courses</p>
            </div>

            {/* Card 2: Top Rated Faculty */}
            {stats.topFaculty && stats.topFaculty.length > 0 && (
              <div className={`${styles.card} ${styles.facultyCard}`}>
                <h3 className={styles.cardTitle}>Top Faculty</h3>
                <div>
                  {stats.topFaculty.map(fac => (
                    <div key={fac._id} className={styles.facultyItem}>
                      <span className={styles.facultyName}>{fac.name}</span>
                      <span className={styles.facultyRating}>{fac.averageRating} ★</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Card 3: Total Students (Example Data from API) */}
            <div className={`${styles.card} ${styles.studentCard}`}>
              <h3 className={styles.cardTitle}>Total Students</h3>
              <p className={styles.statValue}>{stats.totalStudents || 0}</p>
              <p className={styles.subText}>Enrolled in the system</p>
            </div>

            {/* Card 4: Recent Feedback Placeholder */}
            <div className={`${styles.card} ${styles.feedbackCard}`}>
              <h3 className={styles.cardTitle}>Recent Feedback</h3>
              <p className={styles.subText} style={{ fontStyle: 'italic' }}>
                Feature coming soon...
              </p>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboardPage;