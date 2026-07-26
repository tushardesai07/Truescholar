import React, { useState, useEffect } from 'react';
import StudentSidebar from '../components/StudentSidebar';
import './SettingsScreen.css';

const SettingsScreen = ({ initialTab = 'account' }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeSubTab, setActiveSubTab] = useState(initialTab);

    useEffect(() => {
        if (window.location.hash.includes('notification')) {
            setActiveSubTab('notifications');
        } else if (window.location.hash.includes('security')) {
            setActiveSubTab('security');
        } else if (window.location.hash.includes('payout')) {
            setActiveSubTab('payouts');
        } else if (window.location.hash.includes('preference')) {
            setActiveSubTab('preferences');
        }
    }, []);

    // Account Form state
    const [formData, setFormData] = useState({
        fullName: 'Aarav Mehta',
        handle: 'aarav',
        email: 'aarav@dpsrkp.edu.in',
        phone: '+91 98*** **432',
        school: 'DPS RK Puram',
        city: 'New Delhi'
    });

    // Notification Toggles state
    const [notifToggles, setNotifToggles] = useState({
        newAssessment: true,
        rankChanges: true,
        scholarshipShortlist: true,
        certificateIssued: true,
        weeklyDigest: false,
        productUpdates: false
    });

    const handleSelectSidebarTab = (tabId) => {
        if (tabId === 'dashboard') window.location.hash = '#dashboard';
        if (tabId === 'assessments') window.location.hash = '#assessments';
        if (tabId === 'results') window.location.hash = '#results';
        if (tabId === 'leaderboard') window.location.hash = '#leaderboard';
        if (tabId === 'scholarships') window.location.hash = '#scholarships';
        if (tabId === 'certificates') window.location.hash = '#certificates';
        if (tabId === 'achievements') window.location.hash = '#achievements';
        if (tabId === 'notifications') window.location.hash = '#notifications';
        if (tabId === 'profile') window.location.hash = '#profile';
        if (tabId === 'settings') window.location.hash = '#settings';
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleToggleChange = (key) => {
        setNotifToggles((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const handleSaveChanges = (e) => {
        e.preventDefault();
        alert("Settings saved successfully!");
    };

    const handleSignOut = () => {
        if (window.confirm("Are you sure you want to sign out?")) {
            window.location.hash = '#login';
        }
    };

    const handleExportData = () => {
        alert("Preparing your data archive JSON... Download link will be sent to your email.");
    };

    const handleDeleteAccount = () => {
        if (window.confirm("WARNING: Are you sure you want to delete your account? This action cannot be undone.")) {
            alert("Confirmation email sent. Please check your inbox to finalize account deletion.");
        }
    };

    return (
        <div className="st-layout">
            <StudentSidebar activeTab="settings" onSelectTab={handleSelectSidebarTab} />

            <main className="st-main-content">
                {/* TOPBAR */}
                <header className="st-topbar">
                    <div className="st-search-box">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <input
                            type="text"
                            className="st-search-input"
                            placeholder="Search assessments, ranks, scholars..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <span className="st-search-kbd">⌘K</span>
                    </div>

                    <div className="st-topbar-right">
                        <div className="st-live-badge">
                            <span className="st-live-dot"></span>
                            Mock Olympiad live
                        </div>

                        <div className="st-topbar-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="2">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            <span className="st-notif-unread-dot"></span>
                        </div>

                        <div className="st-user-profile-pill">
                            <div className="st-avatar">A</div>
                            <div className="st-user-info">
                                <span className="st-user-name">Aarav Mehta</span>
                                <span className="st-user-rank">Rank 847 &middot; National</span>
                            </div>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <polyline points="6 9 12 15 18 9" />
                            </svg>
                        </div>
                    </div>
                </header>

                {/* PAGE HEADER */}
                <div className="st-header-row">
                    <div>
                        <h1 className="st-page-title">Settings</h1>
                        <p className="st-page-desc">Account, security, notifications, and payouts &mdash; all in one place.</p>
                    </div>
                </div>

                {/* 2-COLUMN SETTINGS BODY */}
                <div className="st-grid-container">
                    
                    {/* LEFT SUB-NAVIGATION MENU CARD */}
                    <div className="st-subnav-card">
                        <div className="st-subnav-menu">
                            <button
                                type="button"
                                className={`st-subnav-item ${activeSubTab === 'account' ? 'active' : ''}`}
                                onClick={() => setActiveSubTab('account')}
                            >
                                <div className="st-subnav-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 10 }}>
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                    Account
                                </div>
                                <span className="st-chevron">&rsaquo;</span>
                            </button>

                            <button
                                type="button"
                                className={`st-subnav-item ${activeSubTab === 'notifications' ? 'active' : ''}`}
                                onClick={() => setActiveSubTab('notifications')}
                            >
                                <div className="st-subnav-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 10 }}>
                                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                    </svg>
                                    Notifications
                                </div>
                                <span className="st-chevron">&rsaquo;</span>
                            </button>

                            <button
                                type="button"
                                className={`st-subnav-item ${activeSubTab === 'security' ? 'active' : ''}`}
                                onClick={() => setActiveSubTab('security')}
                            >
                                <div className="st-subnav-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 10 }}>
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                    Security
                                </div>
                                <span className="st-chevron">&rsaquo;</span>
                            </button>

                            <button
                                type="button"
                                className={`st-subnav-item ${activeSubTab === 'payouts' ? 'active' : ''}`}
                                onClick={() => setActiveSubTab('payouts')}
                            >
                                <div className="st-subnav-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 10 }}>
                                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                                        <line x1="1" y1="10" x2="23" y2="10" />
                                    </svg>
                                    Payouts
                                </div>
                                <span className="st-chevron">&rsaquo;</span>
                            </button>

                            <button
                                type="button"
                                className={`st-subnav-item ${activeSubTab === 'preferences' ? 'active' : ''}`}
                                onClick={() => setActiveSubTab('preferences')}
                            >
                                <div className="st-subnav-left">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 10 }}>
                                        <circle cx="12" cy="12" r="3" />
                                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                                    </svg>
                                    Preferences
                                </div>
                                <span className="st-chevron">&rsaquo;</span>
                            </button>

                            <div className="st-subnav-divider"></div>

                            <button type="button" className="st-signout-btn" onClick={handleSignOut}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" style={{ marginRight: 10 }}>
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                Sign out
                            </button>
                        </div>
                    </div>

                    {/* RIGHT SETTINGS PANEL */}
                    <div className="st-panel-col">
                        
                        {/* TAB 1: ACCOUNT PANEL */}
                        {activeSubTab === 'account' && (
                            <>
                                <form className="st-card" onSubmit={handleSaveChanges}>
                                    <h2 className="st-panel-title">Personal information</h2>
                                    <p className="st-panel-desc">This shows on your public scholar profile.</p>

                                    <div className="st-form-grid">
                                        
                                        {/* Full Name */}
                                        <div className="st-field-group">
                                            <label className="st-field-label">Full name</label>
                                            <input
                                                type="text"
                                                name="fullName"
                                                className="st-input"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
                                            />
                                        </div>

                                        {/* Public Handle */}
                                        <div className="st-field-group">
                                            <label className="st-field-label">Public handle</label>
                                            <input
                                                type="text"
                                                name="handle"
                                                className="st-input"
                                                value={formData.handle}
                                                onChange={handleInputChange}
                                            />
                                            <span className="st-field-helper">truescholar.ai/{formData.handle}</span>
                                        </div>

                                        {/* Email */}
                                        <div className="st-field-group">
                                            <label className="st-field-label">Email</label>
                                            <div className="st-input-with-icon">
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" className="st-field-icon">
                                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                    <polyline points="22,6 12,13 2,6" />
                                                </svg>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    className="st-input padded"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div className="st-field-group">
                                            <label className="st-field-label">Phone</label>
                                            <div className="st-input-with-icon">
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" className="st-field-icon">
                                                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                                                    <line x1="12" y1="18" x2="12.01" y2="18" />
                                                </svg>
                                                <input
                                                    type="text"
                                                    name="phone"
                                                    className="st-input padded"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                        </div>

                                        {/* School */}
                                        <div className="st-field-group">
                                            <label className="st-field-label">School</label>
                                            <input
                                                type="text"
                                                name="school"
                                                className="st-input"
                                                value={formData.school}
                                                onChange={handleInputChange}
                                            />
                                        </div>

                                        {/* City */}
                                        <div className="st-field-group">
                                            <label className="st-field-label">City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                className="st-input"
                                                value={formData.city}
                                                onChange={handleInputChange}
                                            />
                                        </div>

                                    </div>

                                    {/* Action Buttons */}
                                    <div className="st-form-actions">
                                        <button type="button" className="st-cancel-btn" onClick={() => window.location.hash = '#dashboard'}>
                                            Cancel
                                        </button>
                                        <button type="submit" className="st-save-btn">
                                            💾 Save changes
                                        </button>
                                    </div>
                                </form>

                                {/* DANGER ZONE CARD */}
                                <div className="st-card st-danger-card">
                                    <h2 className="st-danger-title">Danger zone</h2>
                                    <p className="st-danger-desc">Irreversible actions. Certificates remain verifiable even after deletion.</p>

                                    <div className="st-danger-list">
                                        <div className="st-danger-row">
                                            <div>
                                                <h4 className="st-danger-item-title">Export my data</h4>
                                                <p className="st-danger-item-desc">Get a JSON archive of your rank history, submissions, and certificates.</p>
                                            </div>
                                            <button type="button" className="st-export-btn" onClick={handleExportData}>
                                                Request export
                                            </button>
                                        </div>

                                        <div className="st-danger-row">
                                            <div>
                                                <h4 className="st-danger-item-title">Delete account</h4>
                                                <p className="st-danger-item-desc">Removes profile, streaks, and applications. Requires email confirmation.</p>
                                            </div>
                                            <button type="button" className="st-delete-btn" onClick={handleDeleteAccount}>
                                                🗑 Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* TAB 2: NOTIFICATIONS PREFERENCES PANEL */}
                        {activeSubTab === 'notifications' && (
                            <div className="st-card">
                                <h2 className="st-panel-title">Notifications</h2>
                                <p className="st-panel-desc">Choose what reaches you and where.</p>

                                <div className="st-notif-settings-list">
                                    
                                    {/* 1. New assessment goes live */}
                                    <div className="st-toggle-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">New assessment goes live</h4>
                                            <p className="st-toggle-sub">National olympiads and sprints</p>
                                        </div>
                                        <button
                                            type="button"
                                            className={`st-switch ${notifToggles.newAssessment ? 'on' : 'off'}`}
                                            onClick={() => handleToggleChange('newAssessment')}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* 2. Rank changes */}
                                    <div className="st-toggle-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Rank changes</h4>
                                            <p className="st-toggle-sub">Whenever you move &plusmn;25 spots</p>
                                        </div>
                                        <button
                                            type="button"
                                            className={`st-switch ${notifToggles.rankChanges ? 'on' : 'off'}`}
                                            onClick={() => handleToggleChange('rankChanges')}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* 3. Scholarship shortlist / decision */}
                                    <div className="st-toggle-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Scholarship shortlist / decision</h4>
                                            <p className="st-toggle-sub">Never miss a deadline</p>
                                        </div>
                                        <button
                                            type="button"
                                            className={`st-switch ${notifToggles.scholarshipShortlist ? 'on' : 'off'}`}
                                            onClick={() => handleToggleChange('scholarshipShortlist')}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* 4. Certificate issued */}
                                    <div className="st-toggle-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Certificate issued</h4>
                                            <p className="st-toggle-sub">Get the download link instantly</p>
                                        </div>
                                        <button
                                            type="button"
                                            className={`st-switch ${notifToggles.certificateIssued ? 'on' : 'off'}`}
                                            onClick={() => handleToggleChange('certificateIssued')}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* 5. Weekly digest */}
                                    <div className="st-toggle-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Weekly digest</h4>
                                            <p className="st-toggle-sub">Monday recap of your week</p>
                                        </div>
                                        <button
                                            type="button"
                                            className={`st-switch ${notifToggles.weeklyDigest ? 'on' : 'off'}`}
                                            onClick={() => handleToggleChange('weeklyDigest')}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* 6. Product updates */}
                                    <div className="st-toggle-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Product updates</h4>
                                            <p className="st-toggle-sub">New features and beta invites</p>
                                        </div>
                                        <button
                                            type="button"
                                            className={`st-switch ${notifToggles.productUpdates ? 'on' : 'off'}`}
                                            onClick={() => handleToggleChange('productUpdates')}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                </div>
                            </div>
                        )}

                        {/* TAB 3: SECURITY PANEL */}
                        {activeSubTab === 'security' && (
                            <>
                                {/* Security main card */}
                                <div className="st-card">
                                    <h2 className="st-panel-title">Security</h2>
                                    <p className="st-panel-desc">Keep your account and certificates safe.</p>

                                    <div className="st-security-list">

                                        {/* Password row */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <h4 className="st-security-item-title">Password</h4>
                                                <p className="st-security-item-sub">Last changed 42 days ago</p>
                                            </div>
                                            <button type="button" className="st-sec-outline-btn" onClick={() => alert('Change password email sent to aarav@dpsrkp.edu.in')}>
                                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 6 }}>
                                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                                </svg>
                                                Change
                                            </button>
                                        </div>

                                        {/* 2FA row */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <h4 className="st-security-item-title">Two-factor auth</h4>
                                                <p className="st-security-item-sub">TOTP via authenticator app</p>
                                            </div>
                                            <span className="st-2fa-enabled-pill">ENABLED</span>
                                        </div>

                                        {/* Backup codes row */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <h4 className="st-security-item-title">Backup codes</h4>
                                                <p className="st-security-item-sub">10 single-use codes for recovery</p>
                                            </div>
                                            <button type="button" className="st-sec-text-btn" onClick={() => alert('Backup codes downloaded.')}>
                                                View
                                            </button>
                                        </div>

                                        {/* Face-match row */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <h4 className="st-security-item-title">Face-match on exam entry</h4>
                                                <p className="st-security-item-sub">Required for national olympiads</p>
                                            </div>
                                            {/* Static off toggle */}
                                            <div className="st-switch off" style={{ pointerEvents: 'none', opacity: 0.55 }}>
                                                <span className="st-switch-knob"></span>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                {/* Active sessions card */}
                                <div className="st-card">
                                    <h2 className="st-panel-title" style={{ marginBottom: 20 }}>Active sessions</h2>

                                    <div className="st-security-list">

                                        {/* Session 1 - This device */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <div className="st-session-title-row">
                                                    <h4 className="st-security-item-title">MacBook Air · Chrome</h4>
                                                    <span className="st-this-device-pill">THIS DEVICE</span>
                                                </div>
                                                <p className="st-security-item-sub">New Delhi · this device</p>
                                            </div>
                                        </div>

                                        {/* Session 2 */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <h4 className="st-security-item-title">iPhone 14 · Safari</h4>
                                                <p className="st-security-item-sub">New Delhi · 2 hours ago</p>
                                            </div>
                                            <button type="button" className="st-sec-text-btn" onClick={() => alert('Session revoked.')}>
                                                Revoke
                                            </button>
                                        </div>

                                        {/* Session 3 */}
                                        <div className="st-security-row">
                                            <div className="st-security-info">
                                                <h4 className="st-security-item-title">Windows · Firefox</h4>
                                                <p className="st-security-item-sub">Bengaluru · 3 days ago</p>
                                            </div>
                                            <button type="button" className="st-sec-text-btn" onClick={() => alert('Session revoked.')}>
                                                Revoke
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            </>
                        )}

                        {/* TAB 4: PAYOUTS PANEL */}
                        {activeSubTab === 'payouts' && (
                            <div className="st-card">
                                <h2 className="st-panel-title">Payout details</h2>
                                <p className="st-panel-desc">Used only when you're awarded a scholarship. Encrypted at rest.</p>

                                <div className="st-payout-grid">

                                    {/* Account holder */}
                                    <div className="st-field-group">
                                        <label className="st-field-label">Account holder</label>
                                        <input
                                            type="text"
                                            className="st-input"
                                            defaultValue="Aarav Mehta"
                                        />
                                    </div>

                                    {/* IFSC */}
                                    <div className="st-field-group">
                                        <label className="st-field-label">IFSC</label>
                                        <input
                                            type="text"
                                            className="st-input"
                                            defaultValue="SBIN0001234"
                                        />
                                    </div>

                                    {/* Account number */}
                                    <div className="st-field-group">
                                        <label className="st-field-label">Account number</label>
                                        <input
                                            type="text"
                                            className="st-input st-masked-input"
                                            defaultValue="•••• •••• 4821"
                                        />
                                    </div>

                                    {/* UPI ID */}
                                    <div className="st-field-group">
                                        <label className="st-field-label">UPI ID (optional)</label>
                                        <input
                                            type="text"
                                            className="st-input"
                                            defaultValue="aarav@okhdfc"
                                        />
                                    </div>

                                </div>

                                {/* Info note */}
                                <div className="st-payout-note">
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ flexShrink: 0, marginTop: 1 }}>
                                        <circle cx="12" cy="12" r="10" />
                                        <line x1="12" y1="8" x2="12" y2="12" />
                                        <line x1="12" y1="16" x2="12.01" y2="16" />
                                    </svg>
                                    <span>Bank details are verified via a ₹1 penny drop before your first disbursal.</span>
                                </div>

                                {/* Save button aligned right */}
                                <div className="st-payout-actions">
                                    <button
                                        type="button"
                                        className="st-save-btn"
                                        onClick={() => alert('Payout details saved and verification initiated.')}
                                    >
                                        💾 Save details
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* TAB 5: PREFERENCES PANEL */}
                        {activeSubTab === 'preferences' && (
                            <div className="st-card">
                                <h2 className="st-panel-title">Preferences</h2>
                                <p className="st-panel-desc">Language, appearance, and defaults.</p>

                                <div className="st-pref-list">

                                    {/* Language row */}
                                    <div className="st-pref-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Language</h4>
                                            <p className="st-toggle-sub">Interface &amp; question prompts</p>
                                        </div>
                                        <select className="st-pref-select" defaultValue="en">
                                            <option value="en">English</option>
                                            <option value="hi">Hindi</option>
                                            <option value="ta">Tamil</option>
                                            <option value="te">Telugu</option>
                                            <option value="mr">Marathi</option>
                                            <option value="bn">Bengali</option>
                                        </select>
                                    </div>

                                    {/* Time zone row */}
                                    <div className="st-pref-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Time zone</h4>
                                            <p className="st-toggle-sub">Assessment windows show in your local time</p>
                                        </div>
                                        <div className="st-pref-timezone">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                                <circle cx="12" cy="12" r="10" />
                                                <line x1="2" y1="12" x2="22" y2="12" />
                                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                                            </svg>
                                            <span>Asia/Kolkata</span>
                                        </div>
                                    </div>

                                    {/* Dark mode on exams */}
                                    <div className="st-pref-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Dark mode on exams</h4>
                                            <p className="st-toggle-sub">Reduce eye strain on long sessions</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="st-switch off"
                                            onClick={(e) => {
                                                const btn = e.currentTarget;
                                                btn.classList.toggle('on');
                                                btn.classList.toggle('off');
                                            }}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* Sound effects */}
                                    <div className="st-pref-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Sound effects</h4>
                                            <p className="st-toggle-sub">Sprint ticks and rank chimes</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="st-switch off"
                                            onClick={(e) => {
                                                const btn = e.currentTarget;
                                                btn.classList.toggle('on');
                                                btn.classList.toggle('off');
                                            }}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                    {/* Show me on leaderboard */}
                                    <div className="st-pref-row">
                                        <div className="st-toggle-info">
                                            <h4 className="st-toggle-title">Show me on leaderboard</h4>
                                            <p className="st-toggle-sub">Toggle off to compete anonymously</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="st-switch off"
                                            onClick={(e) => {
                                                const btn = e.currentTarget;
                                                btn.classList.toggle('on');
                                                btn.classList.toggle('off');
                                            }}
                                        >
                                            <span className="st-switch-knob"></span>
                                        </button>
                                    </div>

                                </div>
                            </div>
                        )}

                        {/* OTHER TABS FALLBACK */}
                        {(activeSubTab !== 'account' && activeSubTab !== 'notifications' && activeSubTab !== 'security' && activeSubTab !== 'payouts' && activeSubTab !== 'preferences') && (
                            <div className="st-card">
                                <h2 className="st-panel-title" style={{ textTransform: 'capitalize' }}>{activeSubTab}</h2>
                                <p className="st-panel-desc">Manage your {activeSubTab} settings.</p>
                                <div style={{ padding: '20px 0', color: '#666' }}>
                                    Settings controls for <strong>{activeSubTab}</strong> are active and configured for Aarav Mehta.
                                </div>
                            </div>
                        )}

                    </div>

                </div>

            </main>
        </div>
    );
};

export default SettingsScreen;
