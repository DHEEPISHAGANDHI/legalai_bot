import React, { useState } from 'react';
import styles from './UserDashboard.module.css';

const UserDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { icon: '📋', label: 'My Queries', value: '5', color: '#EEF2FF', iconColor: '#4F46E5' },
    { icon: '⚖️', label: 'Active Cases', value: '2', color: '#DCFCE7', iconColor: '#059669' },
    { icon: '📅', label: 'Upcoming Meetings', value: '3', color: '#FEF3C7', iconColor: '#D97706' },
    { icon: '📚', label: 'Resources Viewed', value: '12', color: '#FECDD3', iconColor: '#E11D48' }
  ];

  const recentActivities = [
    { id: 1, type: 'query', title: 'Property dispute consultation requested', time: '2 hours ago', status: 'pending' },
    { id: 2, type: 'meeting', title: 'Meeting with Adv. Priya Sharma scheduled', time: '1 day ago', status: 'confirmed' },
    { id: 3, type: 'document', title: 'Rental agreement template downloaded', time: '2 days ago', status: 'completed' },
    { id: 4, type: 'response', title: 'Response received for family law query', time: '3 days ago', status: 'completed' }
  ];

  const renderOverview = () => (
    <div className={styles.overviewSection}>
      {/* Stats Cards */}
      <div className={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} className={styles.statCard}>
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

      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <h3>Quick Actions</h3>
        <div className={styles.actionGrid}>
          <button className={styles.actionBtn}>
            <i className="fas fa-plus"></i>
            <span>Submit New Query</span>
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-history"></i>
            <span>My Query History</span>
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-user-tie"></i>
            <span>Find a Lawyer</span>
          </button>
          <button className={styles.actionBtn}>
            <i className="fas fa-calendar"></i>
            <span>Schedule Consultation</span>
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div className={styles.activitySection}>
        <h3>Recent Activity</h3>
        <div className={styles.activityList}>
          {recentActivities.map((activity) => (
            <div key={activity.id} className={styles.activityItem}>
              <div className={styles.activityIcon}>
                <i className={`fas fa-${
                  activity.type === 'query' ? 'question-circle' :
                  activity.type === 'meeting' ? 'calendar' :
                  activity.type === 'document' ? 'file-download' : 'reply'
                }`}></i>
              </div>
              <div className={styles.activityContent}>
                <h4>{activity.title}</h4>
                <p>{activity.time}</p>
              </div>
              <span className={`${styles.activityStatus} ${styles[activity.status]}`}>
                {activity.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderLegalAssistant = () => (
    <div className={styles.legalAssistant}>
      <div className={styles.assistantHeader}>
        <div className={styles.assistantIcon}>
          <i className="fas fa-robot"></i>
        </div>
        <div>
          <h3>Legal Assistant</h3>
          <p>Get instant help with legal questions</p>
        </div>
      </div>
      
      <div className={styles.chatInterface}>
        <div className={styles.chatMessages}>
          <div className={styles.botMessage}>
            <div className={styles.messageAvatar}>
              <i className="fas fa-robot"></i>
            </div>
            <div className={styles.messageContent}>
              <p>Hello! I'm your Legal Assistant. How can I help you today?</p>
            </div>
          </div>
        </div>
        
        <div className={styles.chatInput}>
          <input 
            type="text" 
            placeholder="Ask me any legal question..."
            className={styles.messageInput}
          />
          <button className={styles.sendButton}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
      
      <div className={styles.quickQuestions}>
        <h4>Common Questions</h4>
        <div className={styles.questionGrid}>
          <button className={styles.questionBtn}>What are my rights as a tenant?</button>
          <button className={styles.questionBtn}>How to file a consumer complaint?</button>
          <button className={styles.questionBtn}>What documents needed for property registration?</button>
          <button className={styles.questionBtn}>How to get legal aid?</button>
        </div>
      </div>
    </div>
  );

  const renderRights = () => (
    <div className={styles.rightsSection}>
      <div className={styles.rightsGrid}>
        <div className={styles.rightCard}>
          <div className={styles.rightIcon}>
            <i className="fas fa-balance-scale"></i>
          </div>
          <h4>Constitutional Rights</h4>
          <p>Learn about your fundamental rights as an Indian citizen</p>
          <button className={styles.learnBtn}>Learn More</button>
        </div>
        
        <div className={styles.rightCard}>
          <div className={styles.rightIcon}>
            <i className="fas fa-shield-alt"></i>
          </div>
          <h4>Consumer Protection</h4>
          <p>Understand your rights as a consumer and how to protect them</p>
          <button className={styles.learnBtn}>Learn More</button>
        </div>
        
        <div className={styles.rightCard}>
          <div className={styles.rightIcon}>
            <i className="fas fa-home"></i>
          </div>
          <h4>Property Rights</h4>
          <p>Know your rights related to property ownership and disputes</p>
          <button className={styles.learnBtn}>Learn More</button>
        </div>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className={styles.documentsSection}>
      <div className={styles.documentsGrid}>
        <div className={styles.docCard}>
          <div className={styles.docIcon}>
            <i className="fas fa-download"></i>
          </div>
          <h4>Download Forms</h4>
          <p>Access legal forms and templates</p>
          <button className={styles.downloadBtn}>Browse Forms</button>
        </div>
        
        <div className={styles.docCard}>
          <div className={styles.docIcon}>
            <i className="fas fa-edit"></i>
          </div>
          <h4>Document Templates</h4>
          <p>Ready-to-use legal document templates</p>
          <button className={styles.downloadBtn}>View Templates</button>
        </div>
        
        <div className={styles.docCard}>
          <div className={styles.docIcon}>
            <i className="fas fa-folder-open"></i>
          </div>
          <h4>My Documents</h4>
          <p>Access your uploaded documents</p>
          <button className={styles.downloadBtn}>Open Folder</button>
        </div>
      </div>
    </div>
  );

  const renderSupport = () => (
    <div className={styles.supportSection}>
      <div className={styles.supportGrid}>
        <div className={styles.supportCard}>
          <div className={styles.supportIcon}>
            <i className="fas fa-question-circle"></i>
          </div>
          <h4>Help Center</h4>
          <p>Find answers to frequently asked questions</p>
          <button className={styles.supportBtn}>Visit Help Center</button>
        </div>
        
        <div className={styles.supportCard}>
          <div className={styles.supportIcon}>
            <i className="fas fa-video"></i>
          </div>
          <h4>Tutorial Videos</h4>
          <p>Watch step-by-step guides</p>
          <button className={styles.supportBtn}>Watch Videos</button>
        </div>
        
        <div className={styles.supportCard}>
          <div className={styles.supportIcon}>
            <i className="fas fa-comments"></i>
          </div>
          <h4>FAQ</h4>
          <p>Common questions and answers</p>
          <button className={styles.supportBtn}>Read FAQ</button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'assistant':
        return renderLegalAssistant();
      case 'rights':
        return renderRights();
      case 'documents':
        return renderDocuments();
      case 'support':
        return renderSupport();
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
            <div className={styles.avatar}>U</div>
            <div className={styles.userInfo}>
              <h1>User Dashboard</h1>
              <p>Citizen Legal Portal</p>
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
            className={`${styles.navItem} ${activeTab === 'assistant' ? styles.active : ''}`}
            onClick={() => setActiveTab('assistant')}
          >
            <i className="fas fa-robot"></i>
            Legal Assistant
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'rights' ? styles.active : ''}`}
            onClick={() => setActiveTab('rights')}
          >
            <i className="fas fa-balance-scale"></i>
            Know Your Rights
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'documents' ? styles.active : ''}`}
            onClick={() => setActiveTab('documents')}
          >
            <i className="fas fa-file-alt"></i>
            Legal Documents
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === 'support' ? styles.active : ''}`}
            onClick={() => setActiveTab('support')}
          >
            <i className="fas fa-headset"></i>
            Support & Guidance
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

export default UserDashboard;
