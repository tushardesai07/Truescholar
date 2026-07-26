import React, { useState } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './AssessmentsScreen.css';

const AssessmentsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterTab, setFilterTab] = useState('all');

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
    };

    const assessmentsData = [
        {
            id: 1,
            type: 'national',
            typeLabel: 'NATIONAL',
            isHot: true,
            subject: 'PHYSICS',
            bannerColor: 'orange',
            title: 'Physics Olympiad — Round 2',
            sub: 'Sat 14 Mar · 10:00 AM IST',
            duration: '90 min',
            questions: '30',
            prize: '₹50,000',
            enrolled: '12,847'
        },
        {
            id: 2,
            type: 'sprints',
            typeLabel: 'SPRINT',
            isHot: false,
            subject: 'MATHEMATICS',
            bannerColor: 'dark',
            title: 'Calculus Lightning Round',
            sub: 'Tomorrow · self-paced',
            duration: '12 min',
            questions: '15',
            prize: 'Speed badge',
            enrolled: '4,231'
        },
        {
            id: 3,
            type: 'practice',
            typeLabel: 'PRACTICE',
            isHot: false,
            subject: 'CHEMISTRY',
            bannerColor: 'gold',
            title: 'Organic Chemistry · Reaction Mechanisms',
            sub: 'Anytime',
            duration: '20 min',
            questions: '20',
            prize: 'Streak',
            enrolled: '2,891'
        },
        {
            id: 4,
            type: 'practice',
            typeLabel: 'PRACTICE',
            isHot: false,
            subject: 'BIOLOGY',
            bannerColor: 'dark',
            title: 'Cell Biology · Membrane Transport',
            sub: 'Anytime',
            duration: '15 min',
            questions: '18',
            prize: 'Streak',
            enrolled: '1,873'
        },
        {
            id: 5,
            type: 'national',
            typeLabel: 'NATIONAL',
            isHot: false,
            subject: 'REASONING',
            bannerColor: 'amber',
            title: 'Logic & Reasoning National',
            sub: 'Sun 22 Mar · 4:00 PM IST',
            duration: '60 min',
            questions: '25',
            prize: '₹25,000',
            enrolled: '8,744'
        }
    ];

    const filteredAssessments = assessmentsData.filter((item) => {
        const matchesFilter = filterTab === 'all' || item.type === filterTab;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.subject.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="as-layout">

            {/* SIDEBAR */}
            <StudentSidebar activeTab="assessments" onSelectTab={handleSelectSidebarTab} />

            {/* MAIN CONTENT AREA */}
            <main className="as-main-content">

                {/* TOPBAR */}
                <header className="as-topbar">
                    <div className="as-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="as-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="as-search-kbd">⌘K</span>
                    </div>

                    <div className="as-topbar-right">
                        <div className="as-live-badge">
                            <span className="as-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="as-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="as-notif-unread-dot"></span>
                        </div>

                        {/* Profile Pill */}
                        <div className="as-user-profile-pill">
                            <div className="as-avatar">A</div>
                            <div className="as-user-info">
                                <span className="as-user-name">Aarav Mehta</span>
                                <span className="as-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER & ACTIONS */}
                <div className="as-header-row">
                    <div>
                        <h1 className="as-page-title">Assessments</h1>
                        <p className="as-page-desc">National olympiads, timed sprints, and self-paced practice.</p>
                    </div>
                    <div className="as-header-actions">
                        <button type="button" className="as-filter-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                            </svg>
                            Filter
                        </button>
                        <button type="button" className="as-calendar-btn">
                            My calendar
                        </button>
                    </div>
                </div>

                {/* FEATURED HERO HERO OLYMPIAD BANNER */}
                <div className="as-featured-banner">
                    <div className="as-featured-top-tag">
                        <span className="as-green-dot"></span>
                        Featured &middot; 3 days left
                    </div>

                    <div className="as-featured-body">
                        <div className="as-featured-left-info">
                            <h2 className="as-featured-title">
                                National Physics Olympiad <span className="text-orange">Round 2</span>
                            </h2>
                            <p className="as-featured-desc">
                                90 minutes. 30 questions. ₹50,000 grand prize plus IIT Bombay summer fellowship.
                            </p>

                            <div className="as-featured-meta-row">
                                <div className="as-meta-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                    Sat 14 Mar &middot; 10 AM IST
                                </div>
                                <div className="as-meta-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                    </svg>
                                    12,847 scholars enrolled
                                </div>
                                <div className="as-meta-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                        <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" />
                                    </svg>
                                    Sponsored by ISRO
                                </div>
                            </div>

                            <div className="as-featured-actions">
                                <button type="button" className="as-reserve-btn">
                                    Reserve my seat <span className="arrow">&rarr;</span>
                                </button>
                                <button type="button" className="as-details-btn">
                                    View details
                                </button>
                            </div>
                        </div>

                        {/* COUNTDOWN TIMER BOX */}
                        <div className="as-countdown-box">
                            <div className="as-timer-block">
                                <span className="as-timer-num">02</span>
                                <span className="as-timer-label">DAYS</span>
                            </div>
                            <div className="as-timer-block">
                                <span className="as-timer-num">14</span>
                                <span className="as-timer-label">HOURS</span>
                            </div>
                            <div className="as-timer-block">
                                <span className="as-timer-num">08</span>
                                <span className="as-timer-label">MIN</span>
                            </div>
                            <div className="as-timer-block">
                                <span className="as-timer-num">31</span>
                                <span className="as-timer-label">SEC</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* SEARCH & FILTER BAR */}
                <div className="as-search-filter-row">
                    <div className="as-inner-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="as-inner-search-input"
                            placeholder="Search by subject, sponsor, or olympiad name..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Filter Category Tabs */}
                    <div className="as-category-tabs">
                        <button
                            type="button"
                            className={`as-cat-tab ${filterTab === 'all' ? 'active' : ''}`}
                            onClick={() => setFilterTab('all')}
                        >
                            All
                        </button>
                        <button
                            type="button"
                            className={`as-cat-tab ${filterTab === 'national' ? 'active' : ''}`}
                            onClick={() => setFilterTab('national')}
                        >
                            National
                        </button>
                        <button
                            type="button"
                            className={`as-cat-tab ${filterTab === 'sprints' ? 'active' : ''}`}
                            onClick={() => setFilterTab('sprints')}
                        >
                            Sprints
                        </button>
                        <button
                            type="button"
                            className={`as-cat-tab ${filterTab === 'practice' ? 'active' : ''}`}
                            onClick={() => setFilterTab('practice')}
                        >
                            Practice
                        </button>
                    </div>
                </div>

                {/* ASSESSMENTS GRID (3 COLUMNS) */}
                <div className="as-cards-grid">
                    {filteredAssessments.map((card) => (
                        <div key={card.id} className="as-card">
                            
                            {/* Card Top Pill Row */}
                            <div className="as-card-top-row">
                                <span className={`as-type-tag ${card.type}`}>{card.typeLabel}</span>
                                {card.isHot && <span className="as-hot-tag">🔥 HOT</span>}
                            </div>

                            {/* Header Banner Graphic */}
                            <div className={`as-card-banner ${card.bannerColor}`}>
                                <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8">
                                    <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4" />
                                    <path d="M4 22h16" />
                                    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                                    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                                    <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
                                </svg>
                                <span className="as-subject-tag">{card.subject}</span>
                            </div>

                            {/* Card Body Info */}
                            <div className="as-card-body">
                                <h3 className="as-card-title">{card.title}</h3>
                                <div className="as-card-sub">{card.sub}</div>

                                {/* 2 Metrics Row */}
                                <div className="as-card-metrics">
                                    <div className="as-metric-box">
                                        <span className="as-m-lbl">Duration</span>
                                        <span className="as-m-val">{card.duration}</span>
                                    </div>
                                    <div className="as-metric-box">
                                        <span className="as-m-lbl">Questions</span>
                                        <span className="as-m-val">{card.questions}</span>
                                    </div>
                                </div>

                                {/* Footer Row */}
                                <div className="as-card-footer">
                                    <div className="as-prize-info">
                                        <span className="as-prize-lbl">PRIZE</span>
                                        <span className="as-prize-val">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2" style={{ marginRight: 4 }}>
                                                <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" />
                                                <path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" />
                                            </svg>
                                            {card.prize}
                                        </span>
                                    </div>
                                    <div className="as-enrolled-count">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ marginRight: 4 }}>
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                        </svg>
                                        {card.enrolled}
                                    </div>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

                {/* LOAD MORE BUTTON */}
                <div className="as-load-more-container">
                    <button type="button" className="as-load-more-btn">
                        Load more <span className="arrow">&or;</span>
                    </button>
                </div>

            </main>
        </div>
    );
};

export default AssessmentsScreen;
