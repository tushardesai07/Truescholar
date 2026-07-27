import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminDashboardScreen.css';

const AdminDashboardScreen = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [timeFilter, setTimeFilter] = useState('30d');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <div className="cmd-center-layout">
            {/* SEPARATED SIDEBAR MENU COMPONENT */}
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            {/* MAIN COMMAND CENTER CONTENT */}
            <main className="cmd-main-content">

                {/* TOPBAR NAVIGATION & SEARCH */}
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
                            <span className="cmd-status-green-dot"></span>
                            All systems operational
                        </div>
                        <button type="button" className="cmd-impersonate-btn">
                            ⚡ Impersonate
                        </button>
                        <div className="cmd-icon-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="cmd-notif-dot"></span>
                        </div>
                    </div>
                </header>

                {/* COMMAND CENTER HEADING & ACTION BUTTONS */}
                <div className="cmd-header-row">
                    <div>
                        <h1 className="cmd-page-title">Command Center</h1>
                        <p className="cmd-page-subtitle">Wednesday, 12 March 2026 - Live overview of the platform.</p>
                    </div>
                    <div className="cmd-header-btn-group">
                        <button type="button" className="cmd-btn-secondary">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Export
                        </button>
                        <button type="button" className="cmd-btn-primary">
                            + New assessment
                        </button>
                    </div>
                </div>

                {/* 8 STATS CARDS GRID */}
                <div className="cmd-stats-grid">
                    {/* Stat 1 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">TOTAL STUDENTS</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">128,472</div>
                        <div className="cmd-stat-meta green">
                            ↗ +8.2% <span className="text-grey">vs last week</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,20 Q25,18 50,12 T100,3" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 2 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">ACTIVE ASSESSMENTS</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">42</div>
                        <div className="cmd-stat-meta green">
                            ↗ +6 <span className="text-grey">this week</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,22 Q30,15 60,18 T100,5" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 3 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">LIVE PARTICIPANTS</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">8,214</div>
                        <div className="cmd-stat-meta red">
                            🔴 LIVE <span className="text-grey">in 4 assessments</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,18 Q40,22 70,8 T100,4" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 4 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">SCHOLARSHIPS</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">₹14.2 Cr</div>
                        <div className="cmd-stat-meta green">
                            ↗ +11.8 Cr <span className="text-grey">disbursed 2025</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,20 Q35,12 65,14 T100,2" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 5 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">CERTIFICATES</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">47,829</div>
                        <div className="cmd-stat-meta green">
                            ↗ +1,204 <span className="text-grey">this week</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,22 Q30,12 70,16 T100,5" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 6 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">PENDING VERIFICATIONS</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">84</div>
                        <div className="cmd-stat-meta green">
                            ↘ -12 <span className="text-grey">cleared today</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,5 Q40,12 70,18 T100,22" fill="none" stroke="#ea580c" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 7 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">SUSPICIOUS ACTIVITY</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">12</div>
                        <div className="cmd-stat-meta orange">
                            ↗ +3 <span className="text-grey">in review queue</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,20 Q30,10 60,22 T100,8" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>

                    {/* Stat 8 */}
                    <div className="cmd-stat-card">
                        <div className="cmd-stat-top">
                            <span className="cmd-stat-label">SPONSOR FUNDS</span>
                            <span className="cmd-dots-menu">•••</span>
                        </div>
                        <div className="cmd-stat-val">₹8.6 Cr</div>
                        <div className="cmd-stat-meta green">
                            ↗ +₹2.1 Cr <span className="text-grey">pipeline Q1</span>
                        </div>
                        <svg className="cmd-sparkline" viewBox="0 0 100 25">
                            <path d="M0,22 Q25,18 55,10 T100,3" fill="none" stroke="#ff7b00" strokeWidth="2" />
                        </svg>
                    </div>
                </div>

                {/* MIDDLE ROW: PLATFORM GROWTH & SCHOLARSHIP DISTRIBUTION */}
                <div className="cmd-mid-row">
                    {/* Platform Growth Chart Card */}
                    <div className="cmd-card cmd-growth-card">
                        <div className="cmd-card-header">
                            <div>
                                <h3 className="cmd-card-title">Platform growth</h3>
                                <p className="cmd-card-subtitle">Student registrations · Daily active users · Completions</p>
                            </div>
                            <div className="cmd-time-pills">
                                <button className={`time-pill ${timeFilter === '7d' ? 'active' : ''}`} onClick={() => setTimeFilter('7d')}>7d</button>
                                <button className={`time-pill ${timeFilter === '30d' ? 'active' : ''}`} onClick={() => setTimeFilter('30d')}>30d</button>
                                <button className={`time-pill ${timeFilter === '90d' ? 'active' : ''}`} onClick={() => setTimeFilter('90d')}>90d</button>
                                <button className={`time-pill ${timeFilter === '1y' ? 'active' : ''}`} onClick={() => setTimeFilter('1y')}>1y</button>
                            </div>
                        </div>

                        {/* Chart Canvas Graphic */}
                        <div className="cmd-chart-container">
                            <svg className="cmd-growth-svg" viewBox="0 0 500 160">
                                {/* Grid Lines */}
                                <line x1="0" y1="30" x2="500" y2="30" stroke="#f1f5f9" strokeDasharray="4 4" />
                                <line x1="0" y1="70" x2="500" y2="70" stroke="#f1f5f9" strokeDasharray="4 4" />
                                <line x1="0" y1="110" x2="500" y2="110" stroke="#f1f5f9" strokeDasharray="4 4" />

                                {/* Registrations Curve (Solid Orange) */}
                                <path d="M 0,130 Q 120,115 250,90 T 500,30" fill="none" stroke="#ff7b00" strokeWidth="3" />
                                
                                {/* Daily Active Curve (Solid Grey) */}
                                <path d="M 0,140 Q 120,130 250,110 T 500,50" fill="none" stroke="#64748b" strokeWidth="2" />

                                {/* Completions Curve (Dashed Yellow/Orange) */}
                                <path d="M 0,150 Q 120,140 250,125 T 500,70" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                            </svg>
                        </div>

                        <div className="cmd-chart-legend">
                            <span className="legend-item"><span className="legend-line orange"></span> Registrations</span>
                            <span className="legend-item"><span className="legend-line grey"></span> Daily active</span>
                            <span className="legend-item"><span className="legend-line yellow"></span> Completions</span>
                        </div>
                    </div>

                    {/* Scholarship Distribution Card */}
                    <div className="cmd-card cmd-distribution-card">
                        <div className="cmd-card-header">
                            <h3 className="cmd-card-title">Scholarship distribution</h3>
                            <span className="cmd-tag-q1">Q1 2026</span>
                        </div>

                        {/* 3 Donut Gauges */}
                        <div className="cmd-donuts-row">
                            <div className="cmd-donut-item">
                                <div className="donut-circle gold">
                                    <span className="donut-pct">62%</span>
                                    <span className="donut-label">Gold</span>
                                </div>
                            </div>
                            <div className="cmd-donut-item">
                                <div className="donut-circle silver">
                                    <span className="donut-pct">28%</span>
                                    <span className="donut-label">Silver</span>
                                </div>
                            </div>
                            <div className="cmd-donut-item">
                                <div className="donut-circle bronze">
                                    <span className="donut-pct">10%</span>
                                    <span className="donut-label">Bronze</span>
                                </div>
                            </div>
                        </div>

                        {/* Tier Breakdown Bars */}
                        <div className="cmd-tier-bars">
                            <div className="tier-bar-row">
                                <span className="tier-name">Gold Scholar</span>
                                <div className="tier-bar-track">
                                    <div className="tier-bar-fill gold" style={{ width: '62%' }}></div>
                                </div>
                                <span className="tier-val">₹8.8 Cr</span>
                            </div>

                            <div className="tier-bar-row">
                                <span className="tier-name">Silver Scholar</span>
                                <div className="tier-bar-track">
                                    <div className="tier-bar-fill silver" style={{ width: '28%' }}></div>
                                </div>
                                <span className="tier-val">₹4.0 Cr</span>
                            </div>

                            <div className="tier-bar-row">
                                <span className="tier-name">Bronze Scholar</span>
                                <div className="tier-bar-track">
                                    <div className="tier-bar-fill bronze" style={{ width: '10%' }}></div>
                                </div>
                                <span className="tier-val">₹1.4 Cr</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* BOTTOM ROW: ASSESSMENT PARTICIPATION & RECENT ACTIVITY */}
                <div className="cmd-bottom-row">
                    {/* Assessment Participation Bar Chart */}
                    <div className="cmd-card cmd-participation-card">
                        <div className="cmd-card-header">
                            <div>
                                <h3 className="cmd-card-title">Assessment participation</h3>
                                <p className="cmd-card-subtitle">Last 12 assessments · attempts vs completions</p>
                            </div>
                            <a href="#assessments" className="cmd-view-all-link">View all &rarr;</a>
                        </div>

                        {/* 12 Vertical Orange Gradient Bars */}
                        <div className="cmd-bars-chart">
                            {[
                                { name: 'Phy', h: '65%' },
                                { name: 'Che', h: '50%' },
                                { name: 'Bio', h: '60%' },
                                { name: 'Math', h: '100%' },
                                { name: 'CS', h: '85%' },
                                { name: 'GK', h: '45%' },
                                { name: 'Eng', h: '55%' },
                                { name: 'Log', h: '40%' },
                                { name: 'Hist', h: '65%' },
                                { name: 'Geo', h: '45%' },
                                { name: 'Eco', h: '70%' },
                                { name: 'Sci', h: '90%' }
                            ].map((bar, i) => (
                                <div key={i} className="cmd-bar-col">
                                    <div className="cmd-bar-wrapper">
                                        <div className="cmd-bar-fill" style={{ height: bar.h }}></div>
                                    </div>
                                    <span className="cmd-bar-label">{bar.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity Timeline Feed */}
                    <div className="cmd-card cmd-activity-card">
                        <div className="cmd-card-header">
                            <h3 className="cmd-card-title">Recent activity</h3>
                            <span className="cmd-filter-icon">∇</span>
                        </div>

                        <div className="cmd-activity-list">
                            <div className="activity-item">
                                <div className="act-avatar bg-green">AS</div>
                                <div className="act-content">
                                    <div className="act-text"><strong>Ananya Sharma</strong> verified identity</div>
                                    <div className="act-time">2m ago</div>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="act-avatar bg-gold">PO</div>
                                <div className="act-content">
                                    <div className="act-text"><strong>Physics Olympiad R2</strong> went live · 1,240 joined</div>
                                    <div className="act-time">8m ago</div>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="act-avatar bg-dark">KV</div>
                                <div className="act-content">
                                    <div className="act-text"><strong>Kabir Verma</strong> flagged for tab switching</div>
                                    <div className="act-time">12m ago</div>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="act-avatar bg-orange">TF</div>
                                <div className="act-content">
                                    <div className="act-text"><strong>TechCorp Foundation</strong> added ₹50L funding</div>
                                    <div className="act-time">1h ago</div>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="act-avatar bg-green">TC</div>
                                <div className="act-content">
                                    <div className="act-text"><strong>1,204 certificates</strong> auto-generated for Maths Sprint</div>
                                    <div className="act-time">2h ago</div>
                                </div>
                            </div>

                            <div className="activity-item">
                                <div className="act-avatar bg-gold">RI</div>
                                <div className="act-content">
                                    <div className="act-text"><strong>Rhea Iyer</strong> won Gold Scholar ₹50,000</div>
                                    <div className="act-time">3h ago</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* QUICK ACTIONS FOOTER SECTION */}
                <div className="cmd-quick-actions-section">
                    <h3 className="quick-actions-heading">⚡ Quick actions</h3>
                    <div className="quick-actions-grid">
                        <div className="quick-action-card" onClick={() => window.location.hash = '#assessments'}>
                            <div className="qa-icon-wrapper orange">📝</div>
                            <span className="qa-title">Create assessment</span>
                            <span className="qa-arrow">↗</span>
                        </div>

                        <div className="quick-action-card" onClick={() => window.location.hash = '#admin'}>
                            <div className="qa-icon-wrapper orange">🛡️</div>
                            <span className="qa-title">Review IDs (84)</span>
                            <span className="qa-arrow">↗</span>
                        </div>

                        <div className="quick-action-card" onClick={() => window.location.hash = '#scholarships'}>
                            <div className="qa-icon-wrapper orange">💸</div>
                            <span className="qa-title">Approve payouts</span>
                            <span className="qa-arrow">↗</span>
                        </div>

                        <div className="quick-action-card" onClick={() => window.location.hash = '#live-monitoring'}>
                            <div className="qa-icon-wrapper orange">📡</div>
                            <span className="qa-title">Live monitoring</span>
                            <span className="qa-arrow">↗</span>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminDashboardScreen;
