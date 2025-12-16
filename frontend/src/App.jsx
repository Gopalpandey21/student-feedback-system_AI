import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- Student Pages ---
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import DashboardPage from './pages/DashboardPage';
import FeedbackPage from './pages/FeedbackPage';
import PreviousFeedbackPage from './pages/PreviousFeedbackPage';

import { AuthProvider } from './context/AuthContext';
import { AdminAuthProvider } from './context/AdminAuthContext';

// --- Admin Pages ---
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import ManageStudentsPage from './pages/admin/ManageStudentsPage';
import ReviewFeedbackPage from './pages/admin/ReviewFeedbackPage';
import AddFacultyPage from './pages/admin/AddFacultyPage';
import AddCoursePage from './pages/admin/AddCoursePage';
// 1. Make sure you import the new page
// import DesignateFeedbackFacultyPage from './pages/admin/DesignateFeedbackFacultyPage'; 

// --- Gatekeepers ---
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import EnrollStudentPage from './pages/admin/EnrollStudentPage'; // Import the page
import ViewFacultyPage from './pages/admin/ViewFacultyPage';
import UploadQuestionsPage from './pages/admin/UploadQuestionsPage';
// chatbot 
import ChatbotWidget from './components/chatBot/ChatbotWidget';

import TitleManager from './components/TitleManager';
function App() {
  return (
    <BrowserRouter>
    <ChatbotWidget />
    <TitleManager />
      <Routes>
        {/* --- Public Routes --- */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* --- STUDENT PROTECTED ROUTES --- */}
        <Route path="" element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/give-feedback" element={<FeedbackPage />} />
          <Route path="/previous-feedback" element={<PreviousFeedbackPage />} />
          <Route path="/" element={<DashboardPage />} /> 
        </Route>

        {/* --- ADMIN PROTECTED ROUTES --- */}
        <Route path="/admin" element={<AdminProtectedRoute />}>
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="manage-students" element={<ManageStudentsPage />} />
          <Route path="review-feedback" element={<ReviewFeedbackPage />} />
          <Route path="add-faculty" element={<AddFacultyPage />} />
          <Route path="add-course" element={<AddCoursePage />} />
          <Route path="enroll-student" element={<EnrollStudentPage />} />
          {/* 2. Add this line inside the AdminProtectedRoute wrapper */}
          {/* <Route path="designate-feedback" element={<DesignateFeedbackFacultyPage />} /> */}
          <Route path="view-faculty" element={<ViewFacultyPage />} />
          <Route path="upload-questions" element={<UploadQuestionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;