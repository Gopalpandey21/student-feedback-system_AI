import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import styles from './FeedbackPage.module.css';

const FeedbackPage = () => {
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  // --- States for Logic ---
  const [pendingCourses, setPendingCourses] = useState([]);
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  
  const [manualMode, setManualMode] = useState(false);
  const [facultyList, setFacultyList] = useState([]);
  const [manualFaculty, setManualFaculty] = useState(''); 
  const [manualCourses, setManualCourses] = useState([]); 
  const [manualCourse, setManualCourse] = useState(''); 

  // --- NEW: Dynamic Questions State ---
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState({}); // Stores answers: { keyName: value }

  // --- UI States ---
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // 1. Fetch Questions & Pending Feedback on Load
  useEffect(() => {
    const initializePage = async () => {
      setLoading(true);
      try {
        // A. Fetch the Dynamic Questions from Backend
        const questionsRes = await axios.get('/api/questions');
        setQuestions(questionsRes.data);

        // Initialize default responses
        const initialResponses = {};
        questionsRes.data.forEach(q => {
          // Default rating to 3, text to empty string
          initialResponses[q.keyName] = q.type === 'rating' ? 3 : '';
        });
        setResponses(initialResponses);

        // B. Fetch Pending Feedback (Smart Mode)
        const pendingRes = await axios.get('/api/feedback/pending');
        
        if (pendingRes.data && pendingRes.data.length > 0) {
          setPendingCourses(pendingRes.data);
          setManualMode(false);
        } else {
          setManualMode(true);
          await fetchFacultyForManualMode(); 
        }
      } catch (err) {
        console.error('Initialization Error:', err);
        setError('Failed to load necessary data. Switching to manual mode.');
        setManualMode(true); 
        await fetchFacultyForManualMode();
      }
      setLoading(false);
    };

    initializePage();
  }, []);

  // 2. Function for "Manual Mode" faculty list
  const fetchFacultyForManualMode = async () => {
    try {
      const { data } = await axios.get('/api/faculty'); 
      setFacultyList(data);
    } catch (err) {
      console.error('Error fetching faculty:', err);
    }
  };

  // 3. (Manual Mode) Fetch courses when faculty changes
  useEffect(() => {
    if (manualMode && manualFaculty) {
      const fetchCourses = async () => {
        try {
          const { data } = await axios.get(`/api/courses/by-faculty/${manualFaculty}`);
          setManualCourses(data); 
          if (data.length > 0) setManualCourse(data[0]._id); 
          else setManualCourse(''); 
        } catch (err) {
          console.error('Error fetching courses:', err);
          setManualCourses([]);
          setManualCourse('');
        }
      };
      fetchCourses();
    }
  }, [manualMode, manualFaculty]); 

  // 4. Handle Input Changes (Dynamic)
  const handleInputChange = (keyName, value, type) => {
    setResponses((prev) => ({
      ...prev,
      [keyName]: type === 'rating' ? Number(value) : value
    }));
  };

  // 5. Submit Handler
  const submitHandler = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    let facultyId, courseId, courseTitle;

    // Determine IDs based on Mode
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
      // Separate responses into 'ratings' object and 'comments' string for the backend
      // (This depends on how your backend expects data. Assuming it expects 'ratings' object)
      const ratingsPayload = {};
      let commentsPayload = "";

      questions.forEach(q => {
        if (q.type === 'rating') {
          ratingsPayload[q.keyName] = responses[q.keyName];
        } else {
          // Combine text answers into comments, or handle specific text fields
          commentsPayload += `${q.text}: ${responses[q.keyName]}\n`;
        }
      });

      await axios.post('/api/feedback', { 
        facultyId, 
        courseId, 
        ratings: ratingsPayload, 
        comments: commentsPayload.trim() 
      });

      setSuccess(`Feedback for ${courseTitle} submitted!`);
      
      // Reset Form to defaults
      const resetResponses = {};
      questions.forEach(q => {
        resetResponses[q.keyName] = q.type === 'rating' ? 3 : '';
      });
      setResponses(resetResponses);

      // Logic for moving to next form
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
  
  // --- Render the Dynamic Form ---
  const renderFormContents = (title, subtitle) => (
    <form onSubmit={submitHandler} className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardSubtitle}>{subtitle}</p>
      
      {questions.length === 0 ? (
        <p>No questions configured by Admin.</p>
      ) : (
        questions.map((q) => (
          <div key={q._id} className={styles.formGroup}>
            <label className={styles.label}>{q.text}</label>
            
            {q.type === 'rating' ? (
              // Range Slider for Ratings
              <div className={styles.rangeContainer}>
                <input 
                  type="range" 
                  min="1" 
                  max="5" 
                  value={responses[q.keyName] || 3} 
                  onChange={(e) => handleInputChange(q.keyName, e.target.value, 'rating')}
                  className={styles.rangeInput} 
                />
                <span className={styles.rangeValue}>{responses[q.keyName]}</span>
              </div>
            ) : (
              // Text Area for Comments/Text
              <textarea 
                value={responses[q.keyName] || ''} 
                onChange={(e) => handleInputChange(q.keyName, e.target.value, 'text')}
                rows="3" 
                className={styles.textarea}
              />
            )}
          </div>
        ))
      )}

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

        {loading && <p className={styles.loading}>Loading forms...</p>}
        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        {/* Smart Mode Render */}
        {!loading && !manualMode && currentSmartCourse && (
          renderFormContents(
            `Feedback for: ${currentSmartCourse.faculty.name}`,
            `Course: ${currentSmartCourse.title} (${currentCourseIndex + 1} of ${pendingCourses.length})`
          )
        )}
        
        {/* Empty Smart Mode Render */}
        {!loading && !manualMode && pendingCourses.length === 0 && !success && (
          <div className={styles.emptyState}>
            <p>🎉 You have no pending feedback to submit. Great job!</p>
          </div>
        )}

        {/* Manual Mode Render */}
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