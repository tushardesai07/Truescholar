import React, { useState, useEffect } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import { getUserProfile } from '../lib/auth';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [searchQuery, setSearchQuery] = useState('');

    const [userProfile, setUserProfile] = useState({ firstName: 'Student', email: '', initial: 'S' });

    useEffect(() => {
        const profile = getUserProfile();
        if (profile) {
            setUserProfile({
                firstName: profile.firstName || 'Student',
                email:     profile.email || '',
                initial:   profile.firstName ? profile.firstName.charAt(0).toUpperCase() : 'S',
            });
        }
    }, []);

    const upcomingAssessments = [
        {
            id: 1,
            title: 'Physics Olympiad — Round 2',
            sub: 'Sat · 14 Mar · 10:00 AM · 90 min · Prize ₹50,000',
            badges: [
                { label: 'NATIONAL', type: 'national' },
                { label: '🔥 HOT', type: 'hot' }
            ],
            icon: 'calendar'
        },
        {
            id: 2,
            title: 'Calculus Lightning Round',
            sub: 'Tomorrow · self-paced · 12 min · Prize Badge',
            badges: [
                { label: 'SPRINT', type: 'sprint' }
            ],
            icon: 'zap'
        },
        {
            id: 3,
            title: 'Organic Chemistry - Reactions',
            sub: 'Anytime · 20 min · Prize Streak',
            badges: [
                { label: 'PRACTICE', type: 'practice' }
            ],
            icon: 'flask'
        }
    ];

    const notifications = [
        {
            id: 1,
            title: 'Rank climbed 213 places',
            desc: 'You broke into the top 0.3% national pool.',
            time: '1h'
        },
        {
            id: 2,
            title: 'Scholarship eligible',
            desc: 'Gold Scholar tier — 2 olympiads remaining.',
            time: '5h'
        },
        {
            id: 3,
            title: 'Olympiad reminder',
            desc: 'Physics R2 starts Sat at 10:00 AM.',
            time: '1d'
        },
        {
            id: 4,
            title: 'Certificate ready',
            desc: 'Maths Sprint - download or share.',
            time: '2d'
        }
    ];

    const streakDays = [
        { day: 'M', active: true },
        { day: 'T', active: true },
        { day: 'W', active: true },
        { day: 'T', active: true },
        { day: 'F', active: true },
        { day: 'S', active: true },
        { day: 'S', active: true },
    ];

    const badges = [
        { name: 'Gold', type: 'gold', icon: '🏆' },
        { name: 'Silver', type: 'silver', icon: '🛡️' },
        { name: 'Speed', type: 'speed', icon: '⚡' },
        { name: 'Flawless', type: 'flawless', icon: '🎯' },
        { name: 'Streak', type: 'streak', icon: '🔥' },
        { name: '+7', type: 'more', count: '+7' }
    ];

    return (
        <div className="sd-dashboard-layout">

            {/* SEPARATE REUSABLE SIDEBAR COMPONENT */}
            <StudentSidebar activeTab={activeTab} onSelectTab={setActiveTab} />

            {/* MAIN CONTENT AREA */}
            <main className="sd-main-content">

                {/* TOP BAR */}
                <header className="sd-topbar">
                    <div className="sd-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="sd-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="sd-search-kbd">⌘K</span>
                    </div>

                    <div className="sd-topbar-right">
                        <div className="sd-live-badge">
                            <span className="sd-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="sd-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="sd-notif-unread-dot"></span>
                        </div>

                        {/* Profile Pill */}
                        <div className="sd-user-profile-pill">
                            <div className="sd-avatar">{userProfile.initial}</div>
                            <div className="sd-user-info">
                                <span className="sd-user-name">{userProfile.email}</span>
                                <span className="sd-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* GREETING BAR */}
                <div className="sd-greeting-row">
                    <div className="sd-greeting-left">
                        <h1 className="sd-greeting-title">
                            Good evening, <span className="text-orange">{userProfile.firstName}</span>.
                        </h1>
                        <p className="sd-greeting-desc">
                            You're 213 ranks higher this week. Keep the streak alive.
                        </p>
                    </div>
                    <div className="sd-greeting-actions">
                        <button type="button" className="sd-outline-btn">
                            View assessments
                        </button>
                        <button type="button" className="sd-sprint-btn">
                            ⚡ Start a sprint
                        </button>
                    </div>
                </div>

                {/* TOP STAT CARDS ROW */}
                <div className="sd-top-cards-grid">

                    {/* CARD 1: LIVE RANK */}
                    <div className="sd-card sd-rank-card">
                        <div className="sd-rank-card-header">
                            <div className="sd-rank-tag">
                                <span className="sd-dot green"></span> Live rank &middot; National
                            </div>
                            <div className="sd-top-percent-tag">TOP 0.3%</div>
                        </div>

                        <div className="sd-rank-main-val-row">
                            <div className="sd-big-rank-num">847</div>
                            <div className="sd-rank-gain-box">
                                <span className="sd-gain-badge">↗ +213 this week</span>
                                <span className="sd-gain-sub">of 284,392 nationally</span>
                            </div>
                        </div>

                        {/* 3 Metric Breakdown Tiles */}
                        <div className="sd-rank-tiles-row">
                            <div className="sd-rank-tile">
                                <div className="sd-tile-head">
                                    <span>STATE (DL)</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2"><path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" /><path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" /></svg>
                                </div>
                                <div className="sd-tile-val">#42</div>
                            </div>
                            <div className="sd-rank-tile">
                                <div className="sd-tile-head">
                                    <span>DISTRICT</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2"><path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" /><path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" /></svg>
                                </div>
                                <div className="sd-tile-val">#7</div>
                            </div>
                            <div className="sd-rank-tile">
                                <div className="sd-tile-head">
                                    <span>SCHOOL</span>
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2"><path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" /><path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" /></svg>
                                </div>
                                <div className="sd-tile-val">#1</div>
                            </div>
                        </div>

                        <div className="sd-percentile-climb-row">
                            <span className="sd-climb-lbl">Percentile climb</span>
                            <span className="sd-climb-val">99.70 &rarr; 99.72</span>
                        </div>
                    </div>

                    {/* CARD 2: SCHOLARSHIP STATUS */}
                    <div className="sd-card sd-scholarship-card">
                        <div className="sd-schol-card-header">
                            <span className="sd-schol-title">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                                Scholarship status
                            </span>
                            <span className="sd-eligible-tag">ELIGIBLE</span>
                        </div>

                        <div className="sd-schol-val-group">
                            <div className="sd-schol-amount">₹50,000 <span className="sd-schol-sub">qualifying for</span></div>
                            <div className="sd-schol-name">Gold Scholar - National Merit 2026</div>
                        </div>

                        <div className="sd-schol-checklist">
                            <div className="sd-check-item">
                                <span className="sd-check-icon green">✓</span>
                                <span>Top 5% national rank</span>
                            </div>
                            <div className="sd-check-item">
                                <span className="sd-check-icon green">✓</span>
                                <span>Identity verified</span>
                            </div>
                            <div className="sd-check-item">
                                <span className="sd-check-icon grey">+</span>
                                <span className="sd-grey-text">Take 2 more olympiads to qualify</span>
                            </div>
                        </div>

                        <button type="button" className="sd-view-schol-btn">
                            View scholarship details &rarr;
                        </button>
                    </div>

                </div>

                {/* MIDDLE COMPACT METRICS ROW */}
                <div className="sd-mid-metrics-grid">

                    {/* ACCURACY */}
                    <div className="sd-card sd-metric-card">
                        <div className="sd-metric-head">
                            <span className="sd-metric-title">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="3" /></svg>
                                ACCURACY
                            </span>
                            <span className="sd-metric-delta green">+2.4%</span>
                        </div>
                        <div className="sd-metric-val">94.2<span className="sd-unit">%</span></div>
                        <div className="sd-metric-bar"><div className="sd-metric-fill green" style={{ width: '94%' }}></div></div>
                        <div className="sd-metric-sub">Above 96% of your cohort</div>
                    </div>

                    {/* SPEED */}
                    <div className="sd-card sd-metric-card">
                        <div className="sd-metric-head">
                            <span className="sd-metric-title">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                                SPEED
                            </span>
                            <span className="sd-metric-delta orange">-3.1s</span>
                        </div>
                        <div className="sd-metric-val">42.6<span className="sd-unit">sec/q</span></div>
                        <div className="sd-metric-bar"><div className="sd-metric-fill orange" style={{ width: '70%' }}></div></div>
                        <div className="sd-metric-sub">Top quantile reaction time</div>
                    </div>

                    {/* ACTIVE STREAK */}
                    <div className="sd-card sd-metric-card">
                        <div className="sd-metric-head">
                            <span className="sd-metric-title">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3.5z" /></svg>
                                ACTIVE STREAK
                            </span>
                            <span className="sd-metric-delta bold">17 days</span>
                        </div>
                        <div className="sd-streak-pills-row">
                            {streakDays.map((d, idx) => (
                                <div key={idx} className="sd-streak-pill">
                                    <div className="sd-streak-capsule active"></div>
                                    <span className="sd-streak-day">{d.day}</span>
                                </div>
                            ))}
                        </div>
                        <div className="sd-metric-sub">Don't break it &mdash; 2-min sprint resets the clock.</div>
                    </div>

                </div>

                {/* BOTTOM SPLIT COLUMNS ROW */}
                <div className="sd-bottom-split-grid">

                    {/* LEFT COLUMN: UPCOMING & PERFORMANCE CHART */}
                    <div className="sd-left-column">

                        {/* Upcoming Assessments */}
                        <div className="sd-card sd-upcoming-card">
                            <div className="sd-section-head-row">
                                <div>
                                    <h3 className="sd-section-title">Upcoming assessments</h3>
                                    <span className="sd-section-desc">National olympiads and recommended sprints.</span>
                                </div>
                                <a href="#" className="sd-view-all-link">View all &rarr;</a>
                            </div>

                            <div className="sd-assessments-list">
                                {upcomingAssessments.map((ass) => (
                                    <div key={ass.id} className="sd-assessment-item">
                                        <div className="sd-ass-icon-box">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2">
                                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                                <line x1="16" y1="2" x2="16" y2="6" />
                                                <line x1="8" y1="2" x2="8" y2="6" />
                                                <line x1="3" y1="10" x2="21" y2="10" />
                                            </svg>
                                        </div>
                                        <div className="sd-ass-info">
                                            <div className="sd-ass-badges">
                                                {ass.badges.map((b, idx) => (
                                                    <span key={idx} className={`sd-ass-badge ${b.type}`}>{b.label}</span>
                                                ))}
                                            </div>
                                            <div className="sd-ass-title">{ass.title}</div>
                                            <div className="sd-ass-sub">{ass.sub}</div>
                                        </div>
                                        <span className="sd-ass-arrow">&rarr;</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Recent Performance Area Chart */}
                        <div className="sd-card sd-performance-card">
                            <div className="sd-section-head-row">
                                <div>
                                    <h3 className="sd-section-title">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2" style={{ marginRight: 6 }}>
                                            <line x1="18" y1="20" x2="18" y2="10" />
                                            <line x1="12" y1="20" x2="12" y2="4" />
                                            <line x1="6" y1="20" x2="6" y2="14" />
                                        </svg>
                                        Recent performance
                                    </h3>
                                    <span className="sd-section-desc">Last 14 days - accuracy vs. speed</span>
                                </div>
                                <a href="#" className="sd-view-all-link">Detailed analytics &rarr;</a>
                            </div>

                            {/* Chart Graphic Area */}
                            <div className="sd-chart-wrapper">
                                <svg width="100%" height="160" viewBox="0 0 500 160" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#ff7b00" stopOpacity="0.25" />
                                            <stop offset="100%" stopColor="#ff7b00" stopOpacity="0.0" />
                                        </linearGradient>
                                    </defs>
                                    {/* Filled Area */}
                                    <path
                                        d="M 0,140 Q 80,120 160,105 T 320,80 T 500,60 L 500,160 L 0,160 Z"
                                        fill="url(#chartGradient)"
                                    />
                                    {/* Line 1 (Accuracy) */}
                                    <path
                                        d="M 0,140 Q 80,120 160,105 T 320,80 T 500,60"
                                        fill="none"
                                        stroke="#ff5e00"
                                        strokeWidth="3"
                                    />
                                    {/* Line 2 (Speed inverted dotted) */}
                                    <path
                                        d="M 0,150 Q 100,135 200,120 T 400,95 T 500,80"
                                        fill="none"
                                        stroke="#ffaa55"
                                        strokeWidth="1.5"
                                        strokeDasharray="4 4"
                                    />
                                    {/* Data Points */}
                                    <circle cx="160" cy="105" r="4" fill="#ffffff" stroke="#ff5e00" strokeWidth="2" />
                                    <circle cx="320" cy="80" r="4" fill="#ffffff" stroke="#ff5e00" strokeWidth="2" />
                                    <circle cx="500" cy="60" r="4" fill="#ffffff" stroke="#ff5e00" strokeWidth="2" />
                                </svg>
                            </div>

                            <div className="sd-chart-legend-row">
                                <div className="sd-legend-item">
                                    <span className="sd-legend-line solid"></span>
                                    <span>Accuracy</span>
                                </div>
                                <div className="sd-legend-item">
                                    <span className="sd-legend-line dotted"></span>
                                    <span>Speed (inverted)</span>
                                </div>
                                <div className="sd-chart-delta green">
                                    ↗ 14-day delta +6.2%
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT COLUMN: NOTIFICATIONS & BADGES */}
                    <div className="sd-right-column">

                        {/* Notifications */}
                        <div className="sd-card sd-notif-card">
                            <div className="sd-section-head-row">
                                <h3 className="sd-section-title">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2" style={{ marginRight: 6 }}>
                                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                    </svg>
                                    Notifications
                                </h3>
                                <span className="sd-notif-count-tag">2 new</span>
                            </div>

                            <div className="sd-notif-list">
                                {notifications.map((n) => (
                                    <div key={n.id} className="sd-notif-item">
                                        <span className="sd-notif-dot green"></span>
                                        <div className="sd-notif-content">
                                            <div className="sd-notif-head">
                                                <span className="sd-notif-title">{n.title}</span>
                                                <span className="sd-notif-time">{n.time}</span>
                                            </div>
                                            <div className="sd-notif-desc">{n.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Badges & Certificates */}
                        <div className="sd-card sd-badges-card">
                            <div className="sd-section-head-row">
                                <h3 className="sd-section-title">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2" style={{ marginRight: 6 }}>
                                        <circle cx="12" cy="8" r="7" />
                                        <polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" />
                                    </svg>
                                    Badges &amp; Certificates
                                </h3>
                                <span className="sd-badges-count">12 earned</span>
                            </div>

                            {/* Badge Icons Grid */}
                            <div className="sd-badges-grid">
                                {badges.map((b, idx) => (
                                    <div key={idx} className="sd-badge-item">
                                        <div className={`sd-badge-circle ${b.type}`}>
                                            {b.count ? b.count : b.icon}
                                        </div>
                                        <span className="sd-badge-name">{b.name}</span>
                                    </div>
                                ))}
                            </div>

                            <button type="button" className="sd-view-certs-btn">
                                View all certificates
                            </button>
                        </div>

                    </div>

                </div>

            </main>
        </div>
    );
};

export default StudentDashboard;
