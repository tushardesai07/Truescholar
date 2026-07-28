import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import './AdminSettingsScreen.css';

/* ── Static Data ──────────────────────────────────────────── */
const settingNav = [
    'Roles & permissions', 'Admin users', 'Notifications', 'Email templates',
    'Scholarship rules', 'Ranking rules', 'Assessment rules', 'Security',
    'API keys', 'Audit logs'
];

const adminUsers = [
    { id: 1, initials: 'RK', bg: '#ff7b00', name: 'Rohan Kapoor', email: 'rohan@truescholar.ai', role: 'SUPER ADMIN', time: 'just now' },
    { id: 2, initials: 'PS', bg: '#f97316', name: 'Priya Suri', email: 'priya@truescholar.ai', role: 'OPS MANAGER', time: '2m ago' },
    { id: 3, initials: 'KB', bg: '#475569', name: 'Kunal Batra', email: 'kunal@truescholar.ai', role: 'ASSESSMENT EDITOR', time: '1h ago' },
    { id: 4, initials: 'NI', bg: '#fcd34d', name: 'Neha Iyer', email: 'neha@truescholar.ai', role: 'VERIFICATION REVIEWER', time: '3h ago' },
];

const apiKeys = [
    { id: 1, name: 'Production - Sponsor API', key: 'sk_live_••••••••••••••••••••4a2f', time: '12m ago' },
    { id: 2, name: 'School integrations', key: 'sk_live_••••••••••••••••••••8c1e', time: '2h ago' },
    { id: 3, name: 'Analytics ingest', key: 'sk_live_••••••••••••••••••••3d92', time: '1d ago' },
];

const auditLogs = [
    { id: 1, user: 'Rohan K.', action: 'Published Physics R2 assessment', time: '2m ago' },
    { id: 2, user: 'Priya S.', action: 'Approved 84 scholarship payouts (₹42L)', time: '12m ago' },
    { id: 3, user: 'Neha I.', action: 'Verified 24 identity submissions', time: '1h ago' },
    { id: 4, user: 'System', action: 'Auto-blocked account TSA-000482', time: '3h ago' },
    { id: 5, user: 'Kunal B.', action: 'Rotated API key sk_live_••••4a2f', time: '5h ago' },
];

/* ── Toggle Component ─────────────────────────────────────── */
const ToggleSwitch = ({ label, defaultChecked = false }) => {
    const [checked, setChecked] = useState(defaultChecked);
    return (
        <div className="set-toggle-row">
            <span className="set-toggle-label">{label}</span>
            <div 
                className={`set-toggle ${checked ? 'active' : ''}`}
                onClick={() => setChecked(!checked)}
            >
                <div className="set-toggle-knob"></div>
            </div>
        </div>
    );
};

/* ── Component ────────────────────────────────────────────── */
const AdminSettingsScreen = () => {
    const [activeTab, setActiveTab] = useState('settings');
    const [activeSetNav, setActiveSetNav] = useState('Roles & permissions');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSelectSidebarTab = (tabId) => setActiveTab(tabId);

    return (
        <div className="set-layout">
            <AdminSidebar activeTab={activeTab} onSelectTab={handleSelectSidebarTab} />

            <main className="set-main">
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
                <div className="set-breadcrumb">
                    <span>Admin</span>
                    <span className="set-bc-sep">›</span>
                    <span className="set-bc-active">Settings</span>
                </div>

                {/* ── PAGE HEADER ── */}
                <div className="set-page-header">
                    <h1 className="set-page-title">System Settings</h1>
                    <p className="set-page-sub">Global platform configuration · roles · rules · security</p>
                </div>

                {/* ── MAIN CONTENT GRID ── */}
                <div className="set-content-grid">
                    
                    {/* Inner Left Nav */}
                    <aside className="set-inner-nav">
                        {settingNav.map(nav => (
                            <div 
                                key={nav}
                                className={`set-nav-item ${activeSetNav === nav ? 'active' : ''}`}
                                onClick={() => setActiveSetNav(nav)}
                            >
                                <svg className="set-nav-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    {nav === 'Roles & permissions' ? <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>
                                    : nav === 'Admin users' ? <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>
                                    : nav === 'Notifications' ? <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>
                                    : nav === 'Email templates' ? <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>
                                    : nav === 'Scholarship rules' ? <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                                    : nav === 'Ranking rules' ? <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                    : nav === 'Assessment rules' ? <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>
                                    : nav === 'Security' ? <><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>
                                    : nav === 'API keys' ? <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
                                    : <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></>}

                                </svg>
                                {nav}
                            </div>
                        ))}
                    </aside>

                    {/* Right Panels */}
                    <div className="set-panels-col">
                        
                        {/* Admin Users */}
                        <section className="set-panel">
                            <div className="set-panel-top">
                                <div>
                                    <h2 className="set-panel-title">Admin users</h2>
                                    <p className="set-panel-desc">7 total · manage access to the admin portal.</p>
                                </div>
                                <button type="button" className="set-btn-orange">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                    Invite admin
                                </button>
                            </div>
                            <div className="set-list">
                                {adminUsers.map(u => (
                                    <div className="set-list-row" key={u.id}>
                                        <div className="set-avatar" style={{background: u.bg}}>{u.initials}</div>
                                        <div className="set-info">
                                            <div className="set-name">{u.name}</div>
                                            <div className="set-sub">{u.email}</div>
                                        </div>
                                        <div className="set-role">{u.role}</div>
                                        <div className="set-time">{u.time}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Ranking Rules */}
                        <section className="set-panel">
                            <div className="set-panel-top">
                                <h2 className="set-panel-title">Ranking rules</h2>
                            </div>
                            <div className="set-form-grid">
                                <div className="set-form-group">
                                    <label>Primary metric</label>
                                    <input type="text" className="set-input" defaultValue="" />
                                </div>
                                <div className="set-form-group">
                                    <label>Tie-break order</label>
                                    <input type="text" className="set-input" defaultValue="" />
                                </div>
                                <div className="set-form-group">
                                    <label>Minimum questions attempted</label>
                                    <input type="text" className="set-input" defaultValue="60" />
                                </div>
                                <div className="set-form-group">
                                    <label>Cutoff percentile for badges</label>
                                    <input type="text" className="set-input" defaultValue="90" />
                                </div>
                            </div>
                        </section>

                        {/* API Keys */}
                        <section className="set-panel">
                            <div className="set-panel-top">
                                <div>
                                    <h2 className="set-panel-title">API keys</h2>
                                    <p className="set-panel-desc">Rotate periodically. Never share publicly.</p>
                                </div>
                                <button type="button" className="set-btn-dark">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                                    New key
                                </button>
                            </div>
                            <div className="set-list">
                                {apiKeys.map(k => (
                                    <div className="set-list-row" key={k.id}>
                                        <div className="set-key-icon">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>
                                        </div>
                                        <div className="set-info">
                                            <div className="set-name">{k.name}</div>
                                            <div className="set-sub font-mono">{k.key}</div>
                                        </div>
                                        <div className="set-time">{k.time}</div>
                                        <div className="set-actions">
                                            <button type="button" className="set-icon-btn">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                            </button>
                                            <button type="button" className="set-icon-btn">
                                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Security */}
                        <section className="set-panel">
                            <div className="set-panel-top">
                                <h2 className="set-panel-title">Security</h2>
                            </div>
                            <div className="set-toggle-list">
                                <ToggleSwitch label="Enforce 2FA for all admins" defaultChecked={true} />
                                <ToggleSwitch label="Require SSO for staff logins" defaultChecked={true} />
                                <ToggleSwitch label="Session timeout after 30 min idle" defaultChecked={true} />
                                <ToggleSwitch label="IP allowlist enforcement" defaultChecked={false} />
                                <ToggleSwitch label="Auto-lock account after 5 failed attempts" defaultChecked={true} />
                            </div>
                        </section>

                        {/* Audit Logs */}
                        <section className="set-panel">
                            <div className="set-panel-top">
                                <h2 className="set-panel-title">Audit logs</h2>
                                <span className="set-logs-sub">Last 24h - 128 events</span>
                            </div>
                            <div className="set-logs-list">
                                {auditLogs.map(l => (
                                    <div className="set-log-row" key={l.id}>
                                        <div className="set-log-user">{l.user}</div>
                                        <div className="set-log-action">{l.action}</div>
                                        <div className="set-log-time">{l.time}</div>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>
                </div>

            </main>
        </div>
    );
};

export default AdminSettingsScreen;
