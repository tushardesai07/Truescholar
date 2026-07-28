import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminCertificatesScreen.css';

/* ── Data ─────────────────────────────────────────────────── */
const recentCerts = [
    { id: 1, initials: 'AM', bg: '#3b82f6', name: 'Aarav Mehta',    cert: 'Excellence · Rank #847', assessment: 'Physics R2',    status: 'ISSUED'  },
    { id: 2, initials: 'RI', bg: '#f59e0b', name: 'Rhea Iyer',      cert: 'Gold · Rank #12',       assessment: 'Physics R2',    status: 'ISSUED'  },
    { id: 3, initials: 'AS', bg: '#8b5cf6', name: 'Ananya Sharma',  cert: 'Merit · Rank #1204',    assessment: 'Physics R2',    status: 'QUEUED'  },
    { id: 4, initials: 'AR', bg: '#dc2626', name: 'Aditya Rao',     cert: 'Gold · Rank #84',       assessment: 'Physics R2',    status: 'APPROVE' },
    { id: 5, initials: 'DP', bg: '#ef4444', name: 'Diya Patel',     cert: 'Excellence · Rank #342',assessment: 'Maths Sprint',  status: 'ISSUED'  },
];

const statusClass = (s) => {
    if (s === 'ISSUED')  return 'cert-status issued';
    if (s === 'QUEUED')  return 'cert-status queued';
    if (s === 'APPROVE') return 'cert-status approve';
    return 'cert-status';
};

/* ── QR placeholder SVG ───────────────────────────────────── */
const QRIcon = () => (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2"  y="2"  width="10" height="10" rx="1.5" fill="#1e293b"/>
        <rect x="4"  y="4"  width="6"  height="6"  rx="0.5" fill="#f6f8fa"/>
        <rect x="5"  y="5"  width="4"  height="4"  fill="#1e293b"/>
        <rect x="16" y="2"  width="10" height="10" rx="1.5" fill="#1e293b"/>
        <rect x="18" y="4"  width="6"  height="6"  rx="0.5" fill="#f6f8fa"/>
        <rect x="19" y="5"  width="4"  height="4"  fill="#1e293b"/>
        <rect x="2"  y="16" width="10" height="10" rx="1.5" fill="#1e293b"/>
        <rect x="4"  y="18" width="6"  height="6"  rx="0.5" fill="#f6f8fa"/>
        <rect x="5"  y="19" width="4"  height="4"  fill="#1e293b"/>
        <rect x="16" y="16" width="3"  height="3"  fill="#1e293b"/>
        <rect x="21" y="16" width="3"  height="3"  fill="#1e293b"/>
        <rect x="16" y="21" width="3"  height="3"  fill="#1e293b"/>
        <rect x="21" y="21" width="3"  height="3"  fill="#1e293b"/>
        <rect x="13" y="2"  width="2"  height="2"  fill="#1e293b"/>
        <rect x="13" y="6"  width="2"  height="2"  fill="#1e293b"/>
        <rect x="13" y="10" width="2"  height="2"  fill="#1e293b"/>
        <rect x="2"  y="13" width="2"  height="2"  fill="#1e293b"/>
        <rect x="6"  y="13" width="2"  height="2"  fill="#1e293b"/>
        <rect x="10" y="13" width="2"  height="2"  fill="#1e293b"/>
    </svg>
);

/* ── Certificate Card Preview ─────────────────────────────── */
const CertificateCard = ({ student }) => (
    <div className="cert-preview-card">
        {/* Orange decorative top bar */}
        <div className="cert-card-topbar" />

        <div className="cert-card-body">
            <div className="cert-brand">TRUE SCHOLAR AI</div>
            <div className="cert-divider-line" />
            <div className="cert-type">Certificate of Excellence</div>
            <div className="cert-awarded-text">This is proudly awarded to</div>
            <div className="cert-recipient">{student.name}</div>
            <div className="cert-desc">
                for achieving <strong>National Rank {student.rank}</strong>
            </div>
            <div className="cert-sub">
                in {student.subject} · Round 2 · 2026
            </div>
            <div className="cert-footer-row">
                <div className="cert-id">ID: TSA-CERT-029041</div>
                <div className="cert-qr-thumb">
                    <QRIcon />
                </div>
            </div>
        </div>
    </div>
);

/* ── Main Component ───────────────────────────────────────── */
const AdminCertificatesScreen = () => {
    const [activeTab, setActiveTab]       = useState('certificates');
    const [searchQuery, setSearchQuery]   = useState('');
    const [autoIssue, setAutoIssue]       = useState(true);
    const [previewStudent]                = useState({
        name: 'Aarav Mehta',
        rank: '#847',
        subject: 'Physics Olympiad',
    });

    const handleSelectSidebarTab = (tabId) => {
        setActiveTab(tabId);
    };

    return (
        <div className="certmgr-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="certmgr-main">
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
                <div className="certmgr-breadcrumb">
                    <span>Admin</span>
                    <span className="certmgr-bc-sep">›</span>
                    <span className="certmgr-bc-active">Certificates</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="certmgr-page-header">
                    <div>
                        <h1 className="certmgr-page-title">Certificate Management</h1>
                        <p className="certmgr-page-sub">47,829 issued · 1,204 pending approval · verified via QR</p>
                    </div>
                    <div className="certmgr-header-btns">
                        <button type="button" className="certmgr-bulk-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Bulk download
                        </button>
                        <button type="button" className="certmgr-generate-btn">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                            </svg>
                            Bulk generate
                        </button>
                    </div>
                </div>

                {/* ── STAT CARDS ── */}
                <div className="certmgr-stats-row">
                    <div className="certmgr-stat-card">
                        <div className="certmgr-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88"/></svg>
                            Total Issued
                        </div>
                        <div className="certmgr-stat-value">47,829</div>
                        <div className="certmgr-stat-delta green">+1,204 this week</div>
                    </div>

                    <div className="certmgr-stat-card">
                        <div className="certmgr-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                            Pending Approval
                        </div>
                        <div className="certmgr-stat-value">84</div>
                        <div className="certmgr-stat-delta red">-12</div>
                    </div>

                    <div className="certmgr-stat-card">
                        <div className="certmgr-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><rect x="16" y="16" width="5" height="5"/></svg>
                            QR Verified
                        </div>
                        <div className="certmgr-stat-value">12,420</div>
                        <div className="certmgr-stat-delta green">+6% scans this month</div>
                    </div>

                    <div className="certmgr-stat-card">
                        <div className="certmgr-stat-label">
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6L12 13L2 6"/></svg>
                            Emailed
                        </div>
                        <div className="certmgr-stat-value">46,204</div>
                        <div className="certmgr-stat-delta neutral">98% delivery</div>
                    </div>
                </div>

                {/* ── BODY: PREVIEW + RECENT TABLE ── */}
                <div className="certmgr-body">
                    {/* LEFT: Certificate Preview */}
                    <section className="certmgr-preview-section">
                        <div className="certmgr-section-title">Certificate preview</div>
                        <CertificateCard student={previewStudent} />
                        <div className="certmgr-preview-actions">
                            <button type="button" className="certmgr-pdf-btn">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                                    <polyline points="7 10 12 15 17 10"/>
                                    <line x1="12" y1="15" x2="12" y2="3"/>
                                </svg>
                                PDF
                            </button>
                            <button type="button" className="certmgr-email-btn">
                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                                    <path d="M22 6L12 13L2 6"/>
                                </svg>
                                Email student
                            </button>
                        </div>
                    </section>

                    {/* RIGHT: Recent Generations */}
                    <section className="certmgr-recent-section">
                        <div className="certmgr-recent-header">
                            <div className="certmgr-section-title">Recent generations</div>
                            <label className="certmgr-toggle-label">
                                <div
                                    className={`certmgr-toggle ${autoIssue ? 'on' : ''}`}
                                    onClick={() => setAutoIssue(!autoIssue)}
                                >
                                    <div className="certmgr-toggle-knob" />
                                </div>
                                <span className="certmgr-toggle-text">Auto-issue on</span>
                            </label>
                        </div>

                        <div className="certmgr-table-wrapper">
                            <table className="certmgr-table">
                                <thead>
                                    <tr>
                                        <th>Student</th>
                                        <th>Certificate</th>
                                        <th>Assessment</th>
                                        <th>QR</th>
                                        <th>Status</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentCerts.map((row) => (
                                        <tr key={row.id}>
                                            <td>
                                                <div className="certmgr-student-cell">
                                                    <div className="certmgr-avatar" style={{ background: row.bg }}>{row.initials}</div>
                                                    <span className="certmgr-student-name">{row.name}</span>
                                                </div>
                                            </td>
                                            <td className="certmgr-cert-type">{row.cert}</td>
                                            <td className="certmgr-assessment">{row.assessment}</td>
                                            <td>
                                                <div className="certmgr-qr-cell">
                                                    <QRIcon />
                                                </div>
                                            </td>
                                            <td>
                                                <span className={statusClass(row.status)}>{row.status}</span>
                                            </td>
                                            <td>
                                                <div className="certmgr-row-actions">
                                                    <button type="button" className="certmgr-row-icon" title="Download">
                                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                                                            <polyline points="7 10 12 15 17 10"/>
                                                            <line x1="12" y1="15" x2="12" y2="3"/>
                                                        </svg>
                                                    </button>
                                                    <button type="button" className="certmgr-row-icon" title="Resend">
                                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                            <polyline points="1 4 1 10 7 10"/>
                                                            <path d="M3.51 15a9 9 0 1 0 .49-3.5"/>
                                                        </svg>
                                                    </button>
                                                </div>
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

export default AdminCertificatesScreen;
