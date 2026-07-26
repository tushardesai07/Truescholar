import React, { useState } from 'react';
import './SchoolDetailsScreen.css';

const SchoolDetailsScreen = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedSchool, setSelectedSchool] = useState('dps-rk-puram');
    const [isManualInputOpen, setIsManualInputOpen] = useState(false);
    const [manualSchoolName, setManualSchoolName] = useState('');

    const handleBack = () => {
        window.location.hash = '#academic-info';
    };

    const handleContinue = () => {
        window.location.hash = '#interests';
    };

    const schoolsList = [
        {
            id: 'dps-rk-puram',
            name: 'Delhi Public School, R.K. Puram',
            location: 'New Delhi',
            scholars: '247 active scholars'
        },
        {
            id: 'nps-indiranagar',
            name: 'National Public School, Indiranagar',
            location: 'Bengaluru',
            scholars: '189 active scholars'
        },
        {
            id: 'psbb-senior',
            name: 'P.S.B.B. Senior Secondary',
            location: 'Chennai',
            scholars: '158 active scholars'
        },
        {
            id: 'oakridge-intl',
            name: 'Oakridge International',
            location: 'Hyderabad',
            scholars: '142 active scholars'
        }
    ];

    const filteredSchools = schoolsList.filter((s) =>
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="sd-screen">
            {/* Decorative Particles */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="sd-left">
                <a href="#" className="login-logo" style={{ textDecoration: 'none' }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#ff7b00" />
                        <path d="M5 13.18V17.18C5 17.18 8 21.18 12 21.18C16 21.18 19 17.18 19 17.18V13.18L12 17L5 13.18Z" fill="#333" />
                        <text x="5" y="28" fill="#ff7b00" fontSize="16" fontWeight="bold">ts</text>
                    </svg>
                    <span className="logo-text-small">truescholar<span className="text-orange">AI</span></span>
                </a>

                <div className="login-left-content">
                    <h1 className="login-headline">
                        Earn your <span className="text-orange">national rank</span><br />
                        .Unlock real scholarships.
                    </h1>
                    <p className="login-sub-headline">
                        India's most rigorous AI-verified merit platform. Verified credentials, public proof, and ₹14.2 Cr disbursed in 2025.
                    </p>

                    <div className="floating-stat-card">
                        <div className="stat-card-header">
                            <span className="stat-card-title">YOUR LIVE RANK</span>
                            <span className="status-dot green"></span>
                        </div>
                        <div className="stat-card-body">
                            <div className="stat-main-val">
                                847 <span className="stat-up-trend">↗ +213</span>
                            </div>
                            <div className="stat-secondary-val">of 284,392 nationally</div>
                            <div className="stat-progress-bar">
                                <div className="stat-progress-fill"></div>
                            </div>
                        </div>
                        <div className="stat-card-icon-floater">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" stroke="#ff7b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M8.21 13.89L7 21L12 18.5L17 21L15.79 13.88" stroke="#ff7b00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="login-left-footer">
                    <div className="login-perks">
                        <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> AI-proctored</span>
                        <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg> Verified credentials</span>
                        <span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg> ₹14.2 Cr disbursed</span>
                    </div>
                    <div className="login-copyright">
                        © 2026 True Scholar AI &middot; Recognized partner of national olympiad bodies
                    </div>
                </div>
            </div>

            {/* RIGHT PANE */}
            <div className="sd-right">
                <div className="sd-container">

                    {/* Step Indicator Header */}
                    <div className="sd-step-indicator">
                        <div className="sd-step-header">
                            <span className="sd-step-label">ONBOARDING &middot; 4 OF 6</span>
                            <span className="sd-step-percent">67%</span>
                        </div>
                        <div className="sd-step-progress-bar">
                            <div className="sd-step-progress-fill" style={{ width: '67%' }}></div>
                        </div>
                    </div>

                    {/* Title & Description */}
                    <h2 className="sd-form-title">
                        Pick your <span className="text-orange">school</span>.
                    </h2>
                    <p className="sd-form-desc">
                        Compete with classmates on the school leaderboard. Don't see yours? Add it manually below.
                    </p>

                    {/* Search Input Bar */}
                    <div className="sd-search-wrapper">
                        <span className="sd-search-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            className="sd-search-input"
                            placeholder="Search schools, colleges, coaching centres...."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Schools List */}
                    <div className="sd-schools-list">
                        {filteredSchools.map((item) => {
                            const isSelected = selectedSchool === item.id;
                            return (
                                <div
                                    key={item.id}
                                    className={`sd-school-card ${isSelected ? 'selected' : ''}`}
                                    onClick={() => setSelectedSchool(item.id)}
                                >
                                    <div className={`sd-school-icon-box ${isSelected ? 'selected' : ''}`}>
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M14 22v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4" />
                                            <path d="M18 10h4v12h-4z" />
                                            <path d="M6 10h4v12H6z" />
                                            <path d="M2 10l10-7 10 7" />
                                        </svg>
                                    </div>
                                    <div className="sd-school-info">
                                        <div className="sd-school-name">{item.name}</div>
                                        <div className="sd-school-sub">
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ marginRight: 4, verticalAlign: 'middle' }}>
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                <circle cx="12" cy="10" r="3" />
                                            </svg>
                                            {item.location} &middot; {item.scholars}
                                        </div>
                                    </div>
                                    {isSelected && (
                                        <div className="sd-check-icon">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            );
                        })}

                        {/* Add Manual Institution Box */}
                        {isManualInputOpen ? (
                            <div className="sd-manual-input-box">
                                <input
                                    type="text"
                                    className="sd-manual-text-input"
                                    placeholder="Enter full school/institution name..."
                                    value={manualSchoolName}
                                    onChange={(e) => setManualSchoolName(e.target.value)}
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    className="sd-manual-save-btn"
                                    onClick={() => {
                                        if (manualSchoolName.trim()) {
                                            setSelectedSchool('manual');
                                        }
                                    }}
                                >
                                    Select
                                </button>
                            </div>
                        ) : (
                            <div
                                className="sd-add-manual-card"
                                onClick={() => setIsManualInputOpen(true)}
                            >
                                Add your institution manually
                            </div>
                        )}
                    </div>

                    {/* Navigation Buttons Row */}
                    <div className="sd-button-row">
                        <button type="button" className="sd-back-button" onClick={handleBack}>
                            <span className="arrow">&larr;</span> Back
                        </button>
                        <button
                            type="button"
                            className="sd-continue-button"
                            onClick={handleContinue}
                        >
                            Continue <span className="arrow">&rarr;</span>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SchoolDetailsScreen;
