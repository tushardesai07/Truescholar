import React from 'react';
import './StudentSidebar.css';

const StudentSidebar = ({ activeTab = 'dashboard', onSelectTab }) => {
    const navigationItems = [
        { id: 'dashboard', label: 'Dashboard', activeDot: true },
        { id: 'assessments', label: 'Assessments' },
        { id: 'sprints', label: 'Sprints' },
        { id: 'results', label: 'Results' },
        { id: 'leaderboard', label: 'Leaderboard' },
        { id: 'scholarships', label: 'Scholarships' },
        { id: 'certificates', label: 'Certificates' },
        { id: 'achievements', label: 'Achievements' },
    ];

    const accountItems = [
        { id: 'notifications', label: 'Notifications' },
        { id: 'profile', label: 'Profile' },
        { id: 'settings', label: 'Settings' },
        { id: 'help', label: 'Help & Support' },
    ];

    const handleItemClick = (id) => {
        if (onSelectTab) {
            onSelectTab(id);
        }
        if (id === 'leaderboard') {
            window.location.hash = '#student-leaderboard';
        } else if (id === 'scholarships') {
            window.location.hash = '#student-scholarships';
        } else {
            window.location.hash = `#${id}`;
        }
    };

    return (
        <aside className="sd-sidebar">
            {/* LOGO HEADER */}
            <div className="sd-sidebar-header">
                <a href="#" className="sd-sidebar-logo" style={{ textDecoration: 'none' }}>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#ff7b00" />
                        <path d="M5 13.18V17.18C5 17.18 8 21.18 12 21.18C16 21.18 19 17.18 19 17.18V13.18L12 17L5 13.18Z" fill="#333" />
                        <text x="5" y="28" fill="#ff7b00" fontSize="16" fontWeight="bold">ts</text>
                    </svg>
                    <span className="logo-text-small">truescholar<span className="text-orange">AI</span></span>
                </a>
            </div>

            {/* NAVIGATION MENU */}
            <div className="sd-sidebar-nav">
                <div className="sd-nav-section-title">COMPETE</div>
                {navigationItems.map((item) => (
                    <div
                        key={item.id}
                        className={`sd-nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => handleItemClick(item.id)}
                    >
                        <div className="sd-nav-item-left">
                            <span className="sd-nav-icon">
                                {item.id === 'dashboard' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
                                )}
                                {item.id === 'assessments' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /></svg>
                                )}
                                {item.id === 'sprints' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                                )}
                                {item.id === 'results' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                                )}
                                {item.id === 'leaderboard' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>
                                )}
                                {item.id === 'scholarships' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                                )}
                                {item.id === 'certificates' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" /></svg>
                                )}
                                {item.id === 'achievements' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                )}
                            </span>
                            <span className="sd-nav-label">{item.label}</span>
                        </div>
                        {item.activeDot && activeTab === item.id && <span className="sd-active-dot"></span>}
                        {item.tag && <span className="sd-soon-tag">{item.tag}</span>}
                    </div>
                ))}

                <div className="sd-nav-section-title" style={{ marginTop: '20px' }}>ACCOUNT</div>
                {accountItems.map((item) => (
                    <div
                        key={item.id}
                        className={`sd-nav-item ${activeTab === item.id ? 'active' : ''}`}
                        onClick={() => handleItemClick(item.id)}
                    >
                        <div className="sd-nav-item-left">
                            <span className="sd-nav-icon">
                                {item.id === 'notifications' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                                )}
                                {item.id === 'profile' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                                )}
                                {item.id === 'settings' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
                                )}
                                {item.id === 'help' && (
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                                )}
                            </span>
                            <span className="sd-nav-label">{item.label}</span>
                        </div>
                        {item.tag && <span className="sd-soon-tag">{item.tag}</span>}
                    </div>
                ))}
            </div>

            {/* BOTTOM PROMO CARD */}
            <div className="sd-sidebar-promo-card">
                <div className="sd-promo-tag">NATIONAL OLYMPIAD</div>
                <div className="sd-promo-title">Live in 3 days</div>
                <div className="sd-promo-sub">₹50,000 grand prize</div>
                <a href="#olympic-metric" className="sd-promo-link">Reserve seat &rarr;</a>
            </div>
        </aside>
    );
};

export default StudentSidebar;
