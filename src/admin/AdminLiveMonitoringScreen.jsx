import React, { useState, useEffect } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminLiveMonitoringScreen.css';

const cameraFeeds = [
    { id: 1, initials: 'AM', avatarBg: '#3b82f6', name: 'Aarav Mehta', status: 'ok', tabs: 0 },
    { id: 2, initials: 'AS', avatarBg: '#0d9488', name: 'Ananya Sharma', status: 'ok', tabs: 0 },
    { id: 3, initials: 'KV', avatarBg: '#64748b', name: 'Kabir Verma', status: 'alert', tabs: 0 },
    { id: 4, initials: 'RI', avatarBg: '#f59e0b', name: 'Rhea Iyer', status: 'ok', tabs: 0 },
    { id: 5, initials: 'VS', avatarBg: '#22c55e', name: 'Vihaan Singh', status: 'warn', tabs: 1 },
    { id: 6, initials: 'DP', avatarBg: '#ef4444', name: 'Diya Patel', status: 'alert', tabs: 2 },
    { id: 7, initials: 'AR', avatarBg: '#06b6d4', name: 'Arjun Reddy', status: 'ok', tabs: 0 },
    { id: 8, initials: 'IK', avatarBg: '#6d28d9', name: 'Isha Kapoor', status: 'warn', tabs: 1 },
    { id: 9, initials: 'ADR', avatarBg: '#dc2626', name: 'Aditya Rao', status: 'ok', tabs: 0 },
    { id: 10, initials: 'MN', avatarBg: '#b45309', name: 'Meera Nair', status: 'ok', tabs: 0 },
    { id: 11, initials: 'RS', avatarBg: '#7c3aed', name: 'Rahul Sen', status: 'warn', tabs: 1 },
    { id: 12, initials: 'PM', avatarBg: '#2563eb', name: 'Priya Menon', status: 'ok', tabs: 0 },
];

const initialAlerts = [
    { id: 1, student: 'Diya Patel', type: 'multiple faces', time: '57s ago', severity: 'alert' },
    { id: 2, student: 'Kabir Verma', type: '3rd tab switch', time: '1m ago', severity: 'warn' },
    { id: 3, student: 'Isha Kapoor', type: 'looked away 4s', time: '2m ago', severity: 'warn' },
    { id: 4, student: 'Rahul Sen', type: 'low bandwidth', time: '3m ago', severity: 'warn' },
    { id: 5, student: 'Rhea Iyer', type: 'finished', time: '5m ago', severity: 'ok' },
];

const AdminLiveMonitoringScreen = () => {
    const [activeTab, setActiveTab] = useState('live-monitoring');
    const [timeLeft, setTimeLeft] = useState(42 * 60 + 18);
    const [completion, setCompletion] = useState(38);
    const [live, setLive] = useState(482);

    // Countdown timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((t) => (t > 0 ? t - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (s) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
    };

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
        if (tabId === 'dashboard') window.location.href = '/admin/dashboard#admin-dashboard';
        if (tabId === 'students') window.location.href = '/admin/students#admin-students';
        if (tabId === 'verifications') window.location.href = '/admin/verifications#admin-verifications';
        if (tabId === 'assessments') window.location.href = '/admin/assessments#admin-assessments';
        if (tabId === 'question-bank') window.location.href = '/admin/question-bank#admin-question-bank';
    };

    const okCount = cameraFeeds.filter((f) => f.status === 'ok').length;
    const warnCount = cameraFeeds.filter((f) => f.status === 'warn').length;
    const alertCount = cameraFeeds.filter((f) => f.status === 'alert').length;

    return (
        <div className="adm-live-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="adm-live-main">

                {/* TOPBAR */}
                <header className="adm-live-topbar">
                    <div className="adm-live-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input className="adm-live-search-input" placeholder="Search students, assessments, sponsors, IDs..." />
                        <span className="adm-live-kbd">⌘K</span>
                    </div>
                    <div className="adm-live-topbar-right">
                        <div className="adm-live-sys-status">
                            <span className="adm-live-green-dot" />All systems operational
                        </div>
                        <button className="adm-live-impersonate-btn">⚡ Impersonate</button>
                        <div className="adm-live-notif-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="adm-live-notif-dot" />
                        </div>
                    </div>
                </header>

                {/* BREADCRUMB */}
                <div className="adm-live-breadcrumb">
                    <span className="adm-live-bc-link" onClick={() => window.location.href = '/admin/dashboard#admin-dashboard'}>Admin</span>
                    <span className="adm-bc-sep">/</span>
                    <span className="adm-live-bc-link" onClick={() => window.location.href = '/admin/assessments#admin-assessments'}>Assessments</span>
                    <span className="adm-bc-sep">/</span>
                    <span className="adm-bc-current">Live</span>
                </div>

                {/* PAGE HEADER */}
                <div className="adm-live-page-header">
                    <div>
                        <h1 className="adm-live-page-title">Live Assessment Monitoring</h1>
                        <p className="adm-live-page-sub">Physics Olympiad · Round 2 · 1,240 live participants</p>
                    </div>
                    <div className="adm-live-header-actions">
                        <div className="adm-live-badge">
                            <span className="adm-live-blink-dot" />
                            LIVE
                        </div>
                        <button className="adm-live-tv-btn">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="15" rx="2" ry="2" />
                                <polyline points="17 2 12 7 7 2" />
                            </svg>
                            TV mode
                        </button>
                        <button className="adm-live-end-btn">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                            </svg>
                            End assessment
                        </button>
                    </div>
                </div>

                {/* STATS ROW */}
                <div className="adm-live-stats-row">
                    {[
                        { label: 'TOTAL', value: '1,240', icon: '👥', accent: '#ef4444' },
                        { label: 'LIVE', value: String(live), icon: '🔴', accent: '#22c55e' },
                        { label: 'COMPLETING', value: '482', icon: '✅', accent: '#3b82f6' },
                        { label: 'TIME LEFT', value: formatTime(timeLeft), icon: '⏱', accent: '#f59e0b' },
                        { label: 'CAMERA OK', value: '98.4%', icon: '📷', accent: '#22c55e' },
                        { label: 'INTERNET OK', value: '99.1%', icon: '🌐', accent: '#22c55e' },
                        { label: 'ALERTS', value: '12', icon: '⚠️', accent: '#ef4444' },
                    ].map((stat, i) => (
                        <div key={i} className="adm-live-stat-card" style={{ '--accent': stat.accent }}>
                            <div className="adm-live-stat-label">{stat.label}</div>
                            <div className="adm-live-stat-value" style={{ color: stat.accent }}>{stat.value}</div>
                        </div>
                    ))}
                </div>

                {/* BODY: CAMERA FEEDS + RIGHT PANEL */}
                <div className="adm-live-body">

                    {/* CAMERA FEEDS */}
                    <div className="adm-live-feeds-section">
                        <div className="adm-live-feeds-header">
                            <span className="adm-live-feeds-title">Live camera feeds</span>
                            <div className="adm-live-feed-counts">
                                <span className="adm-feed-count ok">● OK {okCount}</span>
                                <span className="adm-feed-count warn">● Warn {warnCount}</span>
                                <span className="adm-feed-count alert">● Alert {alertCount}</span>
                            </div>
                        </div>

                        <div className="adm-live-feeds-grid">
                            {cameraFeeds.map((feed) => (
                                <div
                                    key={feed.id}
                                    className={`adm-live-feed-card status-${feed.status}`}
                                >
                                    {/* Camera preview area */}
                                    <div className="adm-feed-preview">
                                        <div className="adm-live-chip">● LIVE</div>
                                        {feed.tabs > 0 && (
                                            <div className="adm-tabs-badge">TABS+{feed.tabs}</div>
                                        )}
                                        <div className="adm-feed-avatar" style={{ background: feed.avatarBg }}>
                                            {feed.initials}
                                        </div>
                                    </div>

                                    {/* Student info row */}
                                    <div className="adm-feed-info">
                                        <span className="adm-feed-name">{feed.name}</span>
                                        <div className="adm-feed-actions">
                                            <button className="adm-feed-icon-btn" title="Camera">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" />
                                                </svg>
                                            </button>
                                            <button className="adm-feed-icon-btn" title="Flag">
                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" /><line x1="4" y1="22" x2="4" y2="15" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT PANEL */}
                    <div className="adm-live-right-panel">

                        {/* COMPLETION DONUT */}
                        <div className="adm-live-completion-card">
                            <div className="adm-live-comp-title">Completion</div>
                            <div className="adm-live-comp-body">
                                <svg viewBox="0 0 92 92" width="110" height="110">
                                    <circle cx="46" cy="46" r="38" fill="none" stroke="#f1f5f9" strokeWidth="9" />
                                    <circle
                                        cx="46" cy="46" r="38" fill="none"
                                        stroke="#ff7b00" strokeWidth="9"
                                        strokeDasharray={`${(completion / 100) * 2 * Math.PI * 38} ${2 * Math.PI * 38}`}
                                        strokeDashoffset={2 * Math.PI * 38 * 0.25}
                                        strokeLinecap="round"
                                    />
                                    <text x="46" y="42" textAnchor="middle" fill="#111827" fontSize="15" fontWeight="700">{completion}%</text>
                                    <text x="46" y="54" textAnchor="middle" fill="#9ca3af" fontSize="7">1,363,193</text>
                                </svg>
                                <div className="adm-live-comp-stats">
                                    <div className="adm-comp-stat">
                                        <span className="adm-comp-dot" style={{ background: '#22c55e' }} />
                                        <span className="adm-comp-label">Submitted</span>
                                        <span className="adm-comp-val">471</span>
                                    </div>
                                    <div className="adm-comp-stat">
                                        <span className="adm-comp-dot" style={{ background: '#f59e0b' }} />
                                        <span className="adm-comp-label">In progress</span>
                                        <span className="adm-comp-val">769</span>
                                    </div>
                                    <div className="adm-comp-stat">
                                        <span className="adm-comp-dot" style={{ background: '#e2e8f0' }} />
                                        <span className="adm-comp-label">Not started</span>
                                        <span className="adm-comp-val">0</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ALERTS FEED */}
                        <div className="adm-live-alerts-card">
                            <div className="adm-live-alerts-header">
                                <span className="adm-live-alerts-title">Alerts feed</span>
                                <span className="adm-live-alerts-count">12</span>
                            </div>
                            <div className="adm-live-alerts-list">
                                {initialAlerts.map((alert) => (
                                    <div key={alert.id} className={`adm-live-alert-row sev-${alert.severity}`}>
                                        <div className={`adm-alert-dot-icon sev-${alert.severity}`} />
                                        <div className="adm-alert-content">
                                            <div className="adm-alert-student">{alert.student}</div>
                                            <div className="adm-alert-type">{alert.type}</div>
                                        </div>
                                        <div className="adm-alert-time">{alert.time}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminLiveMonitoringScreen;
