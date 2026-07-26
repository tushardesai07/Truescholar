import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './AchievementsScreen.css';

const AchievementsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
        if (tabId === 'scholarships') window.location.hash = '#scholarships';
        if (tabId === 'certificates') window.location.hash = '#certificates';
        if (tabId === 'achievements') window.location.hash = '#achievements';
    };

    const achievementsData = [
        {
            id: 1,
            title: '12-day streak',
            rarity: 'COMMON · 34%',
            desc: 'Sprint every day for 12 days',
            earned: true,
            iconType: 'flame',
            iconBg: 'orange'
        },
        {
            id: 2,
            title: 'Top 1000',
            rarity: 'RARE · 8%',
            rarityType: 'rare',
            desc: 'Break into national top 1000',
            earned: true,
            iconType: 'trophy',
            iconBg: 'gold'
        },
        {
            id: 3,
            title: 'Sub-4 sprinter',
            rarity: 'UNCOMMON · 12%',
            desc: 'Complete a sprint in under 4 minutes',
            earned: true,
            iconType: 'zap',
            iconBg: 'orange'
        },
        {
            id: 4,
            title: 'Perfect round',
            rarity: 'RARE · 5%',
            rarityType: 'rare',
            desc: 'Score 100% on any round',
            earned: true,
            iconType: 'target',
            iconBg: 'dark'
        },
        {
            id: 5,
            title: 'First certificate',
            rarity: 'COMMON · 62%',
            desc: 'Earn any signed certificate',
            earned: true,
            iconType: 'ribbon',
            iconBg: 'orange'
        },
        {
            id: 6,
            title: 'Sponsor pick',
            rarity: 'EPIC · 2%',
            rarityType: 'epic',
            desc: 'Recognized directly by a sponsor',
            earned: true,
            iconType: 'star',
            iconBg: 'gold'
        },
        {
            id: 7,
            title: 'Rank rocket',
            rarity: 'UNCOMMON · 9%',
            desc: 'Climb 200+ ranks in a week',
            earned: false,
            progressText: '62% there',
            progressPct: 62,
            iconType: 'rocket',
            iconBg: 'dark'
        },
        {
            id: 8,
            title: 'Podium finish',
            rarity: 'LEGENDARY · 0.3%',
            rarityType: 'legendary',
            desc: 'Finish top 3 in a national round',
            earned: false,
            progressText: '0% there',
            progressPct: 0,
            iconType: 'crown',
            iconBg: 'gold'
        },
        {
            id: 9,
            title: 'Squad captain',
            rarity: 'RARE · 4%',
            rarityType: 'rare',
            desc: 'Refer 10 scholars who complete onboarding',
            earned: false,
            progressText: '30% there',
            progressPct: 30,
            iconType: 'users',
            iconBg: 'orange'
        }
    ];

    return (
        <div className="ac-layout">
            <StudentSidebar activeTab="achievements" onSelectTab={handleSelectSidebarTab} />

            <main className="ac-main-content">
                {/* TOPBAR */}
                <header className="ac-topbar">
                    <div className="ac-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="ac-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="ac-search-kbd">⌘K</span>
                    </div>

                    <div className="ac-topbar-right">
                        <div className="ac-live-badge">
                            <span className="ac-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="ac-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="ac-notif-unread-dot"></span>
                        </div>

                        <div className="ac-user-profile-pill">
                            <div className="ac-avatar">A</div>
                            <div className="ac-user-info">
                                <span className="ac-user-name">Aarav Mehta</span>
                                <span className="ac-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER */}
                <div className="ac-header-row">
                    <div>
                        <h1 className="ac-page-title">Achievements</h1>
                        <p className="ac-page-desc">Badges you've earned. Milestones still to chase.</p>
                    </div>
                </div>

                {/* HERO BANNER CARD */}
                <div className="ac-hero-banner">
                    <div className="ac-hero-left">
                        <h2 className="ac-hero-title">
                            You've collected <span className="text-orange">6 of 9 badges.</span>
                        </h2>
                        <p className="ac-hero-desc">
                            Two are one attempt away. One is legendary &mdash; only 41 scholars in the country hold it.
                        </p>
                        
                        {/* XP Progress Bar */}
                        <div className="ac-xp-bar-container">
                            <div className="ac-xp-bar-track">
                                <div className="ac-xp-bar-fill" style={{ width: '70%' }}></div>
                            </div>
                            <span className="ac-xp-subtext">340 XP to Level 13</span>
                        </div>
                    </div>

                    {/* Summary 2x2 Grid Tiles */}
                    <div className="ac-hero-tiles-grid">
                        <div className="ac-hero-tile">
                            <div className="ac-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" />
                                </svg>
                                <span className="ac-tile-num">6</span>
                            </div>
                            <span className="ac-tile-lbl">EARNED</span>
                        </div>

                        <div className="ac-hero-tile">
                            <div className="ac-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                                <span className="ac-tile-num">3</span>
                            </div>
                            <span className="ac-tile-lbl">IN PROGRESS</span>
                        </div>

                        <div className="ac-hero-tile">
                            <div className="ac-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" />
                                </svg>
                                <span className="ac-tile-num">1</span>
                            </div>
                            <span className="ac-tile-lbl">LEGENDARY</span>
                        </div>

                        <div className="ac-hero-tile">
                            <div className="ac-tile-val-row">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                    <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
                                </svg>
                                <span className="ac-tile-num">8,410</span>
                            </div>
                            <span className="ac-tile-lbl">TOTAL XP</span>
                        </div>
                    </div>
                </div>

                {/* CATEGORY SUBHEADER */}
                <div className="ac-section-subheader">
                    <h3 className="ac-section-title">All badges</h3>
                    <span className="ac-section-rarity-info">Hover for rarity odds</span>
                </div>

                {/* BADGES GRID (4 COLUMNS) */}
                <div className="ac-badges-grid">
                    {achievementsData.map((badge) => (
                        <div key={badge.id} className={`ac-badge-card ${!badge.earned ? 'unearned' : ''}`}>
                            
                            {/* Disc Icon Container */}
                            <div className="ac-disc-wrapper">
                                <div className={`ac-disc-icon ${badge.iconBg}`}>
                                    {badge.iconType === 'flame' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3.5z" /></svg>
                                    )}
                                    {badge.iconType === 'trophy' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4" /><path d="M4 22h16" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2z" /></svg>
                                    )}
                                    {badge.iconType === 'zap' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                                    )}
                                    {badge.iconType === 'target' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                                    )}
                                    {badge.iconType === 'ribbon' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" /></svg>
                                    )}
                                    {badge.iconType === 'star' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                    )}
                                    {badge.iconType === 'rocket' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71 1.26-1.5 1.5-2.5L4.5 16.5z" /><path d="M12 15l-3-3 7.5-7.5C18.16 2.84 21.5 2 21.5 2s-.84 3.34-2.5 5L12 15z" /></svg>
                                    )}
                                    {badge.iconType === 'crown' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z" /></svg>
                                    )}
                                    {badge.iconType === 'users' && (
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>
                                    )}
                                </div>

                                {/* Status Badge (Checkmark or Lock) */}
                                {badge.earned ? (
                                    <div className="ac-status-badge check">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                    </div>
                                ) : (
                                    <div className="ac-status-badge lock">
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                    </div>
                                )}
                            </div>

                            {/* Title */}
                            <h4 className="ac-badge-title">{badge.title}</h4>

                            {/* Rarity Tag */}
                            <span className={`ac-rarity-tag ${badge.rarityType || 'common'}`}>
                                {badge.rarity}
                            </span>

                            {/* Description */}
                            <p className="ac-badge-desc">{badge.desc}</p>

                            {/* In-Progress Bar if not earned */}
                            {!badge.earned && (
                                <div className="ac-badge-progress-box">
                                    <div className="ac-badge-progress-track">
                                        <div className="ac-badge-progress-fill" style={{ width: `${badge.progressPct}%` }}></div>
                                    </div>
                                    <span className="ac-badge-progress-txt">{badge.progressText}</span>
                                </div>
                            )}

                        </div>
                    ))}
                </div>

            </main>
        </div>
    );
};

export default AchievementsScreen;
