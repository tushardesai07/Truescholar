import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminReportsScreen.css';

/* ── Static data ──────────────────────────────────────────── */
const filters = ['All', 'Assessments', 'Students', 'Scholarships', 'Revenue', 'Participation', 'Security'];

const reportsData = [
    {
        id: 1,
        category: 'Assessments',
        status: 'Ready',
        title: 'Assessment participation - March',
        desc: 'Consolidated view of all 42 assessments this month.',
        meta: '2.4 MB · PDF & Excel'
    },
    {
        id: 2,
        category: 'Students',
        status: 'Ready',
        title: 'Student growth report Q1 2026',
        desc: 'Signups, verifications, engagement across states.',
        meta: '5.2 MB · PDF & Excel'
    },
    {
        id: 3,
        category: 'Scholarships',
        status: 'Ready',
        title: 'Scholarship disbursement Q1',
        desc: 'Winner list, amounts, sponsor mapping, tax breakup.',
        meta: '1.8 MB · PDF & Excel'
    },
    {
        id: 4,
        category: 'Revenue',
        status: 'Ready',
        title: 'Revenue report — March 2026',
        desc: 'Sponsor funds received vs disbursed, pipeline.',
        meta: '1.1 MB · PDF & Excel'
    },
    {
        id: 5,
        category: 'Participation',
        status: 'Generating...',
        title: 'State-wise participation heat map',
        desc: 'Assessment-taking rate by state and category.',
        meta: '3.6 MB · PDF & Excel'
    },
    {
        id: 6,
        category: 'Security',
        status: 'Ready',
        title: 'AI fraud detection - monthly',
        desc: 'Flagged incidents, actions taken, false-positive rate.',
        meta: '0.8 MB · PDF & Excel'
    }
];

/* ── Component ────────────────────────────────────────────── */
const AdminReportsScreen = () => {
    const [activeTab, setActiveTab] = useState('reports');
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');

    const handleSelectSidebarTab = (tabId) => setActiveTab(tabId);

    const filteredReports = reportsData.filter(r => {
        const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              r.desc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFilter = activeFilter === 'All' || r.category === activeFilter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="rep-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="rep-main">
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
                <div className="rep-breadcrumb">
                    <span>Admin</span>
                    <span className="rep-bc-sep">›</span>
                    <span className="rep-bc-active">Reports</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="rep-page-header">
                    <div>
                        <h1 className="rep-page-title">Reports</h1>
                        <p className="rep-page-sub">Auto-generated · exportable · schedule delivery to stakeholders</p>
                    </div>
                    <button type="button" className="rep-schedule-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        Schedule report
                    </button>
                </div>

                {/* ── FILTERS ── */}
                <div className="rep-filters-scroll">
                    <div className="rep-filters">
                        {filters.map(f => (
                            <button
                                key={f}
                                type="button"
                                className={`rep-filter-chip ${activeFilter === f ? 'active' : ''}`}
                                onClick={() => setActiveFilter(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── REPORTS GRID ── */}
                <div className="rep-grid">
                    {filteredReports.map(report => (
                        <div key={report.id} className="rep-card">
                            <div className="rep-card-icon-area">
                                <div className="rep-card-icon-glow">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
                                    </svg>
                                </div>
                            </div>
                            <div className="rep-card-content">
                                <div className="rep-card-top">
                                    <span className="rep-card-category">{report.category}</span>
                                    <span className={`rep-card-status ${report.status === 'Ready' ? 'ready' : 'generating'}`}>
                                        {report.status === 'Ready' ? <span className="rep-status-dot green"/> : <span className="rep-status-spinner"/>}
                                        {report.status}
                                    </span>
                                </div>
                                <h3 className="rep-card-title">{report.title}</h3>
                                <p className="rep-card-desc">{report.desc}</p>
                                
                                <div className="rep-card-footer">
                                    <span className="rep-card-meta">{report.meta}</span>
                                    <div className="rep-card-actions">
                                        <button className="rep-btn-type">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                                            PDF
                                        </button>
                                        <button className="rep-btn-type">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
                                            Excel
                                        </button>
                                        <button className="rep-btn-download">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default AdminReportsScreen;
