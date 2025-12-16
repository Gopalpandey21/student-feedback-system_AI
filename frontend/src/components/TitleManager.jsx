import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import { useAdminAuth } from '../context/AdminAuthContext'; // Not strictly needed if we just check URL

const TitleManager = () => {
  const { userInfo } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;

    // --- 1. ADMIN ROUTES ---
    if (path.startsWith('/admin')) {
      let pageTitle = "Panel";

      if (path.includes('/dashboard')) pageTitle = "Dashboard";
      else if (path.includes('/review-feedback')) pageTitle = "Review Feedback";
      else if (path.includes('/manage-students')) pageTitle = "Manage Students";
      else if (path.includes('/view-faculty')) pageTitle = "View Faculty";
      else if (path.includes('/add-faculty')) pageTitle = "Add Faculty";
      else if (path.includes('/add-course')) pageTitle = "Add Course";
      else if (path.includes('/enroll-student')) pageTitle = "Enroll Student";
      else if (path.includes('/upload-questions')) pageTitle = "Upload Questions";
      else if (path.includes('/login')) pageTitle = "Login";

      document.title = `Admin | ${pageTitle}`;
    } 
    
    // --- 2. STUDENT ROUTES (Logged In) ---
    else if (userInfo) {
      let pageTitle = "Dashboard";

      if (path === '/dashboard') pageTitle = "Dashboard";
      else if (path === '/give-feedback') pageTitle = "Give Feedback";
      else if (path === '/previous-feedback') pageTitle = "My History";

      // You can also show the student name if you prefer: `Student (${userInfo.name}) | ${pageTitle}`
      document.title = `Student | ${pageTitle}`;
    } 
    
    // --- 3. PUBLIC ROUTES ---
    else {
      if (path === '/login') document.title = "Login | University Feedback";
      else if (path === '/signup') document.title = "Sign Up | University Feedback";
      else document.title = "University Feedback System";
    }

  }, [location, userInfo]); // Re-run whenever URL changes

  return null;
};

export default TitleManager;