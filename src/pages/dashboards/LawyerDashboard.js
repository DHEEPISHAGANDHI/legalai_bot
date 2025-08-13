import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import TranslatableText from '../../components/TranslatableText';
import styles from './Dashboard.module.css';

const LawyerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.dashboardHeader}>
        <div className={styles.headerContent}>
          <div className={styles.welcomeSection}>
            <h1><TranslatableText text="Lawyer Dashboard" /></h1>
            <p><TranslatableText text="Welcome back," /> {user?.name}</p>
            <span className={styles.specialization}>
              <TranslatableText text="Specialization:" /> {user?.specialization || 'General Law'}
            </span>
          </div>
          <button className={styles.logoutButton} onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            <TranslatableText text="Logout" />
          </button>
        </div>
      </header>

      <main className={styles.dashboardMain}>
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <i className="fas fa-question-circle"></i>
            </div>
            <div className={styles.statContent}>
              <h3>23</h3>
              <p><TranslatableText text="Pending Queries" /></p>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <i className="fas fa-check-circle"></i>
            </div>
            <div className={styles.statContent}>
              <h3>156</h3>
              <p><TranslatableText text="Resolved Cases" /></p>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <i className="fas fa-calendar-alt"></i>
            </div>
            <div className={styles.statContent}>
              <h3>8</h3>
              <p><TranslatableText text="Consultations Today" /></p>
            </div>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <i className="fas fa-star"></i>
            </div>
            <div className={styles.statContent}>
              <h3>4.8</h3>
              <p><TranslatableText text="Rating" /></p>
            </div>
          </div>
        </div>

        <div className={styles.lawyerSections}>
          <div className={styles.section}>
            <h2><TranslatableText text="Legal Queries" /></h2>
            <div className={styles.sectionActions}>
              <button className={styles.actionButton}>
                <i className="fas fa-inbox"></i>
                <TranslatableText text="Review New Queries" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-reply"></i>
                <TranslatableText text="Respond to Cases" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-exclamation-triangle"></i>
                <TranslatableText text="Escalated Cases" />
              </button>
            </div>
          </div>

          <div className={styles.section}>
            <h2><TranslatableText text="Legal Resources" /></h2>
            <div className={styles.sectionActions}>
              <button className={styles.actionButton}>
                <i className="fas fa-book"></i>
                <TranslatableText text="Update Legal Database" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-file-alt"></i>
                <TranslatableText text="Create Templates" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-upload"></i>
                <TranslatableText text="Upload Documents" />
              </button>
            </div>
          </div>

          <div className={styles.section}>
            <h2><TranslatableText text="Client Management" /></h2>
            <div className={styles.sectionActions}>
              <button className={styles.actionButton}>
                <i className="fas fa-users"></i>
                <TranslatableText text="View Clients" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-calendar-check"></i>
                <TranslatableText text="Schedule Consultations" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-comments"></i>
                <TranslatableText text="Client Communications" />
              </button>
            </div>
          </div>

          <div className={styles.section}>
            <h2><TranslatableText text="Professional Development" /></h2>
            <div className={styles.sectionActions}>
              <button className={styles.actionButton}>
                <i className="fas fa-graduation-cap"></i>
                <TranslatableText text="Training Materials" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-certificate"></i>
                <TranslatableText text="Certifications" />
              </button>
              <button className={styles.actionButton}>
                <i className="fas fa-newspaper"></i>
                <TranslatableText text="Legal Updates" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LawyerDashboard;
