import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Sidebar.module.css'; // Import the CSS Module

const Sidebar = () => {
  const { logout, userInfo } = useAuth(); // Get userInfo

  // Helper to get initials (e.g., "Pawan Singh" -> "PS")
  const getInitials = (name) => {
    if (!name) return "U";
    const parts = name.split(' ');
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  };

  return (
    <nav className={styles.sidebar}>
      
      {/* --- Profile Section --- */}
      <div className={styles.profileSection}>
        <div className={styles.avatar}>
          {getInitials(userInfo?.name)}
        </div>
        <h3 className={styles.profileName}>
          {userInfo?.name || "Student"}
        </h3>
        <p className={styles.profileId}>
          ID: {userInfo?.studentId || "N/A"}
        </p>
      </div>

      {/* --- Navigation --- */}
      <ul className={styles.navLinks}>
        <li className={styles.navItem}>
          <Link to="/dashboard" className={styles.link}>
            Dashboard
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link to="/give-feedback" className={styles.link}>
            Give Feedback
          </Link>
        </li>
        <li className={styles.navItem}>
          <Link to="/previous-feedback" className={styles.link}>
            Previous Feedback
          </Link>
        </li>
      </ul>

      {/* --- Logout Button --- */}
      <button onClick={logout} className={styles.logoutBtn}>
        Logout
      </button>
    </nav>
  );
};

export default Sidebar;