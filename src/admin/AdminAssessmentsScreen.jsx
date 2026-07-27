import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminAssessmentsScreen.css';

const assessments = [
    {
        id: 1,
        name: 'Physics Olympiad — Round 2',
        category: 'NATIONAL',
        categoryColor: 'cat-national',
        difficulty: 'Advanced',
        participants: '8,420',
        duration: '90m',
        status: 'PUBLISHED',
        schedule: '14 Mar',
        scheduleIcon: 'cal',
    },
    {
        id: 2,
        name: 'Calculus Lightning Round',
        category: 'SPRINT',
        categoryColor: 'cat-sprint',
        difficulty: 'Intermediate',
        participants: '12,480',
        duration: '12m',
        status: 'PUBLISHED',
        schedule: 'Ongoing',
        scheduleIcon: 'cal',
    },
    {
        id: 3,
        name: 'Organic Chemistry - Reactions',
        category: 'PRACTICE',
        categoryColor: 'cat-practice',
        difficulty: 'Advanced',
        participants: '6,380',
        duration: '20m',
        status: 'PUBLISHED',
        schedule: 'Ongoing',
        scheduleIcon: 'cal',
    },
    {
        id: 4,
        name: 'National Aptitude G2',
        category: 'NATIONAL',
        categoryColor: 'cat-national',
        difficulty: 'Mixed',
        participants: '0',
        duration: '120m',
        status: 'DRAFT',
        schedule: 'TBD',
        scheduleIcon: 'cal',
    },
    {
        id: 5,
        name: 'STEM Foundation Grade 9',
        category: 'PRACTICE',
        categoryColor: 'cat-practice',
        difficulty: 'Beginner',
        participants: '4,210',
        duration: '30m',
        status: 'PUBLISHED',
        schedule: 'Ongoing',
        scheduleIcon: 'cal',
    },
    {
        id: 6,
        name: 'Winter Maths Champs 2025',
        category: 'NATIONAL',
        categoryColor: 'cat-national',
        difficulty: 'Advanced',
        participants: '24,820',
        duration: '90m',
        status: 'COMPLETED',
        schedule: '22 Dec',
        scheduleIcon: 'cal',
    },
    {
        id: 7,
        name: 'Biology Olympiad Prelims',
        category: 'NATIONAL',
        categoryColor: 'cat-national',
        difficulty: 'Advanced',
        participants: '0',
        duration: '60m',
        status: 'ARCHIVED',
        schedule: '10 Nov',
        scheduleIcon: 'cal',
    },
];

const statusMeta = {
    PUBLISHED: { cls: 'status-published', label: 'PUBLISHED' },
    DRAFT: { cls: 'status-draft', label: 'DRAFT' },
    COMPLETED: { cls: 'status-completed', label: 'COMPLETED' },
    ARCHIVED: { cls: 'status-archived', label: 'ARCHIVED' },
};

const AdminAssessmentsScreen = () => {
    const [activeTab, setActiveTab] = useState('assessments');
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
        if (tabId === 'dashboard') window.location.href = '/admin/dashboard#admin-dashboard';
        if (tabId === 'students') window.location.href = '/admin/students#admin-students';
        if (tabId === 'verifications') window.location.href = '/admin/verifications#admin-verifications';
    };

    const filtered = assessments.filter((a) => {
        const matchSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.difficulty.toLowerCase().includes(searchQuery.toLowerCase());

        if (activeFilter === 'all') return matchSearch;
        if (activeFilter === 'draft') return matchSearch && a.status === 'DRAFT';
        if (activeFilter === 'published') return matchSearch && a.status === 'PUBLISHED';
        if (activeFilter === 'completed') return matchSearch && a.status === 'COMPLETED';
        if (activeFilter === 'archived') return matchSearch && a.status === 'ARCHIVED';
        return matchSearch;
    });

    return (
        <div className="adm-assess-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="adm-assess-main">

                {/* TOPBAR */}
                <header className="adm-assess-topbar">
                    <div className="adm-assess-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input className="adm-assess-search-input" placeholder="Search students, assessments, sponsors, IDs..." />
                        <span className="adm-assess-kbd">⌘K</span>
                    </div>
                    <div className="adm-assess-topbar-right">
                        <div className="adm-assess-sys-status">
                            <span className="adm-assess-green-dot" />
                            All systems operational
                        </div>
                        <button className="adm-assess-impersonate-btn">⚡ Impersonate</button>
                        <div className="adm-assess-notif-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="adm-assess-notif-dot" />
                        </div>
                    </div>
                </header>

                {/* BREADCRUMB */}
                <div className="adm-assess-breadcrumb">
                    <span className="adm-assess-bc-link" onClick={() => window.location.href = '/admin/dashboard#admin-dashboard'}>Admin</span>
                    <span className="adm-assess-bc-sep">/</span>
                    <span className="adm-assess-bc-current">Assessments</span>
                </div>

                {/* PAGE HEADER */}
                <div className="adm-assess-page-header">
                    <div>
                        <h1 className="adm-assess-page-title">Assessments</h1>
                        <p className="adm-assess-page-sub">62 active &nbsp;·&nbsp; 8 drafts &nbsp;·&nbsp; 128 completed all-time</p>
                    </div>
                    <button className="adm-assess-create-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginRight: 6 }}>
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Create assessment
                    </button>
                </div>

                {/* TABLE CARD */}
                <div className="adm-assess-table-card">

                    {/* FILTER ROW */}
                    <div className="adm-assess-filter-row">
                        <div className="adm-assess-search-inner">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                className="adm-assess-inner-search"
                                placeholder="Search assessments..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="adm-assess-filter-tabs">
                            {[
                                { key: 'all', label: 'All', count: 11 },
                                { key: 'draft', label: 'Draft', count: 4 },
                                { key: 'published', label: 'Published', count: 41 },
                                { key: 'completed', label: 'Completed', count: 128 },
                                { key: 'archived', label: 'Archived', count: 14 },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    className={`adm-assess-tab-chip ${activeFilter === tab.key ? 'active' : ''}`}
                                    onClick={() => setActiveFilter(tab.key)}
                                >
                                    {tab.label} <span className="adm-assess-chip-count">{tab.count}</span>
                                </button>
                            ))}

                            <button className="adm-assess-category-btn">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                                </svg>
                                Category
                            </button>
                        </div>
                    </div>

                    {/* TABLE */}
                    <table className="adm-assess-table">
                        <thead>
                            <tr>
                                <th>ASSESSMENT</th>
                                <th>CATEGORY</th>
                                <th>DIFFICULTY</th>
                                <th>PARTICIPANTS</th>
                                <th>DURATION</th>
                                <th>STATUS</th>
                                <th>SCHEDULE</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((a) => (
                                <tr key={a.id} className="adm-assess-row">
                                    <td className="adm-assess-name-cell">
                                        <div className="adm-assess-name">{a.name}</div>
                                    </td>
                                    <td>
                                        <span className={`adm-cat-badge ${a.categoryColor}`}>{a.category}</span>
                                    </td>
                                    <td className="adm-assess-diff">{a.difficulty}</td>
                                    <td>
                                        <div className="adm-assess-participants">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                                <circle cx="9" cy="7" r="4" />
                                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                            </svg>
                                            <span>{a.participants}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="adm-assess-duration">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <polyline points="12 6 12 12 16 14" />
                                            </svg>
                                            <span>{a.duration}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`adm-status-badge ${statusMeta[a.status].cls}`}>
                                            {statusMeta[a.status].label}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="adm-assess-schedule">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                                <line x1="16" y1="2" x2="16" y2="6" />
                                                <line x1="8" y1="2" x2="8" y2="6" />
                                                <line x1="3" y1="10" x2="21" y2="10" />
                                            </svg>
                                            <span>{a.schedule}</span>
                                        </div>
                                    </td>
                                    <td>
                                        <div className="adm-assess-row-actions">
                                            <button className="adm-assess-icon-btn" title="Duplicate">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <rect x="9" y="9" width="13" height="13" rx="2" />
                                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                                </svg>
                                            </button>
                                            <button className="adm-assess-icon-btn danger" title="Delete">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                    <path d="M10 11v6M14 11v6" />
                                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                                </svg>
                                            </button>
                                            <button className="adm-assess-dots-btn" title="More">···</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* FOOTER */}
                    <div className="adm-assess-table-footer">
                        <span className="adm-assess-footer-text">Showing 1–{filtered.length} of {assessments.length}</span>
                        <div className="adm-assess-pagination">
                            <button className="adm-assess-page-btn" disabled>Prev</button>
                            <button className="adm-assess-page-btn active">1</button>
                            <button className="adm-assess-page-btn">2</button>
                            <button className="adm-assess-page-btn">3</button>
                            <button className="adm-assess-page-btn">Next</button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminAssessmentsScreen;
