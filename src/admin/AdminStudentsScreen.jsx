import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminStudentsScreen.css';

const students = [
    { id: 1, initials: 'AM', avatarBg: '#3b82f6', name: 'Aarav Mehta', email: 'aarav@ex.com', school: 'DPS RK Puram', state: 'DL', verification: 'VERIFIED', rank: '#847', scholarship: 'GOLD' },
    { id: 2, initials: 'AS', avatarBg: '#8b5cf6', name: 'Ananya Sharma', email: 'ananya@ex.com', school: 'La Martiniere', state: 'WB', verification: 'VERIFIED', rank: '#1,284', scholarship: 'SILVER' },
    { id: 3, initials: 'KV', avatarBg: '#64748b', name: 'Kabir Verma', email: 'kabir@ex.com', school: 'Modern Public', state: 'UP', verification: 'FLAGGED', rank: '#2,842', scholarship: '' },
    { id: 4, initials: 'RI', avatarBg: '#f59e0b', name: 'Rhea Iyer', email: 'rhea@ex.com', school: 'PSBB Chennai', state: 'TN', verification: 'VERIFIED', rank: '#12', scholarship: 'GOLD' },
    { id: 5, initials: 'VS', avatarBg: '#22c55e', name: 'Vihaan Singh', email: 'vihaan@ex.com', school: 'Army Public School', state: 'PB', verification: 'PENDING', rank: '#5,828', scholarship: '' },
    { id: 6, initials: 'DP', avatarBg: '#ef4444', name: 'Diya Patel', email: 'diya@ex.com', school: 'Delhi Public School', state: 'GJ', verification: 'VERIFIED', rank: '#342', scholarship: 'GOLD' },
    { id: 7, initials: 'AR', avatarBg: '#06b6d4', name: 'Arjun Reddy', email: 'arjun@ex.com', school: 'Chirec International', state: 'TS', verification: 'VERIFIED', rank: '#1,842', scholarship: 'SILVER' },
    { id: 8, initials: 'IK', avatarBg: '#6d28d9', name: 'Isha Kapoor', email: 'isha@ex.com', school: 'Bombay Scottish', state: 'MH', verification: 'PENDING', rank: '#4,218', scholarship: '' },
    { id: 9, initials: 'AR', avatarBg: '#dc2626', name: 'Aditya Rao', email: 'aditya@ex.com', school: 'National Public School', state: 'KA', verification: 'VERIFIED', rank: '#84', scholarship: 'GOLD' },
    { id: 10, initials: 'MN', avatarBg: '#b45309', name: 'Meera Nair', email: 'meera@ex.com', school: 'Kendriya Vidyalaya', state: 'KL', verification: 'VERIFIED', rank: '#2,184', scholarship: 'SILVER' },
];

const AdminStudentsScreen = () => {
    const [activeTab, setActiveTab] = useState('students');
    const [activeFilter, setActiveFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
        if (tabId === 'dashboard') window.location.href = '/admin/dashboard#admin-dashboard';
    };

    const getVerificationClass = (v) => {
        if (v === 'VERIFIED') return 'badge-verified';
        if (v === 'PENDING') return 'badge-pending';
        if (v === 'FLAGGED') return 'badge-flagged';
        return '';
    };

    const getScholarshipClass = (s) => {
        if (s === 'GOLD') return 'sch-gold';
        if (s === 'SILVER') return 'sch-silver';
        if (s === 'BRONZE') return 'sch-bronze';
        return '';
    };

    const filteredStudents = students.filter((s) => {
        const matchSearch =
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.state.toLowerCase().includes(searchQuery.toLowerCase());

        if (activeFilter === 'all') return matchSearch;
        if (activeFilter === 'verified') return matchSearch && s.verification === 'VERIFIED';
        if (activeFilter === 'pending') return matchSearch && s.verification === 'PENDING';
        if (activeFilter === 'flagged') return matchSearch && s.verification === 'FLAGGED';
        return matchSearch;
    });

    return (
        <div className="adm-students-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="adm-students-main">

                {/* TOPBAR */}
                <header className="adm-students-topbar">
                    <div className="adm-stu-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="adm-stu-search-input"
                            placeholder="Search students, assessments, sponsors, IDs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="adm-stu-kbd">⌘K</span>
                    </div>

                    <div className="adm-stu-topbar-right">
                        <div className="adm-stu-sys-status">
                            <span className="adm-stu-green-dot"></span>
                            All systems operational
                        </div>
                        <button type="button" className="adm-stu-impersonate-btn">⚡ Impersonate</button>
                        <div className="adm-stu-icon-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="adm-stu-notif-dot"></span>
                        </div>
                    </div>
                </header>

                {/* BREADCRUMB */}
                <div className="adm-breadcrumb">
                    <span className="bc-link" onClick={() => window.location.href = '/admin/dashboard#admin-dashboard'}>Admin</span>
                    <span className="bc-sep">/</span>
                    <span className="bc-current">Students</span>
                </div>

                {/* PAGE HEADER */}
                <div className="adm-stu-page-header">
                    <div>
                        <h1 className="adm-stu-page-title">Students</h1>
                        <p className="adm-stu-page-sub">128,472 registered &nbsp;·&nbsp; 84,210 verified &nbsp;·&nbsp; 12,847 active this week</p>
                    </div>
                    <div className="adm-stu-header-actions">
                        <button type="button" className="adm-stu-export-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Export CSV
                        </button>
                        <button type="button" className="adm-stu-add-btn">
                            + Add student
                        </button>
                    </div>
                </div>

                {/* STUDENT TABLE CARD */}
                <div className="adm-stu-table-card">

                    {/* FILTER ROW */}
                    <div className="adm-stu-filter-row">
                        <div className="adm-stu-search-inner">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="text"
                                className="adm-stu-inner-search"
                                placeholder="Search by name, email, phone, school, ID..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="adm-stu-filter-tabs">
                            <button
                                className={`adm-stu-filter-chip ${activeFilter === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('all')}
                            >
                                All <span className="chip-count">128k</span>
                            </button>
                            <button
                                className={`adm-stu-filter-chip ${activeFilter === 'verified' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('verified')}
                            >
                                Verified <span className="chip-count">34614</span>
                            </button>
                            <button
                                className={`adm-stu-filter-chip ${activeFilter === 'pending' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('pending')}
                            >
                                Pending <span className="chip-count">41</span>
                            </button>
                            <button
                                className={`adm-stu-filter-chip ${activeFilter === 'flagged' ? 'active' : ''}`}
                                onClick={() => setActiveFilter('flagged')}
                            >
                                Flagged <span className="chip-count">51</span>
                            </button>
                            <button className="adm-stu-filter-chip adv-btn">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                                </svg>
                                Advanced
                            </button>
                        </div>
                    </div>

                    {/* TABLE */}
                    <table className="adm-stu-table">
                        <thead>
                            <tr>
                                <th>STUDENT</th>
                                <th>SCHOOL</th>
                                <th>STATE</th>
                                <th>VERIFICATION</th>
                                <th>RANK</th>
                                <th>SCHOLARSHIP</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStudents.map((s) => (
                                <tr key={s.id} className="adm-stu-row">
                                    <td>
                                        <div className="adm-stu-cell">
                                            <div className="adm-stu-avatar" style={{ background: s.avatarBg }}>{s.initials}</div>
                                            <div>
                                                <div className="adm-stu-name">{s.name}</div>
                                                <div className="adm-stu-email">{s.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="adm-stu-school">{s.school}</td>
                                    <td>
                                        <span className="adm-stu-state-pill">{s.state}</span>
                                    </td>
                                    <td>
                                        <span className={`adm-ver-badge ${getVerificationClass(s.verification)}`}>
                                            {s.verification === 'VERIFIED' && '✓ '}
                                            {s.verification}
                                        </span>
                                    </td>
                                    <td>
                                        <span className="adm-rank-val">⭐ {s.rank}</span>
                                    </td>
                                    <td>
                                        {s.scholarship && (
                                            <span className={`adm-sch-badge ${getScholarshipClass(s.scholarship)}`}>
                                                {s.scholarship}
                                            </span>
                                        )}
                                    </td>
                                    <td>
                                        <button className="adm-stu-dots-btn" title="More actions">···</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* PAGINATION FOOTER */}
                    <div className="adm-stu-table-footer">
                        <span className="adm-stu-footer-text">Showing 1–10 of 128,472</span>
                        <div className="adm-stu-pagination">
                            <button className="adm-page-btn" disabled>Prev</button>
                            <button className="adm-page-btn active">1</button>
                            <button className="adm-page-btn">2</button>
                            <button className="adm-page-btn">3</button>
                            <span className="adm-page-ellipsis">...</span>
                            <button className="adm-page-btn">12847</button>
                            <button className="adm-page-btn">Next</button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminStudentsScreen;
