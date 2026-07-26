import React, { useState } from 'react';
import './AcademicInfoScreen.css';

const AcademicInfoScreen = () => {
    const [currentClass, setCurrentClass] = useState('Class 12');
    const [educationBoard, setEducationBoard] = useState('CBSE');
    const [primaryStream, setPrimaryStream] = useState('PCM (Physics, Chemistry, Math)');
    const [studentId, setStudentId] = useState('');
    const [dob, setDob] = useState('');
    const [examYear, setExamYear] = useState('2027');

    const handleBack = () => {
        window.location.hash = '#select-student-type';
    };

    const handleContinue = () => {
        window.location.hash = '#school-details';
    };

    return (
        <div className="ai-screen">
            {/* Decorative Particles */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="ai-left">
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
            <div className="ai-right">
                <div className="ai-container">

                    {/* Step Indicator Header */}
                    <div className="ai-step-indicator">
                        <div className="ai-step-header">
                            <span className="ai-step-label">ONBOARDING &middot; 3 OF 6</span>
                            <span className="ai-step-percent">50%</span>
                        </div>
                        <div className="ai-step-progress-bar">
                            <div className="ai-step-progress-fill" style={{ width: '50%' }}></div>
                        </div>
                    </div>

                    {/* Title & Subtitle */}
                    <h2 className="ai-form-title">
                        Your <span className="text-orange">academic</span> setup.
                    </h2>
                    <p className="ai-form-desc">
                        We use this to match you to the right syllabus, difficulty band, and competing pool.
                    </p>

                    {/* Form Controls */}
                    <form className="ai-form-body" onSubmit={(e) => { e.preventDefault(); handleContinue(); }}>

                        {/* Row 1: Current class / year & Education board */}
                        <div className="ai-form-row">
                            <div className="ai-field-group">
                                <label className="ai-label">Current class / year</label>
                                <div className="ai-select-wrapper">
                                    <select
                                        className="ai-select"
                                        value={currentClass}
                                        onChange={(e) => setCurrentClass(e.target.value)}
                                    >
                                        <option value="Class 11">Class 11</option>
                                        <option value="Class 12">Class 12</option>
                                        <option value="Dropper / Repeater">Dropper / Repeater</option>
                                        <option value="Class 10">Class 10</option>
                                    </select>
                                    <span className="ai-select-arrow">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </span>
                                </div>
                            </div>

                            <div className="ai-field-group">
                                <label className="ai-label">Education board</label>
                                <div className="ai-select-wrapper">
                                    <select
                                        className="ai-select"
                                        value={educationBoard}
                                        onChange={(e) => setEducationBoard(e.target.value)}
                                    >
                                        <option value="CBSE">CBSE</option>
                                        <option value="ICSE / ISC">ICSE / ISC</option>
                                        <option value="State Board">State Board</option>
                                        <option value="IB / Cambridge">IB / Cambridge</option>
                                    </select>
                                    <span className="ai-select-arrow">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Row 2: Primary stream */}
                        <div className="ai-field-group full-width">
                            <label className="ai-label">Primary stream</label>
                            <div className="ai-select-wrapper">
                                <select
                                    className="ai-select"
                                    value={primaryStream}
                                    onChange={(e) => setPrimaryStream(e.target.value)}
                                >
                                    <option value="PCM (Physics, Chemistry, Math)">PCM (Physics, Chemistry, Math)</option>
                                    <option value="PCB (Physics, Chemistry, Biology)">PCB (Physics, Chemistry, Biology)</option>
                                    <option value="PCMB (PC + Math + Bio)">PCMB (PC + Math + Bio)</option>
                                    <option value="Commerce">Commerce</option>
                                    <option value="Arts / Humanities">Arts / Humanities</option>
                                </select>
                                <span className="ai-select-arrow">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                        <polyline points="6 9 12 15 18 9" />
                                    </svg>
                                </span>
                            </div>
                            <span className="ai-field-sub">You can add secondary streams from your profile later.</span>
                        </div>

                        {/* Row 3: Roll number / Student ID */}
                        <div className="ai-field-group full-width">
                            <label className="ai-label">Roll number / Student ID</label>
                            <div className="ai-input-wrapper">
                                <span className="ai-input-prefix">#</span>
                                <input
                                    type="text"
                                    className="ai-input with-prefix"
                                    placeholder="e.g. 11A-024"
                                    value={studentId}
                                    onChange={(e) => setStudentId(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Row 4: Date of birth & Year of board exam */}
                        <div className="ai-form-row">
                            <div className="ai-field-group">
                                <label className="ai-label">Date of birth</label>
                                <div className="ai-input-wrapper">
                                    <span className="ai-input-prefix icon">
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                    </span>
                                    <input
                                        type="date"
                                        className="ai-input with-prefix"
                                        value={dob}
                                        onChange={(e) => setDob(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="ai-field-group">
                                <label className="ai-label">Year of board exam</label>
                                <div className="ai-input-wrapper">
                                    <span className="ai-input-prefix icon">
                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
                                            <circle cx="12" cy="8" r="7" />
                                            <polyline points="8.21 13.89 7 21 12 18 17 21 15.79 13.88" />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        className="ai-input with-prefix"
                                        placeholder="2027"
                                        value={examYear}
                                        onChange={(e) => setExamYear(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Tip Callout Box */}
                        <div className="ai-tip-box">
                            <div className="ai-tip-text">
                                <strong>Tip:</strong> If you're a dropper, pick the year you intend to give your boards. We'll bucket you with peers, not classmates.
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="ai-button-row">
                            <button type="button" className="ai-back-button" onClick={handleBack}>
                                <span className="arrow">&larr;</span> Back
                            </button>
                            <button type="submit" className="ai-continue-button">
                                Continue <span className="arrow">&rarr;</span>
                            </button>
                        </div>

                    </form>

                </div>
            </div>
        </div>
    );
};

export default AcademicInfoScreen;
