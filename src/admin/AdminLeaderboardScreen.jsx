import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminLeaderboardScreen.css';

const rankingData = [
    { rank: 1, initials: 'RI', avatarBg: '#f59e0b', name: 'Rhea Iyer', school: 'PSBB Chennai', score: 98, total: 100, time: '62:14', tieBreak: 'A+', medal: 'gold' },
    { rank: 2, initials: 'AR', avatarBg: '#dc2626', name: 'Aditya Rao', school: 'NPS Bengaluru', score: 96, total: 100, time: '68:22', tieBreak: 'A', medal: 'silver' },
    { rank: 3, initials: 'AM', avatarBg: '#3b82f6', name: 'Aarav Mehta', school: 'DPS RK Puram', score: 94, total: 100, time: '71:04', tieBreak: 'A', medal: 'bronze' },
    { rank: 4, initials: 'AS', avatarBg: '#8b5cf6', name: 'Ananya Sharma', school: 'La Martiniere', score: 92, total: 100, time: '74:18', tieBreak: 'B+', medal: null },
    { rank: 5, initials: 'DP', avatarBg: '#ef4444', name: 'Diya Patel', school: 'DPS Ahmedabad', score: 90, total: 100, time: '76:42', tieBreak: 'B+', medal: null },
    { rank: 6, initials: 'MN', avatarBg: '#b45309', name: 'Meera Nair', school: 'KV Trivandrum', score: 88, total: 100, time: '78:12', tieBreak: 'B', medal: null },
    { rank: 7, initials: 'ARD', avatarBg: '#06b6d4', name: 'Arjun Reddy', school: 'Chirec International', score: 86, total: 100, time: '80:04', tieBreak: 'B', medal: null },
];

const approvalSteps = [
    { key: 'integrity', label: 'Data integrity checked', done: true },
    { key: 'fraud', label: 'Fraud sweep completed', done: true },
    { key: 'ties', label: 'Ties resolved', done: true },
    { key: 'certs', label: 'Certificates generated', done: false },
    { key: 'notifs', label: 'Notifications queued', done: false },
];

const AdminLeaderboardScreen = () => {
    const [activeTab, setActiveTab] = useState('leaderboards');
    const [published, setPublished] = useState(false);
    const [approvalStatus, setApprovalStatus] = useState(approvalSteps);

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
        if (tabId === 'dashboard') window.location.href = '/admin/dashboard#admin-dashboard';
        if (tabId === 'students') window.location.href = '/admin/students#admin-students';
        if (tabId === 'verifications') window.location.href = '/admin/verifications#admin-verifications';
        if (tabId === 'assessments') window.location.href = '/admin/assessments#admin-assessments';
        if (tabId === 'question-bank') window.location.href = '/admin/question-bank#admin-question-bank';
        if (tabId === 'live-monitoring') window.location.href = '/admin/live-monitoring#admin-live-monitoring';
    };

    const handleApprovePublish = () => {
        setApprovalStatus((prev) => prev.map((s) => ({ ...s, done: true })));
        setTimeout(() => setPublished(true), 400);
    };

    const getMedalLabel = (medal) => {
        if (medal === 'gold') return '🥇';
        if (medal === 'silver') return '🥈';
        if (medal === 'bronze') return '🥉';
        return null;
    };

    return (
        <div className="adm-lb-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="adm-lb-main">

                {/* TOPBAR */}
                <header className="adm-lb-topbar">
                    <div className="adm-lb-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input className="adm-lb-search-input" placeholder="Search students, assessments, sponsors, IDs..." />
                        <span className="adm-lb-kbd">⌘K</span>
                    </div>
                    <div className="adm-lb-topbar-right">
                        <div className="adm-lb-sys-status">
                            <span className="adm-lb-green-dot" />All systems operational
                        </div>
                        <button className="adm-lb-impersonate-btn">⚡ Impersonate</button>
                        <div className="adm-lb-notif-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="adm-lb-notif-dot" />
                        </div>
                    </div>
                </header>

                {/* BREADCRUMB */}
                <div className="adm-lb-breadcrumb">
                    <span className="adm-lb-bc-link" onClick={() => window.location.href = '/admin/dashboard#admin-dashboard'}>Admin</span>
                    <span className="adm-lb-bc-sep">/</span>
                    <span className="adm-lb-bc-current">Leaderboards</span>
                </div>

                {/* PAGE HEADER */}
                <div className="adm-lb-page-header">
                    <div>
                        <h1 className="adm-lb-page-title">Leaderboard Management</h1>
                        <p className="adm-lb-page-sub">Physics Olympiad R2 &nbsp;·&nbsp; Preliminary rankings &nbsp;·&nbsp;
                            <span className={`adm-lb-status-pill ${published ? 'published' : 'draft'}`}>
                                {published ? '● Published' : '● pending approval'}
                            </span>
                        </p>
                    </div>
                    <div className="adm-lb-header-actions">
                        <button className="adm-lb-btn-outline">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Export
                        </button>
                        <button className="adm-lb-btn-outline">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
                                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                            </svg>
                            Recalculate
                        </button>
                        <button
                            className={`adm-lb-btn-publish ${published ? 'done' : ''}`}
                            onClick={() => !published && handleApprovePublish()}
                        >
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {published ? 'Published!' : 'Publish rankings'}
                        </button>
                    </div>
                </div>

                {/* MAIN BODY */}
                <div className="adm-lb-body">

                    {/* RANKINGS TABLE */}
                    <div className="adm-lb-table-section">
                        {!published && (
                            <div className="adm-lb-draft-banner">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                                Draft — not published
                            </div>
                        )}
                        {published && (
                            <div className="adm-lb-published-banner">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#065f46" strokeWidth="2.5">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                Rankings published and visible to students
                            </div>
                        )}

                        <table className="adm-lb-table">
                            <thead>
                                <tr>
                                    <th>RANK</th>
                                    <th>STUDENT</th>
                                    <th>SCHOOL</th>
                                    <th>SCORE</th>
                                    <th>TIME</th>
                                    <th>TIE-BREAK</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rankingData.map((row) => (
                                    <tr key={row.rank} className={`adm-lb-row ${row.medal ? `medal-${row.medal}` : ''}`}>
                                        <td>
                                            <div className="adm-lb-rank-cell">
                                                {row.medal ? (
                                                    <span className="adm-lb-medal">{getMedalLabel(row.medal)}</span>
                                                ) : (
                                                    <span className="adm-lb-rank-num">{row.rank}</span>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <div className="adm-lb-student-cell">
                                                <div className="adm-lb-avatar" style={{ background: row.avatarBg }}>{row.initials}</div>
                                                <span className="adm-lb-student-name">{row.name}</span>
                                            </div>
                                        </td>
                                        <td className="adm-lb-school">{row.school}</td>
                                        <td>
                                            <div className="adm-lb-score-cell">
                                                <span className="adm-lb-score-val">{row.score}</span>
                                                <span className="adm-lb-score-total">/{row.total}</span>
                                            </div>
                                        </td>
                                        <td className="adm-lb-time">{row.time}</td>
                                        <td>
                                            <span className={`adm-lb-tiebreak ${row.tieBreak.includes('+') ? 'plus' : ''}`}>
                                                {row.tieBreak}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="adm-lb-table-footer">
                            <span className="adm-lb-footer-text">Showing top 7 of 1,240 participants</span>
                            <div className="adm-lb-pagination">
                                <button className="adm-lb-page-btn" disabled>Prev</button>
                                <button className="adm-lb-page-btn active">1</button>
                                <button className="adm-lb-page-btn">2</button>
                                <button className="adm-lb-page-btn">3</button>
                                <span className="adm-lb-ellipsis">...</span>
                                <button className="adm-lb-page-btn">124</button>
                                <button className="adm-lb-page-btn">Next</button>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT PANEL */}
                    <div className="adm-lb-right-panel">

                        {/* RANKING RULES */}
                        <div className="adm-lb-rules-card">
                            <div className="adm-lb-rules-header">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ff7b00" strokeWidth="2">
                                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                </svg>
                                <span className="adm-lb-rules-title">Ranking rules</span>
                            </div>
                            <div className="adm-lb-rules-body">
                                <div className="adm-lb-rule-item primary">
                                    <div className="adm-lb-rule-label">Primary</div>
                                    <div className="adm-lb-rule-val">Total score</div>
                                </div>
                                <div className="adm-lb-rule-item">
                                    <div className="adm-lb-rule-label">Tie-break 1</div>
                                    <div className="adm-lb-rule-val">Time taken (ascending)</div>
                                </div>
                                <div className="adm-lb-rule-item">
                                    <div className="adm-lb-rule-label">Tie-break 2</div>
                                    <div className="adm-lb-rule-val">Accuracy on hard-tier</div>
                                </div>
                                <div className="adm-lb-rule-item">
                                    <div className="adm-lb-rule-label">Tie-break 3</div>
                                    <div className="adm-lb-rule-val">Fewer question revisits</div>
                                </div>
                            </div>
                            <button className="adm-lb-edit-rules-btn">Edit rules →</button>
                        </div>

                        {/* APPROVAL STATUS */}
                        <div className="adm-lb-approval-card">
                            <div className="adm-lb-approval-title">Approval status</div>
                            <div className="adm-lb-approval-steps">
                                {approvalStatus.map((step) => (
                                    <div key={step.key} className={`adm-lb-step ${step.done ? 'done' : 'pending'}`}>
                                        <div className={`adm-lb-step-icon ${step.done ? 'done' : 'pending'}`}>
                                            {step.done ? '✓' : '○'}
                                        </div>
                                        <span className="adm-lb-step-label">{step.label}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                className={`adm-lb-approve-btn ${published ? 'done' : ''}`}
                                onClick={handleApprovePublish}
                                disabled={published}
                            >
                                {published ? (
                                    <>✓ Published!</>
                                ) : (
                                    <>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        Approve & Publish
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminLeaderboardScreen;
