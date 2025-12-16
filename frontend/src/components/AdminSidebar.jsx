import React from 'react';
import { Link } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import styles from './AdminSidebar.module.css'; // <-- Import CSS Module

const AdminSidebar = () => {
  const { logoutAdmin } = useAdminAuth();

  return (
    <nav className={styles.sidebar}>

      {/* Header */}
      <div className={styles.header}>
        <h3>Portal</h3>
        <span>ADMINISTRATION</span>
      </div>

      <ul className={styles.navSection}>

        {/* --- OVERVIEW SECTION --- */}
        <li className={styles.sectionLabel}>Overview</li>
        <li>
          <Link to="/admin/dashboard" className={styles.link}>
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/admin/review-feedback" className={styles.link}>
            Review Feedback
          </Link>
        </li>
        <li>
          <Link to="/admin/manage-students" className={styles.link}>
            Manage Students
          </Link>
        </li>
        <li>
          <Link to="/admin/view-faculty" className={styles.link}>
            View Faculty
          </Link>
        </li>



        <div className={styles.divider}></div>

        {/* --- ACTIONS SECTION --- */}
        <li className={styles.sectionLabel}>Quick Actions</li>
        <li>
          <Link to="/admin/add-faculty" className={styles.link}>
            + Add Faculty
          </Link>
        </li>
        <li>
          <Link to="/admin/add-course" className={styles.link}>
            + Add Course
          </Link>
        </li>
        <li>
          <Link to="/admin/enroll-student" className={styles.link}>
            + Enroll Student
          </Link>
        </li>

        <li>
          <Link to="/admin/upload-questions" className={styles.link}>
            + Upload Questions
          </Link>
        </li>
      </ul>

      {/* Logout Button */}
      <button onClick={logoutAdmin} className={styles.logoutBtn}>
        Logout
      </button>

    </nav>
  );
};

export default AdminSidebar;