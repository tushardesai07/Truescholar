import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminAIMonitoringScreen.css';

/* ── Static Data ──────────────────────────────────────────── */
const violations = [
    { id: 1, initials: 'DP', bg: '#ff7b00', name: 'Diya Patel',   issue: 'Multiple faces',          severity: 'HIGH', test: 'Physics R2' },
    { id: 2, initials: 'KV', bg: '#475569', name: 'Kabir Verma',  issue: 'Repeated tab switch',     severity: 'HIGH', test: 'Physics R2' },
    { id: 3, initials: 'RK', bg: '#ff7b00', name: 'Ravi Kumar',   issue: 'Face not detected 12s',   severity: 'MED',  test: 'Maths Sprint' },
    { id: 4, initials: 'SR', bg: '#eab308', name: 'Sneha Rao',    issue: 'Voice mismatch (helper?)',severity: 'MED',  test: 'Chemistry' },
    { id: 5, initials: 'AK', bg: '#ff7b00', name: 'Ayaan Khan',   issue: 'Low bandwidth',           severity: 'LOW',  test: 'Aptitude' },
];

/* ── Circular Match Component ─────────────────────────────── */
const CircleMatch = ({ pct }) => {
    const radius = 26;
    const circ = 2 * Math.PI * radius;
    const dash = (pct / 100) * circ;
    return (
        <div className="aim-circle-wrap">
            <svg width="72" height="72" viewBox="0 0 72 72">
                <circle cx="36" cy="36" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="6" />
                <circle 
                    cx="36" cy="36" r={radius} 
                    fill="none" stroke="#ff7b00" strokeWidth="6" 
                    strokeDasharray={`${dash} ${circ}`} 
                    strokeLinecap="round"
                    transform="rotate(-90 36 36)"
                />
            </svg>
            <div className="aim-circle-text">
                <div className="aim-circle-val">{pct}%</div>
                <div className="aim-circle-lbl">match</div>
            </div>
        </div>
    );
};

/* ── Component ────────────────────────────────────────────── */
const AdminAIMonitoringScreen = () => {
    const [activeTab, setActiveTab] = useState('ai-monitoring');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => setActiveTab(tabId);

    return (
        <div className="aim-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="aim-main">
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
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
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
                <div className="aim-breadcrumb">
                    <span>Admin</span>
                    <span className="aim-bc-sep">›</span>
                    <span className="aim-bc-active">AI Monitoring</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="aim-page-header">
                    <div>
                        <h1 className="aim-page-title">AI Monitoring</h1>
                        <p className="aim-page-sub">Real-time fraud detection · face verification · behavioural analysis</p>
                    </div>
                    <div className="aim-header-badge">
                        <span className="aim-red-dot" />
                        12 active incidents
                    </div>
                </div>

                {/* ── SEPARATOR ── */}
                <div className="aim-header-sep"></div>

                {/* ── STAT CARDS ── */}
                <div className="aim-stats-row">
                    <div className="aim-stat-card">
                        <div className="aim-stat-top">
                            <span className="aim-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                                AI Confidence (Avg)
                            </span>
                            <span className="aim-stat-menu">···</span>
                        </div>
                        <div className="aim-stat-val">96.4%</div>
                        <div className="aim-stat-delta green">+0.6%</div>
                    </div>
                    
                    <div className="aim-stat-card">
                        <div className="aim-stat-top">
                            <span className="aim-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                                Fraud Alerts (24h)
                            </span>
                            <span className="aim-stat-menu">···</span>
                        </div>
                        <div className="aim-stat-val">12</div>
                        <div className="aim-stat-delta red">+3</div>
                    </div>

                    <div className="aim-stat-card">
                        <div className="aim-stat-top">
                            <span className="aim-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12a10 10 0 0 1 10-10a10 10 0 0 1 10 10M12 12a4 4 0 0 0-4 4v4h8v-4a4 4 0 0 0-4-4z"/></svg>
                                Camera Issues
                            </span>
                            <span className="aim-stat-menu">···</span>
                        </div>
                        <div className="aim-stat-val">1.6%</div>
                        <div className="aim-stat-delta green">-0.4%</div>
                    </div>

                    <div className="aim-stat-card">
                        <div className="aim-stat-top">
                            <span className="aim-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                                Network Drops
                            </span>
                            <span className="aim-stat-menu">···</span>
                        </div>
                        <div className="aim-stat-val">0.9%</div>
                        <div className="aim-stat-delta green">-0.2%</div>
                    </div>
                </div>

                {/* ── MAIN CONTENT GRID ── */}
                <div className="aim-body-grid">
                    
                    {/* LEFT COLUMN */}
                    <div className="aim-col-left">
                        
                        {/* Focused Feed */}
                        <div className="aim-panel aim-feed-panel">
                            <div className="aim-panel-header">
                                <span className="aim-panel-title">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff7b00" strokeWidth="2.5"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                                    Focused feed
                                </span>
                            </div>
                            
                            <div className="aim-video-feed">
                                <div className="aim-video-top">
                                    <div className="aim-live-badge"><span className="aim-live-dot"/> LIVE - 00:42:18</div>
                                    <div className="aim-faces-badge">2 FACES</div>
                                </div>
                                <div className="aim-feed-avatar">DP</div>
                            </div>
                            
                            <div className="aim-feed-footer">
                                <div>
                                    <div className="aim-feed-name">Diya Patel</div>
                                    <div className="aim-feed-test">Physics Olympiad R2 · Q14/25</div>
                                </div>
                                <button type="button" className="aim-term-btn">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
                                    Terminate
                                </button>
                            </div>
                        </div>

                        {/* Identity Match */}
                        <div className="aim-panel aim-match-panel">
                            <div className="aim-panel-header">
                                <span className="aim-panel-title">Identity match</span>
                            </div>
                            <div className="aim-match-body">
                                <CircleMatch pct={94} />
                                <div className="aim-match-stats">
                                    <div className="aim-m-stat">Face landmarks: <span>98%</span></div>
                                    <div className="aim-m-stat">Voice pattern: <span>91%</span></div>
                                    <div className="aim-m-stat">Behavioural: <span>93%</span></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="aim-col-right">
                        
                        {/* Incident Timeline */}
                        <div className="aim-panel aim-timeline-panel">
                            <div className="aim-panel-header">
                                <span className="aim-panel-title">Incident timeline</span>
                            </div>
                            <div className="aim-timeline">
                                <div className="aim-tl-item">
                                    <div className="aim-tl-dot red"/>
                                    <div className="aim-tl-content">
                                        <div className="aim-tl-title">Second face detected in frame</div>
                                        <div className="aim-tl-sub">AI - Face-net v3.2</div>
                                    </div>
                                    <div className="aim-tl-time">00:42:18</div>
                                </div>
                                <div className="aim-tl-item">
                                    <div className="aim-tl-dot amber"/>
                                    <div className="aim-tl-content">
                                        <div className="aim-tl-title">Prolonged look-away {'>'}4s</div>
                                        <div className="aim-tl-sub">AI - Gaze tracker</div>
                                    </div>
                                    <div className="aim-tl-time">00:38:04</div>
                                </div>
                                <div className="aim-tl-item">
                                    <div className="aim-tl-dot amber"/>
                                    <div className="aim-tl-content">
                                        <div className="aim-tl-title">Tab switch detected</div>
                                        <div className="aim-tl-sub">Browser sentinel</div>
                                    </div>
                                    <div className="aim-tl-time">00:22:12</div>
                                </div>
                                <div className="aim-tl-item">
                                    <div className="aim-tl-dot amber"/>
                                    <div className="aim-tl-content">
                                        <div className="aim-tl-title">Camera resolution dropped</div>
                                        <div className="aim-tl-sub">Device monitor</div>
                                    </div>
                                    <div className="aim-tl-time">00:12:48</div>
                                </div>
                                <div className="aim-tl-item">
                                    <div className="aim-tl-dot green"/>
                                    <div className="aim-tl-content">
                                        <div className="aim-tl-title">Assessment started · liveness passed</div>
                                        <div className="aim-tl-sub">AI - Liveness v2.4</div>
                                    </div>
                                    <div className="aim-tl-time">00:00:00</div>
                                </div>
                            </div>
                        </div>

                        {/* Active Violations List */}
                        <div className="aim-panel aim-viol-panel">
                            <div className="aim-panel-header">
                                <span className="aim-panel-title">Active violations - all assessments</span>
                            </div>
                            <div className="aim-viol-list">
                                {violations.map(v => (
                                    <div className="aim-viol-row" key={v.id}>
                                        <div className="aim-v-avatar" style={{background: v.bg}}>{v.initials}</div>
                                        <div className="aim-v-info">
                                            <div className="aim-v-name">{v.name}</div>
                                            <div className="aim-v-issue">{v.issue}</div>
                                        </div>
                                        <div className={`aim-v-sev ${v.severity.toLowerCase()}`}>{v.severity}</div>
                                        <div className="aim-v-test">{v.test}</div>
                                        <button type="button" className="aim-v-eye">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                        </button>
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

export default AdminAIMonitoringScreen;
