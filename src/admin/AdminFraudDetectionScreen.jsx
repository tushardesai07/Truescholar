import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminFraudDetectionScreen.css';

/* ── Static Data ──────────────────────────────────────────── */
const fraudData = [
    {
        id: 1, initials: 'KV', bg: '#475569', name: 'Kabir Verma', uid: 'TSA-008142',
        risk: 92, signal: '3× tab-switch + IP mismatch', assessments: 4, lastSeen: '2m ago', status: 'REVIEW'
    },
    {
        id: 2, initials: 'DP', bg: '#ff7b00', name: 'Diya Patel', uid: 'TSA-006142',
        risk: 83, signal: 'Multiple faces during Physics R2', assessments: 6, lastSeen: '12m ago', status: 'REVIEW'
    },
    {
        id: 3, initials: 'GA', bg: '#fcd34d', name: 'Ghost Account #A2E4', uid: 'TSA-009242',
        risk: 95, signal: 'Same device as 3 others - shared IP', assessments: 2, lastSeen: '1h ago', status: 'REVIEW'
    },
    {
        id: 4, initials: 'RK', bg: '#ff7b00', name: 'Ravi Kumar', uid: 'TSA-008142',
        risk: 72, signal: 'Voice mismatch during Chemistry', assessments: 8, lastSeen: '3h ago', status: 'MONITOR'
    },
    {
        id: 5, initials: 'SR', bg: '#fcd34d', name: 'Sneha Rao', uid: 'TSA-002442',
        risk: 68, signal: 'Response pattern matches known bot', assessments: 3, lastSeen: '6h ago', status: 'MONITOR'
    },
    {
        id: 6, initials: 'F-', bg: '#ef4444', name: 'Fake - Rohit Suri', uid: 'TSA-005542',
        risk: 98, signal: 'Duplicate Aadhaar with TSA-000482', assessments: 1, lastSeen: '1d ago', status: 'BLOCKED'
    },
    {
        id: 7, initials: 'AK', bg: '#ff7b00', name: 'Ayaan Khan', uid: 'TSA-000642',
        risk: 44, signal: 'Low bandwidth - repeated disconnects', assessments: 5, lastSeen: '2d ago', status: 'MONITOR'
    },
];

const getRiskColor = (score) => {
    if (score >= 80) return '#ef4444'; // red
    if (score >= 60) return '#f59e0b'; // amber
    return '#22c55e'; // green
};

const getStatusClass = (status) => {
    if (status === 'REVIEW') return 'frd-status review';
    if (status === 'MONITOR') return 'frd-status monitor';
    if (status === 'BLOCKED') return 'frd-status blocked';
    return 'frd-status';
};

/* ── Component ────────────────────────────────────────────── */
const AdminFraudDetectionScreen = () => {
    const [activeTab, setActiveTab] = useState('fraud-detection');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('Review queue');

    const handleSelectSidebarTab = (tabId) => setActiveTab(tabId);

    const filteredData = fraudData.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.uid.toLowerCase().includes(searchQuery.toLowerCase());
        
        let matchesFilter = true;
        if (activeFilter === 'Review queue') matchesFilter = item.status === 'REVIEW';
        if (activeFilter === 'Suspicious') matchesFilter = item.status === 'MONITOR';
        if (activeFilter === 'Blacklisted') matchesFilter = item.status === 'BLOCKED';
        // 'Duplicates' would be custom logic, assuming it shows all for now if clicked

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="frd-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="frd-main">
                {/* ── TOPBAR ── */}
                <header className="cmd-topbar">
                    <div className="cmd-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="cmd-search-input"
                            placeholder="Search students, assessments, sponsors, IDs..."
                            value=""
                            readOnly
                        />
                        <span className="cmd-kbd-shortcut">⌘K</span>
                    </div>
                    <div className="cmd-topbar-actions">
                        <div className="cmd-sys-status">
                            <span className="cmd-status-green-dot" />
                            All systems operational
                        </div>
                        <button type="button" className="cmd-impersonate-btn">⚡ Impersonate</button>
                        <div className="cmd-icon-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="cmd-notif-dot" />
                        </div>
                    </div>
                </header>

                {/* ── BREADCRUMB ── */}
                <div className="frd-breadcrumb">
                    <span>Admin</span>
                    <span className="frd-bc-sep">›</span>
                    <span className="frd-bc-active">Fraud</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="frd-page-header">
                    <h1 className="frd-page-title">Fraud Detection</h1>
                    <p className="frd-page-sub">12 in review · 348 auto-blocked this month · risk-scored in real time</p>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="frd-stats-row">
                    <div className="frd-stat-card">
                        <div className="frd-stat-top">
                            <span className="frd-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                                In Review
                            </span>
                            <span className="frd-stat-menu">···</span>
                        </div>
                        <div className="frd-stat-val">12</div>
                        <div className="frd-stat-delta red">+3</div>
                    </div>
                    
                    <div className="frd-stat-card">
                        <div className="frd-stat-top">
                            <span className="frd-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                Suspicious Accounts
                            </span>
                            <span className="frd-stat-menu">···</span>
                        </div>
                        <div className="frd-stat-val">84</div>
                        <div className="frd-stat-delta neutral">last 30 days</div>
                    </div>

                    <div className="frd-stat-card">
                        <div className="frd-stat-top">
                            <span className="frd-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12h4l2-9 5 18 2-9h5"/></svg>
                                Cheating Attempts
                            </span>
                            <span className="frd-stat-menu">···</span>
                        </div>
                        <div className="frd-stat-val">42</div>
                        <div className="frd-stat-delta green">-6</div>
                    </div>

                    <div className="frd-stat-card">
                        <div className="frd-stat-top">
                            <span className="frd-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                Duplicate Profiles
                            </span>
                            <span className="frd-stat-menu">···</span>
                        </div>
                        <div className="frd-stat-val">18</div>
                        <div className="frd-stat-delta neutral">pending merge</div>
                    </div>
                </div>

                {/* ── FILTER & TABLE PANEL ── */}
                <div className="frd-panel">
                    
                    {/* Filters Row */}
                    <div className="frd-filter-row">
                        <div className="frd-local-search">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                            </svg>
                            <input 
                                type="text" 
                                placeholder="Search by student ID, IP, device fingerprint..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="frd-chips">
                            {['Review queue', 'Suspicious', 'Duplicates', 'Blacklisted'].map(chip => (
                                <button 
                                    key={chip} 
                                    type="button" 
                                    className={`frd-chip ${activeFilter === chip ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(chip)}
                                >
                                    {chip} {chip === 'Review queue' ? '12' : chip === 'Suspicious' ? '84' : chip === 'Duplicates' ? '18' : '124'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Table */}
                    <div className="frd-table-wrapper">
                        <table className="frd-table">
                            <thead>
                                <tr>
                                    <th>Account</th>
                                    <th>Risk Score</th>
                                    <th>Signal</th>
                                    <th>Assessments</th>
                                    <th>Last Seen</th>
                                    <th>Status</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredData.map(row => {
                                    const riskColor = getRiskColor(row.risk);
                                    return (
                                        <tr key={row.id}>
                                            {/* Account */}
                                            <td>
                                                <div className="frd-acc-cell">
                                                    <div className="frd-avatar" style={{background: row.bg}}>{row.initials}</div>
                                                    <div>
                                                        <div className="frd-acc-name">{row.name}</div>
                                                        <div className="frd-acc-uid">{row.uid}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            
                                            {/* Risk Score */}
                                            <td>
                                                <div className="frd-risk-cell">
                                                    <div className="frd-risk-track">
                                                        <div className="frd-risk-fill" style={{width: `${row.risk}%`, background: riskColor}} />
                                                    </div>
                                                    <span className="frd-risk-val" style={{color: riskColor}}>{row.risk}</span>
                                                </div>
                                            </td>

                                            {/* Signal */}
                                            <td className="frd-signal">{row.signal}</td>

                                            {/* Assessments */}
                                            <td className="frd-assessments">{row.assessments}</td>

                                            {/* Last Seen */}
                                            <td className="frd-lastseen">{row.lastSeen}</td>

                                            {/* Status */}
                                            <td>
                                                <span className={getStatusClass(row.status)}>{row.status}</span>
                                            </td>

                                            {/* Actions */}
                                            <td>
                                                <div className="frd-actions">
                                                    <button type="button" className="frd-btn-review">Review</button>
                                                    <button type="button" className="frd-btn-block">
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminFraudDetectionScreen;
