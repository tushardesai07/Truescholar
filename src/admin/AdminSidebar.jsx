import React from 'react';
import { clearTokens } from '../lib/auth';
import './AdminSidebar.css';

const AdminSidebar = ({ activeTab = 'dashboard', onSelectTab }) => {
    // Read the logged-in admin email from localStorage (set on login)
    const adminEmail = localStorage.getItem('ts_admin_email') || '';
    // Derive initials from the email prefix (e.g. "admin" → "AD")
    const emailPrefix = adminEmail.split('@')[0];
    const initials = emailPrefix.slice(0, 2).toUpperCase();
    const handleNavClick = (tabId) => {
        if (onSelectTab) {
            onSelectTab(tabId);
        }
        // Navigate to the appropriate admin sub-page
        if (tabId === 'students') {
            window.location.href = '/admin/students#admin-students';
        } else if (tabId === 'dashboard') {
            window.location.href = '/admin/dashboard#admin-dashboard';
        } else if (tabId === 'verifications') {
            window.location.href = '/admin/verifications#admin-verifications';
        } else if (tabId === 'assessments') {
            window.location.href = '/admin/assessments#admin-assessments';
        } else if (tabId === 'question-bank') {
            window.location.href = '/admin/question-bank#admin-question-bank';
        } else if (tabId === 'live-monitoring') {
            window.location.href = '/admin/live-monitoring#admin-live-monitoring';
        } else if (tabId === 'leaderboards') {
            window.location.href = '/admin/leaderboards#admin-leaderboards';
        } else if (tabId === 'scholarships') {
            window.location.href = '/admin/scholarships#admin-scholarships';
        } else if (tabId === 'certificates') {
            window.location.href = '/admin/certificates#admin-certificates';
        } else if (tabId === 'sponsors') {
            window.location.href = '/admin/sponsors#admin-sponsors';
        } else if (tabId === 'reports') {
            window.location.href = '/admin/reports#admin-reports';
        } else if (tabId === 'analytics') {
            window.location.href = '/admin/analytics#admin-analytics';
        } else if (tabId === 'ai-monitoring') {
            window.location.href = '/admin/ai-monitoring#admin-ai-monitoring';
        } else if (tabId === 'fraud-detection') {
            window.location.href = '/admin/fraud-detection#admin-fraud-detection';
        } else if (tabId === 'settings') {
            window.location.href = '/admin/settings#admin-settings';
        }
    };

    const handleSignOut = () => {
        clearTokens();
        window.location.hash = '#admin-login';
    };

    return (
        <aside className="adm-sidebar">
            {/* BRAND HEADER */}
            <div className="adm-sidebar-brand">
                <div className="adm-logo-wrapper">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#ff7b00" />
                        <path d="M5 13.18V17.18C5 17.18 8 21.18 12 21.18C16 21.18 19 17.18 19 17.18V13.18L12 17L5 13.18Z" fill="#fff" />
                        <text x="5" y="27" fill="#ff7b00" fontSize="14" fontWeight="bold">ts</text>
                    </svg>
                </div>
                <span className="adm-brand-name">truescholar<span className="adm-brand-ai">AI</span></span>
                <span className="adm-version-tag">v2.4.1</span>
            </div>

            {/* NAVIGATION MENU SECTIONS */}
            <div className="adm-sidebar-nav">
                {/* OVERVIEW */}
                <div className="adm-nav-section-title">OVERVIEW</div>
                <div
                    className={`adm-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                    onClick={() => handleNavClick('dashboard')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
                    </span>
                    <span className="adm-nav-label">Dashboard</span>
                </div>

                {/* PEOPLE */}
                <div className="adm-nav-section-title">PEOPLE</div>
                <div
                    className={`adm-nav-item ${activeTab === 'students' ? 'active' : ''}`}
                    onClick={() => handleNavClick('students')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                    </span>
                    <span className="adm-nav-label">Students</span>
                    <span className="adm-nav-badge count-grey">128k</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'verifications' ? 'active' : ''}`}
                    onClick={() => handleNavClick('verifications')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinejoin="round" /></svg>
                    </span>
                    <span className="adm-nav-label">Verifications</span>
                    <span className="adm-nav-badge count-orange">84</span>
                </div>

                {/* ASSESSMENTS */}
                <div className="adm-nav-section-title">ASSESSMENTS</div>
                <div
                    className={`adm-nav-item ${activeTab === 'assessments' ? 'active' : ''}`}
                    onClick={() => handleNavClick('assessments')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
                    </span>
                    <span className="adm-nav-label">Assessments</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'question-bank' ? 'active' : ''}`}
                    onClick={() => handleNavClick('question-bank')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                    </span>
                    <span className="adm-nav-label">Question Bank</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'live-monitoring' ? 'active' : ''}`}
                    onClick={() => handleNavClick('live-monitoring')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>
                    </span>
                    <span className="adm-nav-label">Live Monitoring</span>
                    <span className="adm-live-red-dot">●</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'leaderboards' ? 'active' : ''}`}
                    onClick={() => handleNavClick('leaderboards')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>
                    </span>
                    <span className="adm-nav-label">Leaderboards</span>
                </div>

                {/* REWARDS */}
                <div className="adm-nav-section-title">REWARDS</div>
                <div
                    className={`adm-nav-item ${activeTab === 'scholarships' ? 'active' : ''}`}
                    onClick={() => handleNavClick('scholarships')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                    </span>
                    <span className="adm-nav-label">Scholarships</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'certificates' ? 'active' : ''}`}
                    onClick={() => handleNavClick('certificates')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" /></svg>
                    </span>
                    <span className="adm-nav-label">Certificates</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'sponsors' ? 'active' : ''}`}
                    onClick={() => handleNavClick('sponsors')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                    </span>
                    <span className="adm-nav-label">Sponsors</span>
                </div>

                {/* INTELLIGENCE */}
                <div className="adm-nav-section-title">INTELLIGENCE</div>
                <div
                    className={`adm-nav-item ${activeTab === 'reports' ? 'active' : ''}`}
                    onClick={() => handleNavClick('reports')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                    </span>
                    <span className="adm-nav-label">Reports</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
                    onClick={() => handleNavClick('analytics')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                    </span>
                    <span className="adm-nav-label">Analytics</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'ai-monitoring' ? 'active' : ''}`}
                    onClick={() => handleNavClick('ai-monitoring')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
                    </span>
                    <span className="adm-nav-label">AI Monitoring</span>
                </div>

                <div
                    className={`adm-nav-item ${activeTab === 'fraud-detection' ? 'active' : ''}`}
                    onClick={() => handleNavClick('fraud-detection')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                    </span>
                    <span className="adm-nav-label">Fraud Detection</span>
                    <span className="adm-nav-badge count-orange">12</span>
                </div>

                {/* SYSTEM */}
                <div className="adm-nav-section-title">SYSTEM</div>
                <div
                    className={`adm-nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                    onClick={() => handleNavClick('settings')}
                >
                    <span className="adm-nav-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                    </span>
                    <span className="adm-nav-label">Settings</span>
                </div>
            </div>

            {/* BOTTOM PROFILE USER */}
            <div className="adm-sidebar-profile">
                <div className="adm-profile-avatar">{initials}</div>
                <div className="adm-profile-info" style={{ overflow: 'hidden' }}>
                    <span className="adm-profile-name" title={adminEmail} style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', display: 'block' }}>{adminEmail}</span>
                    <span className="adm-profile-role">Admin</span>
                </div>
                <button 
                    onClick={handleSignOut}
                    title="Sign Out"
                    style={{ 
                        marginLeft: 'auto', 
                        background: 'none', 
                        border: 'none', 
                        cursor: 'pointer',
                        padding: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#ef4444' 
                    }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                        <polyline points="16 17 21 12 16 7"></polyline>
                        <line x1="21" y1="12" x2="9" y2="12"></line>
                    </svg>
                </button>
            </div>
        </aside>
    );
};

export default AdminSidebar;
