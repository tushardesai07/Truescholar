import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './NotificationsScreen.css';

const NotificationsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [notificationsList, setNotificationsList] = useState([
        {
            id: 1,
            title: 'You moved up 42 ranks',
            newTag: 'NEW',
            tagType: 'orange',
            desc: "You're now #805 nationally in Physics. Keep pushing!",
            actionText: 'View leaderboard →',
            actionHash: '#leaderboard',
            time: '2m ago',
            isRead: false,
            iconType: 'trophy'
        },
        {
            id: 2,
            title: 'Tata Girls Scholarship — shortlisted',
            newTag: 'NEW',
            tagType: 'green',
            desc: 'Your application moved to Round 2. Interview slots open Monday.',
            actionText: 'See status →',
            actionHash: '#scholarships',
            time: '1h ago',
            isRead: false,
            iconType: 'schol'
        },
        {
            id: 3,
            title: 'Certificate ready to download',
            newTag: 'NEW',
            tagType: 'gold',
            desc: 'Physics Round 1, 2026 — signed and QR-verified.',
            actionText: 'Download →',
            actionHash: '#certificates',
            time: '3h ago',
            isRead: false,
            iconType: 'cert'
        },
        {
            id: 4,
            title: 'National Olympiad — seat reminder',
            desc: 'Your seat is reserved for Sunday, 10:00 AM IST.',
            actionText: 'Details →',
            actionHash: '#assessments',
            time: 'Yesterday',
            isRead: true,
            iconType: 'calendar'
        },
        {
            id: 5,
            title: 'New sprint: Calculus Lightning',
            desc: '5 questions, 90 seconds. Beat 88% of peers to earn a badge.',
            actionText: 'Start →',
            actionHash: '#assessments',
            time: '2d ago',
            isRead: true,
            iconType: 'zap'
        }
    ]);

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
        if (tabId === 'scholarships') window.location.hash = '#scholarships';
        if (tabId === 'certificates') window.location.hash = '#certificates';
        if (tabId === 'achievements') window.location.hash = '#achievements';
        if (tabId === 'notifications') window.location.hash = '#notifications';
    };

    const handleMarkAllRead = () => {
        setNotificationsList((prev) =>
            prev.map((n) => ({ ...n, isRead: true, newTag: null }))
        );
    };

    return (
        <div className="nt-layout">
            <StudentSidebar activeTab="notifications" onSelectTab={handleSelectSidebarTab} />

            <main className="nt-main-content">
                {/* TOPBAR */}
                <header className="nt-topbar">
                    <div className="nt-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="nt-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="nt-search-kbd">⌘K</span>
                    </div>

                    <div className="nt-topbar-right">
                        <div className="nt-live-badge">
                            <span className="nt-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="nt-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="nt-notif-unread-dot"></span>
                        </div>

                        <div className="nt-user-profile-pill">
                            <div className="nt-avatar">A</div>
                            <div className="nt-user-info">
                                <span className="nt-user-name">Aarav Mehta</span>
                                <span className="nt-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER & ACTIONS */}
                <div className="nt-header-row">
                    <div>
                        <h1 className="nt-page-title">Notifications</h1>
                        <p className="nt-page-desc">Ranks, applications, certificates, and event reminders.</p>
                    </div>
                    <button type="button" className="nt-mark-read-btn" onClick={handleMarkAllRead}>
                        Mark all read
                    </button>
                </div>

                {/* NOTIFICATIONS CONTAINER CARD */}
                <div className="nt-card-container">
                    <div className="nt-list">
                        {notificationsList.map((item) => (
                            <div key={item.id} className={`nt-item ${!item.isRead ? 'unread' : 'read'}`}>
                                
                                {/* Icon Circle Disc */}
                                <div className="nt-icon-disc">
                                    {item.iconType === 'trophy' && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4" /><path d="M4 22h16" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2z" /></svg>
                                    )}
                                    {item.iconType === 'schol' && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                                    )}
                                    {item.iconType === 'cert' && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" /></svg>
                                    )}
                                    {item.iconType === 'calendar' && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                    )}
                                    {item.iconType === 'zap' && (
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                                    )}
                                </div>

                                {/* Content Details */}
                                <div className="nt-content">
                                    <div className="nt-title-row">
                                        <h3 className="nt-item-title">{item.title}</h3>
                                        {item.newTag && (
                                            <span className={`nt-new-pill ${item.tagType}`}>{item.newTag}</span>
                                        )}
                                    </div>

                                    <p className="nt-item-desc">{item.desc}</p>

                                    <div className="nt-action-row">
                                        <a
                                            href={item.actionHash}
                                            className="nt-action-link"
                                            onClick={() => window.location.hash = item.actionHash}
                                        >
                                            {item.actionText}
                                        </a>
                                        <span className="nt-time-text">&middot; {item.time}</span>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>

                {/* BOTTOM FOOTER NOTE */}
                <div className="nt-footer-note">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ marginRight: 6 }}>
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    Manage what you're notified about in <a href="#settings" className="nt-settings-link">Settings</a>.
                </div>

            </main>
        </div>
    );
};

export default NotificationsScreen;
