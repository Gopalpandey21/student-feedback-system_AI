import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import styles from './PreviousFeedbackPage.module.css'; // <-- Import CSS Module

const PreviousFeedbackPage = () => {
  const [myFeedback, setMyFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMyFeedback = async () => {
      try {
        const { data } = await axios.get('/api/feedback/previous');
        setMyFeedback(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching previous feedback:', err);
        setError('Failed to load your feedback. Please log in again.');
        setLoading(false);
      }
    };
    fetchMyFeedback();
  }, []);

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
      <Sidebar />
      
      <main className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>My Previous Feedback</h2>
        </div>

        {loading && <p className={styles.loading}>Loading your feedback...</p>}
        
        {error && <div className={styles.error}>{error}</div>}
        
        {!loading && !error && myFeedback.length === 0 && (
          <div className={styles.emptyState}>
            <p>You haven't submitted any feedback yet.</p>
          </div>
        )}

        {!loading && !error && myFeedback.length > 0 && (
          <div className={styles.feedbackGrid}>
            {myFeedback.map((feedback) => (
              <div key={feedback._id} className={styles.card}>
                
                {/* Header Info */}
                <h3 className={styles.facultyName}>
                  {feedback.faculty ? feedback.faculty.name : 'Unknown Faculty'}
                </h3>
                <div className={styles.courseName}>
                  {feedback.course ? `${feedback.course.title} (${feedback.course.courseCode})` : 'Unknown Course'}
                </div>
                
                {/* Overall Score */}
                <div className={styles.overallRating}>
                  Overall: {calculateOverallRating(feedback.ratings)} / 5 ★
                </div>
                
                {/* Detailed Ratings */}
                <div className={styles.ratingsList}>
                  {feedback.ratings && Object.entries(feedback.ratings).map(([key, value]) => (
                    <div key={key} className={styles.ratingItem}>
                      <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                      <span className={styles.stars}>{getRatingStars(value)}</span>
                    </div>
                  ))}
                </div>

                {/* Comment */}
                {feedback.comment && (
                  <div className={styles.commentBox}>
                    "{feedback.comment}"
                  </div>
                )}

                {/* Footer (Date & Anon Status) */}
                <div className={styles.footer}>
                  <span>
                    {new Date(feedback.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                  </span>
                  {feedback.isAnonymous && (
                    <span className={styles.anonymousBadge}>Anonymous</span>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default PreviousFeedbackPage;