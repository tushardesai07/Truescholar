import React from 'react';
import './ProfileCompleteScreen.css';

const ProfileCompleteScreen = () => {
    const handleContinueDashboard = () => {
        window.location.hash = '#dashboard';
    };

    return (
        <div className="pc-screen">
            {/* Decorative Particles */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="pc-left">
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
            <div className="pc-right">
                <div className="pc-container">

                    {/* Step Progress Header */}
                    <div className="pc-step-indicator">
                        <div className="pc-step-header">
                            <span className="pc-step-label">ONBOARDING &middot; COMPLETE</span>
                            <span className="pc-step-percent">100%</span>
                        </div>
                        <div className="pc-step-progress-bar">
                            <div className="pc-step-progress-fill" style={{ width: '100%' }}></div>
                        </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h2 className="pc-form-title">
                        Profile <span className="text-orange">locked in</span>.
                    </h2>
                    <p className="pc-form-desc">
                        You're officially on the leaderboard. Take your baseline assessment to claim your starting rank.
                    </p>

                    {/* Trophy Banner Graphic */}
                    <div className="pc-trophy-banner">
                        <div className="pc-trophy-circle">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <path d="M18 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4" />
                                <path d="M4 22h16" />
                                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                                <path d="M18 2H6v7a6 6 0 0 0 12 0V2z" />
                            </svg>
                        </div>
                        <div className="pc-sparkle-badge">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="#d97706" stroke="none">
                                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                            </svg>
                        </div>
                    </div>

                    {/* Scholar Profile Summary Card */}
                    <div className="pc-profile-card">
                        <div className="pc-profile-label">YOUR SCHOLAR PROFILE</div>
                        <div className="pc-profile-name">Aarav Mehta</div>
                        <div className="pc-profile-sub">
                            Class 11 &middot; CBSE &middot; Science (PCM) - DPS R.K. Puram
                        </div>

                        {/* Subject Pill Badges */}
                        <div className="pc-subject-tags">
                            <span className="pc-tag">Physics</span>
                            <span className="pc-tag">Mathematics</span>
                            <span className="pc-tag">Chemistry</span>
                        </div>

                        {/* 3 Metric Pills */}
                        <div className="pc-metrics-row">
                            <div className="pc-metric-pill">
                                <span className="pc-metric-lbl">Identity</span>
                                <span className="pc-metric-val">Verified</span>
                            </div>
                            <div className="pc-metric-pill">
                                <span className="pc-metric-lbl">Pool</span>
                                <span className="pc-metric-val">JEE 2027</span>
                            </div>
                            <div className="pc-metric-pill">
                                <span className="pc-metric-lbl">State</span>
                                <span className="pc-metric-val">Delhi</span>
                            </div>
                        </div>
                    </div>

                    {/* Baseline Assessment Banner */}
                    <div className="pc-baseline-banner">
                        <div className="pc-baseline-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffaa44" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 8v4l3 3" />
                            </svg>
                        </div>
                        <div className="pc-baseline-content">
                            <div className="pc-baseline-title">Take your baseline assessment</div>
                            <div className="pc-baseline-sub">25 minutes &middot; Physics + Maths + Chemistry &middot; Locks your starting rank</div>
                        </div>
                        <div className="pc-baseline-check">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                        </div>
                    </div>

                    {/* Enter Dashboard Button */}
                    <button
                        type="button"
                        className="pc-enter-btn"
                        onClick={handleContinueDashboard}
                    >
                        Enter dashboard <span className="arrow">&rarr;</span>
                    </button>

                </div>
            </div>
        </div>
    );
};

export default ProfileCompleteScreen;
