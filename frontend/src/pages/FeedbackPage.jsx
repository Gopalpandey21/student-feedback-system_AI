import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import styles from './FeedbackPage.module.css'; // <-- Import CSS Module

const FeedbackPage = () => {
  const { userInfo } = useAuth();
  
  const [pendingCourses, setPendingCourses] = useState([]);
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);

  const [manualMode, setManualMode] = useState(false);
  const [facultyList, setFacultyList] = useState([]);
  const [manualFaculty, setManualFaculty] = useState(''); 
  const [manualCourses, setManualCourses] = useState([]); 
  const [manualCourse, setManualCourse] = useState(''); 

  const [ratings, setRatings] = useState({
    lectureClarity: 3,
    subjectKnowledge: 3,
    fairnessOfGrading: 3,
    helpfulness: 3,
    engagement: 3,
    punctuality: 3,
  });
  const [comments, setComments] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const navigate = useNavigate();

  // 1. Try "Smart Mode" first
  useEffect(() => {
    const fetchPendingFeedback = async () => {
      try {
        const { data } = await axios.get('/api/feedback/pending');
        
        if (data && data.length > 0) {
          setPendingCourses(data);
          setManualMode(false);
          setLoading(false);
        } else {
          setManualMode(true);
          fetchFacultyForManualMode(); 
        }
      } catch (err) {
        console.error('Error fetching pending feedback:', err);
        setError('Failed to load feedback status. Trying manual mode.');
        setManualMode(true); 
        fetchFacultyForManualMode();
      }
    };

    fetchPendingFeedback();
  }, []); 

  // 2. Function for "Manual Mode" data
  const fetchFacultyForManualMode = async () => {
    try {
      const { data } = await axios.get('/api/faculty'); 
      setFacultyList(data);
    } catch (err) {
      console.error('Error fetching faculty:', err);
      setError('Failed to load faculty list for manual mode.');
    }
    setLoading(false);
  };

  // 3. (Manual Mode) Fetch courses when manual faculty changes
  useEffect(() => {
    if (manualMode && manualFaculty) {
      const fetchCourses = async () => {
        try {
          const { data } = await axios.get(`/api/courses/by-faculty/${manualFaculty}`);
          setManualCourses(data); 
          if (data.length > 0) {
            setManualCourse(data[0]._id); 
          } else {
            setManualCourse(''); 
          }
        } catch (err) {
          console.error('Error fetching courses:', err);
          setManualCourses([]);
          setManualCourse('');
        }
      };
      fetchCourses();
    }
  }, [manualMode, manualFaculty]); 

  const handleRatingChange = (e) => {
    const { name, value } = e.target;
    setRatings((prev) => ({ ...prev, [name]: Number(value) }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    let facultyId, courseId, courseTitle;

    if (manualMode) {
      if (!manualFaculty || !manualCourse) {
        setError('Please select both faculty and course.');
        return;
      }
      facultyId = manualFaculty; 
      courseId = manualCourse;   
      courseTitle = manualCourses.find(c => c._id === courseId)?.title || "Selected Course";
    
    } else {
      const currentCourse = pendingCourses[currentCourseIndex];
      if (!currentCourse) {
        setError('No course selected.');
        return;
      }
      facultyId = currentCourse.faculty._id; 
      courseId = currentCourse._id;      
      courseTitle = currentCourse.title;
    }

    try {
      await axios.post('/api/feedback', { facultyId, courseId, ratings, comments });
      setSuccess(`Feedback for ${courseTitle} submitted!`);
      
      setComments('');
      setRatings({
        lectureClarity: 3,
        subjectKnowledge: 3,
        fairnessOfGrading: 3,
        helpfulness: 3,
        engagement: 3,
        punctuality: 3,
      });

      if (manualMode) {
        setManualFaculty('');
        setManualCourse('');
        setManualCourses([]);
      } else {
        if (currentCourseIndex < pendingCourses.length - 1) {
          setCurrentCourseIndex(prev => prev + 1);
        } else {
          setPendingCourses([]); 
          setSuccess("All pending feedback submitted. Thank you!");
        }
      }

    } catch (err) {
      setError(err.response?.data?.message || 'Error submitting feedback.');
    }
  };

  const currentSmartCourse = pendingCourses[currentCourseIndex];
  
  // Reusable form component
  const renderFormContents = (title, subtitle) => (
    <form onSubmit={submitHandler} className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardSubtitle}>{subtitle}</p>
      
      {/* Ratings */}
      {Object.keys(ratings).map((key) => (
        <div key={key} className={styles.formGroup}>
          <label className={styles.label}>
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}:
          </label>
          <div className={styles.rangeContainer}>
            <input 
              type="range" 
              min="1" 
              max="5" 
              name={key} 
              value={ratings[key]} 
              onChange={handleRatingChange} 
              className={styles.rangeInput} 
            />
            <span className={styles.rangeValue}>{ratings[key]}</span>
          </div>
        </div>
      ))}
      
      {/* Comments */}
      <div className={styles.formGroup}>
        <label className={styles.label}>Comments (Optional):</label>
        <textarea 
          value={comments} 
          onChange={(e) => setComments(e.target.value)} 
          rows="4" 
          className={styles.textarea}
          placeholder="Share your experience..."
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        Submit Feedback
      </button>
    </form>
  );

  return (
    <div>
      <Sidebar />
      <main className={styles.container}>
        <h2 className={styles.header}>Give Feedback</h2>

        {loading && <p className={styles.loading}>Loading your feedback forms...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        {/* --- SMART MODE (PLAN A) --- */}
        {!loading && !manualMode && currentSmartCourse && (
          renderFormContents(
            `Feedback for: ${currentSmartCourse.faculty.name}`,
            `Course: ${currentSmartCourse.title} (${currentCourseIndex + 1} of ${pendingCourses.length})`
          )
        )}
        
        {/* --- All done in Smart Mode --- */}
        {!loading && !manualMode && pendingCourses.length === 0 && !success && (
          <div className={styles.emptyState}>
            <p>🎉 You have no pending feedback to submit. Great job!</p>
          </div>
        )}


        {/* --- MANUAL MODE (PLAN B) --- */}
        {!loading && manualMode && (
          <div className={styles.card}>
            <h3 className={styles.cardTitle}>Manual Selection</h3>
            <p className={styles.cardSubtitle}>Select a faculty and course to give feedback.</p>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Faculty:</label>
              <select 
                value={manualFaculty} 
                onChange={(e) => setManualFaculty(e.target.value)} 
                className={styles.select}
              >
                <option value="">-- Select Faculty --</option>
                {facultyList.map(f => <option key={f._id} value={f._id}>{f.name}</option>)}
              </select>
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Course:</label>
              <select 
                value={manualCourse} 
                onChange={(e) => setManualCourse(e.target.value)} 
                className={styles.select}
                disabled={!manualFaculty || manualCourses.length === 0}
              >
                <option value="">-- Select Course --</option>
                {manualCourses.map(c => (
                  <option key={c._id} value={c._id}>{c.title}</option>
                ))}
              </select>
            </div>

            {manualFaculty && manualCourse && (
              <>
                <div style={{ borderTop: '1px solid #eee', margin: '20px 0' }}></div>
                {renderFormContents("Feedback Form", "Please fill out the ratings below.")}
              </>
            )}
          </div>
        )}

      </main>
    </div>
  );
};

export default FeedbackPage;