import React, { useState } from 'react';
import './InterestsScreen.css';

const InterestsScreen = () => {
    const [selectedInterests, setSelectedInterests] = useState(['physics', 'maths', 'chemistry']);

    const handleBack = () => {
        window.location.hash = '#school-details';
    };

    const handleContinue = () => {
        window.location.hash = '#profile-complete';
    };

    const toggleInterest = (id) => {
        if (selectedInterests.includes(id)) {
            setSelectedInterests(selectedInterests.filter((item) => item !== id));
        } else {
            setSelectedInterests([...selectedInterests, id]);
        }
    };

    const handleSelectAll = () => {
        if (selectedInterests.length === interestsList.length) {
            setSelectedInterests([]);
        } else {
            setSelectedInterests(interestsList.map((i) => i.id));
        }
    };

    const interestsList = [
        {
            id: 'physics',
            label: 'Physics',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="2" />
                    <path d="M12 2v20M2 12h20" strokeDasharray="2 2" opacity="0.4" />
                    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" />
                    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" />
                </svg>
            )
        },
        {
            id: 'maths',
            label: 'Mathematics',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <line x1="8" y1="7" x2="16" y2="7" />
                    <line x1="8" y1="11" x2="12" y2="11" />
                    <line x1="14" y1="11" x2="16" y2="11" />
                    <line x1="8" y1="15" x2="10" y2="15" />
                    <line x1="13" y1="15" x2="16" y2="15" />
                </svg>
            )
        },
        {
            id: 'chemistry',
            label: 'Chemistry',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 2v5.5L4.5 17a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 7.5V2" />
                    <line x1="8" y1="2" x2="16" y2="2" />
                    <line x1="7" y1="14" x2="17" y2="14" />
                </svg>
            )
        },
        {
            id: 'biology',
            label: 'Biology',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 12c5.523 0 10-4.477 10-10 0 5.523 4.477 10 10 10-5.523 0-10 4.477-10 10 0-5.523-4.477-10-10-10z" />
                </svg>
            )
        },
        {
            id: 'logic',
            label: 'Logic & Reasoning',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v4l3 3" />
                </svg>
            )
        },
        {
            id: 'cs',
            label: 'Computer Science',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                </svg>
            )
        },
        {
            id: 'literature',
            label: 'Literature',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
            )
        },
        {
            id: 'gk',
            label: 'General Knowledge',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
            )
        },
        {
            id: 'business',
            label: 'Business / Econ',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4v18" />
                    <path d="M19 21V11l-6-3" />
                </svg>
            )
        },
        {
            id: 'languages',
            label: 'Languages',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 8l6 6" />
                    <path d="M4 14e1 10-10" />
                    <path d="M2 5h12" />
                    <path d="M7 2h1" />
                    <path d="M22 22l-5-10-5 10" />
                    <path d="M14 18h6" />
                </svg>
            )
        }
    ];

    return (
        <div className="int-screen">
            {/* Decorative Particles */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="int-left">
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
            <div className="int-right">
                <div className="int-container">

                    {/* Step Indicator Header */}
                    <div className="int-step-indicator">
                        <div className="int-step-header">
                            <span className="int-step-label">ONBOARDING &middot; 5 OF 6</span>
                            <span className="int-step-percent">83%</span>
                        </div>
                        <div className="int-step-progress-bar">
                            <div className="int-step-progress-fill" style={{ width: '83%' }}></div>
                        </div>
                    </div>

                    {/* Title & Description */}
                    <h2 className="int-form-title">
                        What do you <span className="text-orange">love</span><br />
                        competing in?
                    </h2>
                    <p className="int-form-desc">
                        Pick at least 3. We'll prioritise these in your assessment feed and recommend olympiads.
                    </p>

                    {/* Interests Grid */}
                    <div className="int-grid">
                        {interestsList.map((item) => {
                            const isSelected = selectedInterests.includes(item.id);
                            return (
                                <div
                                    key={item.id}
                                    className={`int-card ${isSelected ? 'selected' : ''}`}
                                    onClick={() => toggleInterest(item.id)}
                                >
                                    {isSelected && (
                                        <div className="int-card-check-badge">
                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="3">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                    )}
                                    <div className={`int-card-icon ${isSelected ? 'selected' : ''}`}>
                                        {item.icon}
                                    </div>
                                    <span className="int-card-label">{item.label}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* Status & Select All Row */}
                    <div className="int-status-row">
                        <span className="int-status-text">
                            {selectedInterests.length} selected &middot; pick at least 3
                        </span>
                        <button type="button" className="int-select-all-btn" onClick={handleSelectAll}>
                            {selectedInterests.length === interestsList.length ? 'Deselect all' : 'Select all'}
                        </button>
                    </div>

                    {/* Navigation Buttons Row */}
                    <div className="int-button-row">
                        <button type="button" className="int-back-button" onClick={handleBack}>
                            <span className="arrow">&larr;</span> Back
                        </button>
                        <button
                            type="button"
                            className="int-continue-button"
                            onClick={handleContinue}
                            disabled={selectedInterests.length < 3}
                        >
                            Continue <span className="arrow">&rarr;</span>
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default InterestsScreen;
