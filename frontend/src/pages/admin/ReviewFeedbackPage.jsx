import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AdminSidebar from '../../components/AdminSidebar';
import styles from './ReviewFeedbackPage.module.css'; // <-- Import CSS Module

const ReviewFeedbackPage = () => {
  const [allFeedback, setAllFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [filterFacultyId, setFilterFacultyId] = useState('');
  const [facultyList, setFacultyList] = useState([]); 

  useEffect(() => {
    const fetchFacultyForFilter = async () => {
      try {
        const { data } = await axios.get('/api/faculty');
        setFacultyList(data);
      } catch (err) {
        console.error('Error fetching faculty for filter:', err);
      }
    };
    fetchFacultyForFilter();
  }, []);

  const fetchAllFeedback = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = filterFacultyId 
        ? `/api/admin/feedback?facultyId=${filterFacultyId}` 
        : '/api/admin/feedback';
      
      const { data } = await axios.get(url);
      setAllFeedback(data);
    } catch (err) {
      console.error('Error fetching all feedback:', err);
      setError('Failed to load feedback. Are you logged in as Admin?');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAllFeedback(); 
  }, [filterFacultyId]); 

  const getRatingStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const calculateOverallRating = (ratings) => {
    if (!ratings) return 'N/A';
    const values = Object.values(ratings);
    if (values.length === 0) return 'N/A';
    const sum = values.reduce((acc, val) => acc + val, 0);
    return (sum / values.length).toFixed(1);
  };

  return (
    <div>
      <AdminSidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Review Feedback</h2>
        </div>

        {/* Filter Section */}
        <div className={styles.filterSection}>
          <label htmlFor="facultyFilter" className={styles.filterLabel}>Filter by Faculty:</label>
          <select
            id="facultyFilter"
            value={filterFacultyId}
            onChange={(e) => setFilterFacultyId(e.target.value)}
            className={styles.select}
          >
            <option value="">-- All Faculty --</option>
            {facultyList.map((faculty) => (
              <option key={faculty._id} value={faculty._id}>
                {faculty.name}
              </option>
            ))}
          </select>
        </div>

        {/* Feedback Grid */}
        {loading && <p className={styles.loading}>Loading feedback...</p>}
        
        {error && <div className={styles.error}>{error}</div>}
        
        {!loading && !error && allFeedback.length === 0 && (
          <div className={styles.empty}>
            <p>No feedback found matching your criteria.</p>
          </div>
        )}

        {!loading && !error && allFeedback.length > 0 && (
          <div className={styles.grid}>
            {allFeedback.map((feedback) => (
              <div key={feedback._id} className={styles.card}>
                
                {/* Header: Faculty & Date */}
                <div className={styles.cardHeader}>
                  <h3 className={styles.facultyName}>
                    {feedback.faculty ? feedback.faculty.name : 'Unknown'}
                  </h3>
                  <span className={styles.date}>
                    {new Date(feedback.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* Course Info */}
                <div className={styles.courseInfo}>
                  {feedback.course ? `${feedback.course.title} (${feedback.course.courseCode})` : 'Unknown Course'}
                </div>

                {/* Student Identity */}
                <div className={styles.studentInfo}>
                  By: {feedback.isAnonymous ? (
                    <span className={styles.anonymousBadge}>Anonymous</span>
                  ) : (
                    <span className={styles.studentName}>
                      {feedback.student ? feedback.student.name : 'Unknown Student'}
                    </span>
                  )}
                </div>

                {/* Rating Summary */}
                <div className={styles.ratingOverview}>
                  <span>Overall Rating:</span>
                  <span className={styles.ratingScore}>
                    {calculateOverallRating(feedback.ratings)} / 5 ★
                  </span>
                </div>

                {/* Detailed Ratings */}
                <div className={styles.detailsList}>
                  {feedback.ratings && Object.entries(feedback.ratings).slice(0, 3).map(([key, value]) => (
                    <div key={key} className={styles.detailItem}>
                      <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                      <span>{getRatingStars(value)}</span>
                    </div>
                  ))}
                  {/* You can add a 'Show More' button here if the list is too long */}
                </div>

                {/* Comment */}
                {feedback.comment ? (
                  <div className={styles.comment}>
                    "{feedback.comment}"
                  </div>
                ) : (
                   <div style={{ marginTop: 'auto', color: '#ccc', fontStyle: 'italic', fontSize: '0.9rem' }}>No comment provided</div>
                )}

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ReviewFeedbackPage;