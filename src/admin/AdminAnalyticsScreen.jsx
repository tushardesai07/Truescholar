import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminAnalyticsScreen.css';

/* ── Static Data ──────────────────────────────────────────── */
const sparklinePath = "M0,20 Q10,18 20,15 T40,10 T60,5 T80,0";

const statesData = [
    { label: 'KA', height: 100 },
    { label: 'MH', height: 92 },
    { label: 'TN', height: 86 },
    { label: 'DL', height: 75 },
    { label: 'TS', height: 68 },
    { label: 'KL', height: 60 },
    { label: 'WB', height: 52 },
    { label: 'GJ', height: 45 },
];

const topSchools = [
    { name: 'PSBB Chennai', state: 'TN', students: 842, score: '87.2%', rank: '#12', scholarships: 24 },
    { name: 'DPS RK Puram', state: 'DL', students: 1204, score: '84.8%', rank: '#847', scholarships: 42 },
    { name: 'NPS Bengaluru', state: 'KA', students: 682, score: '86.4%', rank: '#84', scholarships: 18 },
    { name: 'La Martiniere', state: 'WB', students: 420, score: '82.1%', rank: '#1204', scholarships: 12 },
    { name: 'KV Trivandrum', state: 'KL', students: 386, score: '80.5%', rank: '#2184', scholarships: 8 },
];

/* ── Pure SVG Line Chart Placeholder ──────────────────────── */
const TrendChart = () => (
    <div className="anl-trend-wrapper">
        <svg viewBox="0 0 800 250" preserveAspectRatio="none" className="anl-trend-svg">
            {/* Grid lines */}
            <line x1="0" y1="50" x2="800" y2="50" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="100" x2="800" y2="100" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="150" x2="800" y2="150" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="200" x2="800" y2="200" stroke="#f1f5f9" strokeWidth="1" />
            
            {/* Grey Dashed Line (Completions) */}
            <path 
                d="M 0,220 C 200,210 400,180 600,140 C 700,110 800,70 800,70" 
                fill="none" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="6,4"
            />
            {/* Orange Solid Line (Participants) */}
            <path 
                d="M 0,200 C 200,190 400,160 600,110 C 700,70 800,20 800,20" 
                fill="none" stroke="#ff7b00" strokeWidth="3"
            />
        </svg>
    </div>
);

/* ── Circular Progress Placeholder ────────────────────────── */
const CircleChart = ({ pct, label }) => {
    const radius = 24;
    const circ = 2 * Math.PI * radius;
    const dash = (pct / 100) * circ;
    return (
        <div className="anl-circle-wrap">
            <svg width="64" height="64" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="6" />
                <circle 
                    cx="32" cy="32" r={radius} 
                    fill="none" stroke="#ff7b00" strokeWidth="6" 
                    strokeDasharray={`${dash} ${circ}`} 
                    strokeLinecap="round"
                    transform="rotate(-90 32 32)"
                />
            </svg>
            <div className="anl-circle-text">
                <div className="anl-circle-val">{pct}%</div>
                <div className="anl-circle-lbl">{label}</div>
            </div>
        </div>
    );
};

/* ── Component ────────────────────────────────────────────── */
const AdminAnalyticsScreen = () => {
    const [activeTab, setActiveTab] = useState('analytics');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => setActiveTab(tabId);

    return (
        <div className="anl-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="anl-main">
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
                <div className="anl-breadcrumb">
                    <span>Admin</span>
                    <span className="anl-bc-sep">›</span>
                    <span className="anl-bc-active">Analytics</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="anl-page-header">
                    <h1 className="anl-page-title">Analytics</h1>
                    <p className="anl-page-sub">Nationwide participation · engagement · retention · AI insights</p>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="anl-stats-row">
                    <div className="anl-stat-card">
                        <div className="anl-stat-header">
                            <span className="anl-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                                Nationwide Reach
                            </span>
                        </div>
                        <div className="anl-stat-body">
                            <div>
                                <div className="anl-stat-value">128,472</div>
                                <div className="anl-stat-delta green">+8.2% <span className="anl-delta-sub">students</span></div>
                            </div>
                            <svg className="anl-sparkline" viewBox="0 0 80 20" fill="none" stroke="#ff7b00" strokeWidth="2">
                                <path d={sparklinePath} />
                            </svg>
                        </div>
                    </div>

                    <div className="anl-stat-card">
                        <div className="anl-stat-header">
                            <span className="anl-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                                Engagement Rate
                            </span>
                        </div>
                        <div className="anl-stat-body">
                            <div>
                                <div className="anl-stat-value">72.4%</div>
                                <div className="anl-stat-delta green">+3.1%</div>
                            </div>
                            <svg className="anl-sparkline" viewBox="0 0 80 20" fill="none" stroke="#ff7b00" strokeWidth="2">
                                <path d={sparklinePath} />
                            </svg>
                        </div>
                    </div>

                    <div className="anl-stat-card">
                        <div className="anl-stat-header">
                            <span className="anl-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
                                30-Day Retention
                            </span>
                        </div>
                        <div className="anl-stat-body">
                            <div>
                                <div className="anl-stat-value">68.9%</div>
                                <div className="anl-stat-delta green">+2.4%</div>
                            </div>
                            <svg className="anl-sparkline" viewBox="0 0 80 20" fill="none" stroke="#ff7b00" strokeWidth="2">
                                <path d={sparklinePath} />
                            </svg>
                        </div>
                    </div>

                    <div className="anl-stat-card">
                        <div className="anl-stat-header">
                            <span className="anl-stat-label">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                                Scholarships Awarded
                            </span>
                        </div>
                        <div className="anl-stat-body">
                            <div>
                                <div className="anl-stat-value">3,204</div>
                                <div className="anl-stat-delta green">+18%</div>
                            </div>
                            <svg className="anl-sparkline" viewBox="0 0 80 20" fill="none" stroke="#ff7b00" strokeWidth="2">
                                <path d={sparklinePath} />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* ── MIDDLE ROW: TRENDS + AI INSIGHTS ── */}
                <div className="anl-middle-grid">
                    {/* Left: Trend Chart */}
                    <div className="anl-panel anl-trend-panel">
                        <div className="anl-panel-header">
                            <span className="anl-panel-title">Nationwide participation trend</span>
                            <div className="anl-panel-dropdown">Last 12 months</div>
                        </div>
                        <TrendChart />
                        <div className="anl-chart-legend">
                            <span className="anl-legend-item"><span className="anl-dot orange"/> Participants</span>
                            <span className="anl-legend-item"><span className="anl-line grey"/> Completions</span>
                        </div>
                    </div>

                    {/* Right: AI Insights */}
                    <div className="anl-panel anl-ai-panel">
                        <div className="anl-panel-header">
                            <span className="anl-panel-title anl-ai-title">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff7b00" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                                AI Insights
                            </span>
                        </div>
                        
                        <div className="anl-insight-list">
                            <div className="anl-insight-item">
                                <div className="anl-badge green">KARNATAKA UP 34% MOM</div>
                                <div className="anl-insight-text">Bengaluru schools driving 62% of the state's growth.</div>
                            </div>
                            <div className="anl-insight-item">
                                <div className="anl-badge amber">PHYSICS ATTEMPT-RATE DIPPED 8%</div>
                                <div className="anl-insight-text">Consider re-promoting sprint tier to Class XI students.</div>
                            </div>
                            <div className="anl-insight-item">
                                <div className="anl-badge orange">GIRLS' SCHOLARSHIP REACH +42%</div>
                                <div className="anl-insight-text">STEM Girls Rising campaign is exceeding projections.</div>
                            </div>
                            <div className="anl-insight-item">
                                <div className="anl-badge neutral">PEAK ACTIVITY: 8-10 PM IST</div>
                                <div className="anl-insight-text">Schedule live events in this window for +18% joins.</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── BOTTOM ROW: STATE BARS + CATEGORY SHARE ── */}
                <div className="anl-bottom-grid">
                    {/* State Bars */}
                    <div className="anl-panel anl-states-panel">
                        <div className="anl-panel-header">
                            <span className="anl-panel-title">State-wise performance</span>
                            <div className="anl-panel-dropdown">Top 8</div>
                        </div>
                        <div className="anl-bar-chart">
                            {statesData.map((s, i) => (
                                <div key={i} className="anl-bar-col">
                                    <div className="anl-bar-track">
                                        <div 
                                            className="anl-bar-fill" 
                                            style={{ height: `${s.height}%` }}
                                        />
                                    </div>
                                    <div className="anl-bar-lbl">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Category Share */}
                    <div className="anl-panel anl-category-panel">
                        <div className="anl-panel-header">
                            <span className="anl-panel-title">Category share</span>
                        </div>
                        <div className="anl-circle-row">
                            <CircleChart pct={42} label="STEM" />
                            <CircleChart pct={28} label="Aptitude" />
                            <CircleChart pct={30} label="Others" />
                        </div>
                    </div>
                </div>

                {/* ── TOP SCHOOLS TABLE ── */}
                <div className="anl-panel anl-table-panel">
                    <div className="anl-panel-header">
                        <span className="anl-panel-title">
                            <span role="img" aria-label="trophy" style={{marginRight: '6px', color: '#ff7b00'}}>🏆</span> 
                            Top schools
                        </span>
                    </div>
                    <div className="anl-table-wrapper">
                        <table className="anl-table">
                            <thead>
                                <tr>
                                    <th>School</th>
                                    <th>State</th>
                                    <th>Students</th>
                                    <th>Avg Score</th>
                                    <th>Top Rank</th>
                                    <th>Scholarships</th>
                                </tr>
                            </thead>
                            <tbody>
                                {topSchools.map((s, i) => (
                                    <tr key={i}>
                                        <td className="anl-tbl-bold">{s.name}</td>
                                        <td className="anl-tbl-light">{s.state}</td>
                                        <td>{s.students}</td>
                                        <td className="anl-tbl-green">{s.score}</td>
                                        <td>{s.rank}</td>
                                        <td>{s.scholarships}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminAnalyticsScreen;
