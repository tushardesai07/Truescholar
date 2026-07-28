import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminSponsorsScreen.css';

/* ── Static data ──────────────────────────────────────────── */
const sponsors = [
    { id: 1, name: 'TechCorp Foundation', email: 'aditi@techcorp.com',     tier: 'PLATINUM', campaigns: 4, contributed: '₹4.2 Cr', students: 1204 },
    { id: 2, name: 'InfraBuild CSR',      email: 'csr@infra.com',          tier: 'GOLD',     campaigns: 3, contributed: '₹2.8 Cr', students: 820  },
    { id: 3, name: 'PharmGrow',           email: 'csr@pharmgrow.in',       tier: 'GOLD',     campaigns: 2, contributed: '₹1.6 Cr', students: 480  },
    { id: 4, name: 'AgriBank',            email: 'outreach@agribank.in',   tier: 'SILVER',   campaigns: 2, contributed: '₹1.2 Cr', students: 320  },
    { id: 5, name: 'CodeAcademy India',   email: 'hello@codeacad.in',      tier: 'SILVER',   campaigns: 1, contributed: '₹0.6 Cr', students: 180  },
];

/* Quarter chart bars: [quarter label, height %, value label] */
const quarters = [
    { label: "Q1'25", height: 38,  val: '₹1.8' },
    { label: "Q2'25", height: 50,  val: '₹2.4' },
    { label: "Q3'25", height: 62,  val: '₹3.1' },
    { label: "Q4'25", height: 78,  val: '₹3.8' },
    { label: "Q1'26", height: 100, val: '₹4.9' },
];

const tierClass = (t) => {
    if (t === 'PLATINUM') return 'tier-platinum';
    if (t === 'GOLD')     return 'tier-gold';
    if (t === 'SILVER')   return 'tier-silver';
    return '';
};

/* ── Component ────────────────────────────────────────────── */
const AdminSponsorsScreen = () => {
    const [activeTab, setActiveTab]     = useState('sponsors');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => setActiveTab(tabId);

    const filtered = sponsors.filter(
        (s) =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="spm-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="spm-main">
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
                <div className="spm-breadcrumb">
                    <span>Admin</span>
                    <span className="spm-bc-sep">›</span>
                    <span className="spm-bc-active">Sponsors</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="spm-page-header">
                    <div>
                        <h1 className="spm-page-title">Sponsor Management</h1>
                        <p className="spm-page-sub">18 sponsors · ₹16.2 Cr contributed · 3,204 students supported</p>
                    </div>
                    <button type="button" className="spm-onboard-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Onboard sponsor
                    </button>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="spm-stats-row">
                    <div className="spm-stat-card">
                        <div className="spm-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            Total Sponsors
                        </div>
                        <div className="spm-stat-value">18</div>
                        <div className="spm-stat-delta green">+2 this quarter</div>
                    </div>

                    <div className="spm-stat-card">
                        <div className="spm-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                            Total Contributed
                        </div>
                        <div className="spm-stat-value">₹14.2 Cr</div>
                        <div className="spm-stat-delta green">+₹16 Cr</div>
                    </div>

                    <div className="spm-stat-card">
                        <div className="spm-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
                            Active Campaigns
                        </div>
                        <div className="spm-stat-value">12</div>
                        <div className="spm-stat-delta neutral">across 6 categories</div>
                    </div>

                    <div className="spm-stat-card">
                        <div className="spm-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                            CSR Reports
                        </div>
                        <div className="spm-stat-value">24</div>
                        <div className="spm-stat-delta green">+4 Q1 filed on time</div>
                    </div>
                </div>

                {/* ── BODY: TABLE + CHART ── */}
                <div className="spm-body">
                    {/* LEFT: Sponsor Directory */}
                    <section className="spm-directory">
                        <div className="spm-section-title">Sponsor directory</div>
                        <div className="spm-table-wrapper">
                            <table className="spm-table">
                                <thead>
                                    <tr>
                                        <th>Sponsor</th>
                                        <th>Tier</th>
                                        <th>Campaigns</th>
                                        <th>Contributed</th>
                                        <th>Students</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((s) => (
                                        <tr key={s.id}>
                                            <td>
                                                <div className="spm-sponsor-name">{s.name}</div>
                                                <div className="spm-sponsor-email">{s.email}</div>
                                            </td>
                                            <td>
                                                <span className={`spm-tier ${tierClass(s.tier)}`}>{s.tier}</span>
                                            </td>
                                            <td className="spm-campaigns">{s.campaigns}</td>
                                            <td className="spm-contributed">{s.contributed}</td>
                                            <td className="spm-students">{s.students.toLocaleString()}</td>
                                            <td>
                                                <button type="button" className="spm-row-menu">···</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    {/* RIGHT: Funding by Quarter Chart */}
                    <section className="spm-chart-panel">
                        <div className="spm-section-title">Funding by quarter</div>

                        <div className="spm-chart-area">
                            {quarters.map((q, i) => (
                                <div key={i} className="spm-bar-col">
                                    <div className="spm-bar-track">
                                        <div
                                            className="spm-bar-fill"
                                            style={{ height: `${q.height}%` }}
                                            title={q.val + ' Cr'}
                                        />
                                    </div>
                                    <div className="spm-bar-label">{q.label}</div>
                                </div>
                            ))}
                        </div>

                        <div className="spm-chart-footer">
                            <span className="spm-chart-dot" />
                            <span className="spm-chart-legend">129% YoY growth</span>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default AdminSponsorsScreen;
