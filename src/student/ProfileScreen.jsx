import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './ProfileScreen.css';

const ProfileScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
        if (tabId === 'scholarships') window.location.hash = '#scholarships';
        if (tabId === 'certificates') window.location.hash = '#certificates';
        if (tabId === 'achievements') window.location.hash = '#achievements';
        if (tabId === 'notifications') window.location.hash = '#notifications';
        if (tabId === 'profile') window.location.hash = '#profile';
    };

    const handleEditProfile = () => {
        alert("Opening profile edit modal...");
    };

    const handleShareProfile = () => {
        navigator.clipboard.writeText("https://truescholar.ai/aarav");
        alert("Public profile link copied to clipboard: truescholar.ai/aarav");
    };

    return (
        <div className="pr-layout">
            <StudentSidebar activeTab="profile" onSelectTab={handleSelectSidebarTab} />

            <main className="pr-main-content">
                {/* TOPBAR */}
                <header className="pr-topbar">
                    <div className="pr-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="pr-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="pr-search-kbd">⌘K</span>
                    </div>

                    <div className="pr-topbar-right">
                        <div className="pr-live-badge">
                            <span className="pr-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="pr-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="pr-notif-unread-dot"></span>
                        </div>

                        <div className="pr-user-profile-pill">
                            <div className="pr-avatar-small">A</div>
                            <div className="pr-user-info">
                                <span className="pr-user-name">Aarav Mehta</span>
                                <span className="pr-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* COVER BANNER & AVATAR */}
                <div className="pr-cover-card">
                    <div className="pr-cover-actions">
                        <button type="button" className="pr-cover-btn">📷 Cover</button>
                        <button type="button" className="pr-cover-btn" onClick={handleEditProfile}>✏️ Edit profile</button>
                        <button type="button" className="pr-cover-btn" onClick={handleShareProfile}>🔗 Share profile</button>
                    </div>

                    {/* Overlapping Avatar */}
                    <div className="pr-avatar-container">
                        <div className="pr-avatar-large">A</div>
                        <div className="pr-avatar-edit-badge">📷</div>
                    </div>
                </div>

                {/* USER INFO HEADER */}
                <div className="pr-user-header-section">
                    <div className="pr-user-title-row">
                        <h1 className="pr-user-fullname">Aarav Mehta</h1>
                        <span className="pr-verified-badge">VERIFIED</span>
                        <span className="pr-level-badge">LEVEL 12</span>
                    </div>

                    <div className="pr-user-meta-row">
                        <span>🏫 DPS RK Puram &middot; Class 11</span>
                        <span>📍 New Delhi</span>
                        <span>📅 Scholar since Aug 2024</span>
                    </div>

                    <p className="pr-user-bio">
                        Chasing IIT-Delhi CS. Physics for the story, math for the machinery. Weekend robotics at DPS-RKP maker lab. Currently reading Griffiths.
                    </p>

                    <button type="button" className="pr-edit-bio-btn" onClick={handleEditProfile}>
                        ✏️ Edit profile
                    </button>
                </div>

                {/* 4 SUMMARY METRIC BOXES */}
                <div className="pr-metrics-row">
                    <div className="pr-m-box">
                        <div className="pr-m-top">
                            <span className="pr-m-icon">🏆</span>
                            <span className="pr-m-val">#847</span>
                        </div>
                        <span className="pr-m-lbl">NATIONAL RANK</span>
                    </div>

                    <div className="pr-m-box">
                        <div className="pr-m-top">
                            <span className="pr-m-icon">🔥</span>
                            <span className="pr-m-val">12🔥</span>
                        </div>
                        <span className="pr-m-lbl">STREAK</span>
                    </div>

                    <div className="pr-m-box">
                        <div className="pr-m-top">
                            <span className="pr-m-icon">🎯</span>
                            <span className="pr-m-val">91%</span>
                        </div>
                        <span className="pr-m-lbl">ACCURACY</span>
                    </div>

                    <div className="pr-m-box">
                        <div className="pr-m-top">
                            <span className="pr-m-icon">🏅</span>
                            <span className="pr-m-val">8</span>
                        </div>
                        <span className="pr-m-lbl">CERTIFICATES</span>
                    </div>
                </div>

                {/* 2-COLUMN MAIN CONTENT (Subject Strengths + Activity VS Right Sidebar) */}
                <div className="pr-grid-container">
                    
                    {/* LEFT COLUMN */}
                    <div className="pr-left-col">
                        
                        {/* SUBJECT STRENGTHS CARD */}
                        <div className="pr-card">
                            <div className="pr-card-header">
                                <h3 className="pr-card-title">Subject strengths</h3>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2">
                                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                                    <polyline points="17 6 23 6 23 12" />
                                </svg>
                            </div>

                            <div className="pr-bars-list">
                                <div className="pr-bar-item">
                                    <div className="pr-bar-top">
                                        <span className="pr-sub-name">Physics</span>
                                        <span className="pr-sub-meta">#412 nat &middot; 92%</span>
                                    </div>
                                    <div className="pr-bar-track">
                                        <div className="pr-bar-fill" style={{ width: '92%' }}></div>
                                    </div>
                                </div>

                                <div className="pr-bar-item">
                                    <div className="pr-bar-top">
                                        <span className="pr-sub-name">Mathematics</span>
                                        <span className="pr-sub-meta">#921 nat &middot; 88%</span>
                                    </div>
                                    <div className="pr-bar-track">
                                        <div className="pr-bar-fill" style={{ width: '88%' }}></div>
                                    </div>
                                </div>

                                <div className="pr-bar-item">
                                    <div className="pr-bar-top">
                                        <span className="pr-sub-name">Chemistry</span>
                                        <span className="pr-sub-meta">#3.2k nat &middot; 74%</span>
                                    </div>
                                    <div className="pr-bar-track">
                                        <div className="pr-bar-fill" style={{ width: '74%' }}></div>
                                    </div>
                                </div>

                                <div className="pr-bar-item">
                                    <div className="pr-bar-top">
                                        <span className="pr-sub-name">Reasoning</span>
                                        <span className="pr-sub-meta">#1.4k nat &middot; 81%</span>
                                    </div>
                                    <div className="pr-bar-track">
                                        <div className="pr-bar-fill" style={{ width: '81%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RECENT ACTIVITY CARD */}
                        <div className="pr-card">
                            <h3 className="pr-card-title" style={{ marginBottom: 18 }}>Recent activity</h3>

                            <div className="pr-activity-list">
                                <div className="pr-act-item">
                                    <div className="pr-act-icon">🏆</div>
                                    <div className="pr-act-content">
                                        <h4 className="pr-act-title">Rank climbed to #847</h4>
                                        <span className="pr-act-sub">+34 spots &middot; yesterday</span>
                                    </div>
                                </div>

                                <div className="pr-act-item">
                                    <div className="pr-act-icon">🏅</div>
                                    <div className="pr-act-content">
                                        <h4 className="pr-act-title">Physics Olympiad &middot; R1 certificate issued</h4>
                                        <span className="pr-act-sub">Grade AA &middot; 3 days ago</span>
                                    </div>
                                </div>

                                <div className="pr-act-item">
                                    <div className="pr-act-icon">⚡</div>
                                    <div className="pr-act-content">
                                        <h4 className="pr-act-title">Awarded IIT Summer Research Fellowship</h4>
                                        <span className="pr-act-sub">₹45,000 &middot; 5 days ago</span>
                                    </div>
                                </div>

                                <div className="pr-act-item">
                                    <div className="pr-act-icon">🎖️</div>
                                    <div className="pr-act-content">
                                        <h4 className="pr-act-title">Badge unlocked &middot; Sub-4 sprinter</h4>
                                        <span className="pr-act-sub">Top 12% &middot; last week</span>
                                    </div>
                                </div>

                                <div className="pr-act-item">
                                    <div className="pr-act-icon">📖</div>
                                    <div className="pr-act-content">
                                        <h4 className="pr-act-title">Completed Kinematics micro-course</h4>
                                        <span className="pr-act-sub">12/12 &middot; last week</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="pr-right-col">
                        
                        {/* PUBLIC PROFILE CARD */}
                        <div className="pr-card pr-public-card">
                            <span className="pr-public-badge">⚡ Public profile</span>
                            <h4 className="pr-public-url">truescholar.ai/aarav</h4>
                            <p className="pr-public-desc">Colleges and sponsors can view your certificates & rank without login.</p>

                            <div className="pr-public-actions">
                                <button type="button" className="pr-pub-btn" onClick={() => window.location.hash = '#certificates'}>
                                    🎓 Certs
                                </button>
                                <button type="button" className="pr-pub-btn" onClick={() => window.location.hash = '#achievements'}>
                                    🏅 Badges
                                </button>
                                <button type="button" className="pr-pub-btn" onClick={() => window.location.hash = '#scholarships'}>
                                    🏆 Awards
                                </button>
                            </div>
                        </div>

                        {/* INTERESTS CARD */}
                        <div className="pr-card">
                            <h4 className="pr-card-subtitle">INTERESTS</h4>
                            <div className="pr-interests-chips">
                                <span className="pr-chip">Physics</span>
                                <span className="pr-chip">Robotics</span>
                                <span className="pr-chip">IIT-JEE Advanced</span>
                                <span className="pr-chip">Astrophysics</span>
                                <span className="pr-chip">Chess</span>
                                <span className="pr-chip">Debate</span>
                            </div>
                        </div>

                        {/* GOAL CARD */}
                        <div className="pr-card pr-goal-card">
                            <div className="pr-goal-header">
                                <span className="pr-goal-icon">🏆</span>
                                <h4 className="pr-goal-title">Goal &middot; Top 500 by June</h4>
                            </div>
                            <div className="pr-goal-track">
                                <div className="pr-goal-fill" style={{ width: '70%' }}></div>
                            </div>
                            <span className="pr-goal-sub">347 ranks to go &middot; on pace</span>
                        </div>

                    </div>

                </div>

            </main>
        </div>
    );
};

export default ProfileScreen;
