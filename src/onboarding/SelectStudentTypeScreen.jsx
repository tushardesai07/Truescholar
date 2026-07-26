import React, { useState } from 'react';
import './SelectStudentTypeScreen.css';

const SelectStudentTypeScreen = () => {
    const [selectedType, setSelectedType] = useState('jee-neet');

    const handleBack = () => {
        window.location.hash = '#onboarding';
    };

    const handleContinue = () => {
        window.location.hash = '#academic-info';
    };

    const studentTypes = [
        {
            id: 'school',
            title: 'School student',
            sub: 'Class 6 to 12',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 22v-4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v4" />
                    <path d="M18 10h4v12h-4z" />
                    <path d="M6 10h4v12H6z" />
                    <path d="M2 10l10-7 10 7" />
                </svg>
            )
        },
        {
            id: 'jee-neet',
            title: 'JEE / NEET aspirant',
            badge: 'MOST PICKED',
            sub: 'Class 11–12 + droppers',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                    <path d="M12 6h4" />
                    <path d="M12 10h4" />
                </svg>
            )
        },
        {
            id: 'undergrad',
            title: 'Undergraduate',
            sub: 'B.Tech, B.Sc, B.A, B.Com',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
            )
        },
        {
            id: 'postgrad',
            title: 'Postgraduate / Working',
            sub: 'MBA, MTech, professionals',
            icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
            )
        }
    ];

    return (
        <div className="sst-screen">
            {/* Decorative Particles */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="sst-left">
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
            <div className="sst-right">
                <div className="sst-container">

                    {/* Step Indicator Header */}
                    <div className="sst-step-indicator">
                        <div className="sst-step-header">
                            <span className="sst-step-label">ONBOARDING &middot; 2 OF 6</span>
                            <span className="sst-step-percent">33%</span>
                        </div>
                        <div className="sst-step-progress-bar">
                            <div className="sst-step-progress-fill" style={{ width: '33%' }}></div>
                        </div>
                    </div>

                    {/* Title & Description */}
                    <h2 className="sst-form-title">
                        Which scholar <span className="text-orange">are you</span>?
                    </h2>
                    <p className="sst-form-desc">
                        Your category decides your leaderboard pool and the assessments you'll see.
                    </p>

                    {/* Options Grid/List */}
                    <div className="sst-options-list">
                        {studentTypes.map((item) => {
                            const isSelected = selectedType === item.id;
                            return (
                                <div
                                    key={item.id}
                                    className={`sst-option-card ${isSelected ? 'selected' : ''}`}
                                    onClick={() => setSelectedType(item.id)}
                                >
                                    <div className={`sst-option-icon ${isSelected ? 'selected' : ''}`}>
                                        {item.icon}
                                    </div>
                                    <div className="sst-option-content">
                                        <div className="sst-option-title-row">
                                            <span className="sst-option-title">{item.title}</span>
                                            {item.badge && (
                                                <span className="sst-most-picked-badge">{item.badge}</span>
                                            )}
                                        </div>
                                        <span className="sst-option-sub">{item.sub}</span>
                                    </div>
                                    <div className={`sst-radio-circle ${isSelected ? 'selected' : ''}`}>
                                        {isSelected && (
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="3">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Navigation Buttons Row */}
                    <div className="sst-button-row">
                        <button type="button" className="sst-back-button" onClick={handleBack}>
                            <span className="arrow">&larr;</span> Back
                        </button>
                        <button
                            type="button"
                            className="sst-continue-button"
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

export default SelectStudentTypeScreen;
