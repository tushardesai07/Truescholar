import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminScholarshipsScreen.css';

/* ── Static data ─────────────────────────────────────────── */
const campaigns = [
    {
        id: 1,
        name: 'Gold Scholar 2026',
        sponsor: 'TechCorp Foundation',
        winners: 620,
        disbursed: 3.2,
        total: 9,
        color: '#f59e0b',
    },
    {
        id: 2,
        name: 'Silver Scholar Q1',
        sponsor: 'InfraBuild CSR',
        winners: 1204,
        disbursed: 3.4,
        total: 4,
        color: '#94a3b8',
    },
    {
        id: 3,
        name: 'STEM Girls Rising',
        sponsor: 'PharmGrow',
        winners: 400,
        disbursed: 2.4,
        total: 3,
        color: '#a855f7',
    },
    {
        id: 4,
        name: 'Rural Merit 2026',
        sponsor: 'AgriBank',
        winners: 320,
        disbursed: 1.6,
        total: 2.5,
        color: '#22c55e',
    },
];

const winners = [
    { id: 1, initials: 'RI', bg: '#f59e0b', name: 'Rhea Iyer',    rank: '#12',   verification: 'VERIFIED', amount: '₹50,000', sponsor: 'TechCorp',   status: 'APPROVED' },
    { id: 2, initials: 'AR', bg: '#dc2626', name: 'Aditya Rao',   rank: '#54',   verification: 'VERIFIED', amount: '₹50,000', sponsor: 'TechCorp',   status: 'PENDING'  },
    { id: 3, initials: 'AM', bg: '#3b82f6', name: 'Aarav Mehta',  rank: '#847',  verification: 'VERIFIED', amount: '₹25,000', sponsor: 'InfraBuild', status: 'PENDING'  },
    { id: 4, initials: 'DP', bg: '#ef4444', name: 'Diya Patel',   rank: '#342',  verification: 'VERIFIED', amount: '₹25,000', sponsor: 'TechCorp',   status: 'PAID'     },
    { id: 5, initials: 'MN', bg: '#b45309', name: 'Meera Nair',   rank: '#2184', verification: 'REVIEW',   amount: '₹10,000', sponsor: 'PharmGrow',  status: 'ON HOLD'  },
];

/* ── Helpers ─────────────────────────────────────────────── */
const statusClass = (s) => {
    if (s === 'APPROVED') return 'sch-status approved';
    if (s === 'PENDING')  return 'sch-status pending';
    if (s === 'PAID')     return 'sch-status paid';
    if (s === 'ON HOLD')  return 'sch-status onhold';
    return 'sch-status';
};
const verifClass = (v) => {
    if (v === 'VERIFIED') return 'sch-verif verified';
    if (v === 'REVIEW')   return 'sch-verif review';
    return 'sch-verif';
};

/* ── Component ───────────────────────────────────────────── */
const AdminScholarshipsScreen = () => {
    const [activeTab, setActiveTab]     = useState('scholarships');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCampaign, setSelectedCampaign] = useState(campaigns[0]);

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <div className="sch-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="sch-main">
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
                            <span className="cmd-status-green-dot"></span>
                            All systems operational
                        </div>
                        <button type="button" className="cmd-impersonate-btn">⚡ Impersonate</button>
                        <div className="cmd-icon-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="cmd-notif-dot"></span>
                        </div>
                    </div>
                </header>

                {/* ── BREADCRUMB ── */}
                <div className="sch-breadcrumb">
                    <span>Admin</span>
                    <span className="sch-bc-sep">›</span>
                    <span className="sch-bc-active">Scholarships</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="sch-page-header">
                    <div>
                        <h1 className="sch-page-title">Scholarship Management</h1>
                        <p className="sch-page-sub">₹14.2 Cr disbursed · 4 active campaigns · 84 awaiting approval</p>
                    </div>
                    <button type="button" className="sch-new-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        New campaign
                    </button>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="sch-stats-row">
                    <div className="sch-stat-card">
                        <div className="sch-stat-icon orange">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                            </svg>
                        </div>
                        <div>
                            <div className="sch-stat-label">Total Disbursed</div>
                            <div className="sch-stat-value">₹14.2 Cr</div>
                            <div className="sch-stat-sub green">+8% Q1 2026</div>
                        </div>
                    </div>

                    <div className="sch-stat-card">
                        <div className="sch-stat-icon amber">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                            </svg>
                        </div>
                        <div>
                            <div className="sch-stat-label">Pending Approval</div>
                            <div className="sch-stat-value">84</div>
                            <div className="sch-stat-sub amber">+42 students</div>
                        </div>
                    </div>

                    <div className="sch-stat-card">
                        <div className="sch-stat-icon green">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                        </div>
                        <div>
                            <div className="sch-stat-label">Approved This Month</div>
                            <div className="sch-stat-value">1,204</div>
                            <div className="sch-stat-sub green">+18% vs last</div>
                        </div>
                    </div>

                    <div className="sch-stat-card">
                        <div className="sch-stat-icon blue">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            </svg>
                        </div>
                        <div>
                            <div className="sch-stat-label">Sponsor Pipeline</div>
                            <div className="sch-stat-value">₹8.6 Cr</div>
                            <div className="sch-stat-sub green">+₹3.1 Cr Q1 forecast</div>
                        </div>
                    </div>
                </div>

                {/* ── BODY: CAMPAIGNS + WINNER TABLE ── */}
                <div className="sch-body">
                    {/* LEFT: Active Campaigns */}
                    <section className="sch-campaigns-panel">
                        <div className="sch-panel-title">Active Campaigns</div>

                        {campaigns.map((c) => {
                            const pct = Math.min(100, Math.round((c.disbursed / c.total) * 100));
                            return (
                                <div
                                    key={c.id}
                                    className={`sch-campaign-card ${selectedCampaign.id === c.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedCampaign(c)}
                                >
                                    <div className="sch-campaign-row1">
                                        <div>
                                            <div className="sch-campaign-name">{c.name}</div>
                                            <div className="sch-campaign-sponsor">by {c.sponsor}</div>
                                        </div>
                                        <div className="sch-campaign-winners">{c.winners.toLocaleString()} winners</div>
                                    </div>
                                    <div className="sch-campaign-row2">
                                        <span className="sch-campaign-amt">₹{c.disbursed} Cr</span>
                                        <span className="sch-campaign-of">of ₹{c.total} Cr</span>
                                    </div>
                                    <div className="sch-progress-track">
                                        <div
                                            className="sch-progress-fill"
                                            style={{ width: `${pct}%`, background: c.color }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </section>

                    {/* RIGHT: Winner Selection */}
                    <section className="sch-winners-panel">
                        <div className="sch-winners-header">
                            <div className="sch-winners-title">
                                Winner selection — <span>{selectedCampaign.name}</span>
                            </div>
                            <div className="sch-winners-actions">
                                <button type="button" className="sch-reject-btn">Reject</button>
                                <button type="button" className="sch-approve-btn">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    Approve payouts
                                </button>
                            </div>
                        </div>

                        <div className="sch-table-wrapper">
                            <table className="sch-table">
                                <thead>
                                    <tr>
                                        <th>Student</th>
                                        <th>Rank</th>
                                        <th>Verification</th>
                                        <th>Amount</th>
                                        <th>Sponsor</th>
                                        <th>Status</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {winners.map((w) => (
                                        <tr key={w.id}>
                                            <td>
                                                <div className="sch-student-cell">
                                                    <div className="sch-avatar" style={{ background: w.bg }}>{w.initials}</div>
                                                    <span className="sch-student-name">{w.name}</span>
                                                </div>
                                            </td>
                                            <td className="sch-rank">{w.rank}</td>
                                            <td><span className={verifClass(w.verification)}>{w.verification}</span></td>
                                            <td className="sch-amount">{w.amount}</td>
                                            <td className="sch-sponsor">{w.sponsor}</td>
                                            <td><span className={statusClass(w.status)}>{w.status}</span></td>
                                            <td>
                                                <button type="button" className="sch-row-menu">···</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default AdminScholarshipsScreen;
