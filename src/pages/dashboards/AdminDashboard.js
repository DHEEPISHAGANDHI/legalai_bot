import React, { useState } from 'react';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const lawyers = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      specialization: 'Criminal Law, Family Law',
      experience: '12 years',
      location: 'Mumbai, Maharashtra',
      phone: '+91 98765 43210',
      email: 'priya.sharma@law.com',
      rating: 4.8,
      cases: 145,
      verified: true,
      languages: ['Hindi', 'English', 'Marathi'],
      barNumber: 'MH/2024/12345'
    },
    {
      id: 2,
      name: 'Adv. Rajesh Kumar',
      specialization: 'Corporate Law, Property Law',
      experience: '8 years',
      location: 'Delhi, Delhi',
      phone: '+91 98765 43211',
      email: 'rajesh.kumar@law.com',
      rating: 4.6,
      cases: 89,
      verified: true,
      languages: ['Hindi', 'English', 'Punjabi'],
      barNumber: 'DL/2024/67890'
    },
    {
      id: 3,
      name: 'Ms. Anjali Patel',
      specialization: 'Immigration Law, Labor Law',
      experience: '6 years',
      location: 'Ahmedabad, Gujarat',
      phone: '+91 98765 43212',
      email: 'anjali.patel@law.com',
      rating: 4.7,
      cases: 67,
      verified: false,
      languages: ['Gujarati', 'Hindi', 'English'],
      barNumber: 'GJ/2024/11111'
    },
    {
      id: 4,
      name: 'Adv. Suresh Reddy',
      specialization: 'Civil Law, Consumer Protection',
      experience: '15 years',
      location: 'Hyderabad, Telangana',
      phone: '+91 98765 43213',
      email: 'suresh.reddy@law.com',
      rating: 4.9,
      cases: 203,
      verified: true,
      languages: ['Telugu', 'Hindi', 'English'],
      barNumber: 'TS/2024/22222'
    }
  ];

  const stats = [
    { icon: '👨‍⚖️', label: 'Total Lawyers', value: '156', color: '#EEF2FF', iconColor: '#4F46E5' },
    { icon: '✅', label: 'Verified Lawyers', value: '142', color: '#DCFCE7', iconColor: '#059669' },
    { icon: '📋', label: 'Active Cases', value: '1,247', color: '#FEF3C7', iconColor: '#D97706' },
    { icon: '⭐', label: 'Avg Rating', value: '4.7', color: '#FECDD3', iconColor: '#E11D48' }
  ];

  const renderOverview = () => (
    <div className={styles.overviewGrid}>
      <div className={styles.statsCard}>
        {stats.map((stat, index) => (
          <div key={index} className={styles.statItem}>
            <div 
              className={styles.statIcon} 
              style={{ background: stat.color, color: stat.iconColor }}
            >
              {stat.icon}
            </div>
            <div className={styles.statContent}>
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className={styles.quickActions}>
        <h3>Quick Actions</h3>
        <div className={styles.actionGrid}>
          <button className={styles.actionBtn}>
            <i className="fas fa-database"></i>
            Update Legal Database
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-file-alt"></i>
            Create Templates
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-upload"></i>
            Upload Documents
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-newspaper"></i>
            Legal Updates
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-users"></i>
            Manage Users
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-chart-bar"></i>
            View Reports
          </button>
        </div>
      </div>
    </div>
  );

  const renderLawyerManagement = () => (
    <div className={styles.lawyerManagement}>
      <div className={styles.sectionHeader}>
        <h3>Lawyer Management</h3>
        <button className={styles.addBtn}>
          <i className="fas fa-plus"></i>
          Add New Lawyer
        </button>
      </div>
      
      <div className={styles.lawyerGrid}>
        {lawyers.map((lawyer) => (
          <div key={lawyer.id} className={styles.lawyerCard}>
            <div className={styles.lawyerHeader}>
              <div className={styles.lawyerAvatar}>
                {lawyer.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div className={styles.lawyerBasic}>
                <h4>{lawyer.name}</h4>
                <p>{lawyer.specialization}</p>
                <div className={styles.verificationStatus}>
                  <span className={lawyer.verified ? styles.verified : styles.pending}>
                    <i className={`fas fa-${lawyer.verified ? 'check-circle' : 'clock'}`}></i>
                    {lawyer.verified ? 'Verified' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className={styles.lawyerDetails}>
              <div className={styles.detailRow}>
                <span><i className="fas fa-map-marker-alt"></i> Location:</span>
                <span>{lawyer.location}</span>
              </div>
              <div className={styles.detailRow}>
                <span><i className="fas fa-clock"></i> Experience:</span>
                <span>{lawyer.experience}</span>
              </div>
              <div className={styles.detailRow}>
                <span><i className="fas fa-star"></i> Rating:</span>
                <span>{lawyer.rating}/5 ({lawyer.cases} cases)</span>
              </div>
              <div className={styles.detailRow}>
                <span><i className="fas fa-phone"></i> Phone:</span>
                <span>{lawyer.phone}</span>
              </div>
              <div className={styles.detailRow}>
                <span><i className="fas fa-envelope"></i> Email:</span>
                <span>{lawyer.email}</span>
              </div>
              <div className={styles.detailRow}>
                <span><i className="fas fa-id-card"></i> Bar Number:</span>
                <span>{lawyer.barNumber}</span>
              </div>
              
              <div className={styles.languages}>
                <strong>Languages:</strong>
                {lawyer.languages.map((lang, index) => (
                  <span key={index} className={styles.languageTag}>{lang}</span>
                ))}
              </div>
            </div>
            
            <div className={styles.lawyerActions}>
              <button className={styles.editBtn}>
                <i className="fas fa-edit"></i>
                Edit
              </button>
              <button className={styles.viewBtn}>
                <i className="fas fa-eye"></i>
                View Profile
              </button>
              {!lawyer.verified && (
                <button className={styles.verifyBtn}>
                  <i className="fas fa-check"></i>
                  Verify
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContentManagement = () => (
    <div className={styles.contentManagement}>
      <div className={styles.sectionHeader}>
        <h3>Content Management</h3>
      </div>
      
      <div className={styles.contentGrid}>
        <div className={styles.contentCard}>
          <div className={styles.contentIcon}>
            <i className="fas fa-database"></i>
          </div>
          <h4>Legal Database</h4>
          <p>Manage legal documents, precedents, and case studies</p>
          <button className={styles.manageBtn}>Manage Database</button>
        </div>
        
        <div className={styles.contentCard}>
          <div className={styles.contentIcon}>
            <i className="fas fa-file-alt"></i>
          </div>
          <h4>Document Templates</h4>
          <p>Create and manage legal document templates</p>
          <button className={styles.manageBtn}>Manage Templates</button>
        </div>
        
        <div className={styles.contentCard}>
          <div className={styles.contentIcon}>
            <i className="fas fa-newspaper"></i>
          </div>
          <h4>Legal Updates</h4>
          <p>Publish and manage legal news and updates</p>
          <button className={styles.manageBtn}>Manage Updates</button>
        </div>
        
        <div className={styles.contentCard}>
          <div className={styles.contentIcon}>
            <i className="fas fa-question-circle"></i>
          </div>
          <h4>FAQ Management</h4>
          <p>Manage frequently asked questions</p>
          <button className={styles.manageBtn}>Manage FAQs</button>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className={styles.analytics}>
      <div className={styles.analyticsCard}>
        <h4>Platform Analytics</h4>
        <div className={styles.analyticsGrid}>
          <div className={styles.metricCard}>
            <h5>Total Users</h5>
            <div className={styles.metric}>12,456</div>
            <p>+12% from last month</p>
          </div>
          <div className={styles.metricCard}>
            <h5>Active Cases</h5>
            <div className={styles.metric}>1,247</div>
            <p>+8% from last month</p>
          </div>
          <div className={styles.metricCard}>
            <h5>Completed Cases</h5>
            <div className={styles.metric}>3,892</div>
            <p>+15% from last month</p>
          </div>
          <div className={styles.metricCard}>
            <h5>User Satisfaction</h5>
            <div className={styles.metric}>96%</div>
            <p>+2% from last month</p>
          </div>
          <div className={styles.metricCard}>
            <h5>Response Time</h5>
            <div className={styles.metric}>2.4h</div>
            <p>-15min from last month</p>
          </div>
          <div className={styles.metricCard}>
            <h5>Revenue</h5>
            <div className={styles.metric}>₹2.4L</div>
            <p>+18% from last month</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'lawyers':
        return renderLawyerManagement();
      case 'content':
        return renderContentManagement();
      case 'analytics':
        return renderAnalytics();
      default:
        return renderOverview();
    }
  };

  return (
    <div className={styles.dashboardContainer}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.userProfile}>
            <div className={styles.avatar}>A</div>
            <div className={styles.userInfo}>
              <h1>Admin Dashboard</h1>
              <p>Legal Aid Platform Administrator</p>
            </div>
          </div>
        </div>
        <div className={styles.headerRight}>
          <div className={styles.notifications}>
            <i className="fas fa-bell"></i>
            <span className={styles.badge}>3</span>
          </div>
          <button className={styles.logoutBtn}>
            <i className="fas fa-sign-out-alt"></i>
            Logout
          </button>
        </div>
      </header>

      <div className={styles.dashboardLayout}>
        {/* Sidebar */}
        <nav className={styles.sidebar}>
          <button 
            className={`${styles.navItem} ${activeTab === 'overview' ? styles.active : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-home"></i>
            Overview
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'lawyers' ? styles.active : ''}`}
            onClick={() => setActiveTab('lawyers')}
          >
            <i className="fas fa-user-tie"></i>
            Lawyer Management
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'content' ? styles.active : ''}`}
            onClick={() => setActiveTab('content')}
          >
            <i className="fas fa-file-alt"></i>
            Content Management
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'analytics' ? styles.active : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <i className="fas fa-chart-line"></i>
            Analytics
          </button>
        </nav>

        {/* Main Content */}
        <main className={styles.mainContent}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
