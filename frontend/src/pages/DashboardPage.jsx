import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import styles from './DashboardPage.module.css'; // <-- Import the CSS Module

const DashboardPage = () => {
  const { userInfo } = useAuth(); // Get logged-in user info
  const [topFaculty, setTopFaculty] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTopFaculty = async () => {
      try {
        // Fetch all faculty, assuming backend sorts by rating
        const { data } = await axios.get('/api/faculty');
        
        if (data && data.length > 0) {
          setTopFaculty(data[0]);
        }
      } catch (err) {
        console.error("Error fetching dashboard data", err);
        setError('Could not load top faculty data.'); 
      }
    };

    fetchTopFaculty();
  }, []);

  return (
    <div>
      <Sidebar />
      
      {/* Main Content Area with correct margin for Sidebar */}
      <main className={styles.dashboardContainer}>
        
        {/* Header Section */}
        <div className={styles.header}>
          <h1 className={styles.title}>Dashboard</h1>
          <p className={styles.subtitle}>
            Welcome back, {userInfo?.name || 'Student'}!
          </p>
        </div>

        {error && <div className={styles.error}>{error}</div>}

        {/* Grid Layout */}
        <div className={styles.statsGrid}>
          
          {/* Card 1: Top Rated Faculty (Dynamic Data) */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>
              <span>🏆 Top Rated Faculty</span>
            </div>
            
            {topFaculty ? (
              <div>
                <h2 className={styles.facultyName}>{topFaculty.name}</h2>
                <span className={styles.ratingBadge}>
                  {topFaculty.averageRating ? Number(topFaculty.averageRating).toFixed(1) : "N/A"} / 5 ★
                </span>
                <p className={styles.infoText}>
                  {topFaculty.department} Department
                </p>
                <p className={styles.infoText} style={{fontSize: '0.9em', marginTop: '10px', fontStyle: 'italic'}}>
                  "Highest rated faculty member this semester."
                </p>
              </div>
            ) : (
              <p className={styles.infoText}>Loading data...</p>
            )}
          </div>

          {/* Card 2: Status (Static Info) */}
          <div className={styles.card} style={{ borderTopColor: '#e67e22' }}>
            <div className={styles.cardTitle}>
               <span>📝 Feedback Status</span>
            </div>
            <p className={styles.infoText}>
               Your feedback helps improve the university standards. Please check the "Give Feedback" section for pending forms.
            </p>
          </div>

           {/* Card 3: Announcements (Static Info) */}
           <div className={styles.card} style={{ borderTopColor: '#9b59b6' }}>
            <div className={styles.cardTitle}>
               <span>📢 Announcements</span>
            </div>
            <p className={styles.infoText}>
               • End semester feedback is now open.<br/>
               • New bus routes added for Route 5.<br/>
               • Library hours extended for exam week.
            </p>
          </div>

        </div>

      </main>
    </div>
  );
};

export default DashboardPage;