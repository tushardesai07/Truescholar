import React, { useState, useRef } from 'react';
import './IdentityVerificationScreen.css';

const IdentityVerificationScreen = () => {
    const [idType, setIdType] = useState('aadhaar');
    const [idNumber, setIdNumber] = useState('');
    const [uploadedFile, setUploadedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [capturedSelfie, setCapturedSelfie] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const fileInputRef = useRef(null);

    const handleIdNumberChange = (e) => {
        let val = e.target.value;
        if (idType === 'aadhaar') {
            // Format Aadhaar in 4-4-4 format
            val = val.replace(/\D/g, '').slice(0, 12);
            val = val.replace(/(.{4})/g, '$1 ').trim();
        }
        setIdNumber(val);
    };

    const handleFileSelect = (e) => {
        if (e.target.files && e.target.files[0]) {
            setUploadedFile(e.target.files[0]);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setUploadedFile(e.dataTransfer.files[0]);
        }
    };

    const handleCaptureSelfie = () => {
        setCapturedSelfie(!capturedSelfie);
    };

    const handleBack = () => {
        window.location.hash = '#verify-otp';
    };

    const handleVerifyAndFinish = () => {
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            window.location.hash = '#account-created';
        }, 600);
    };

    return (
        <div className="id-screen">
            {/* Decorative Particles for left side */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="id-left">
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
            <div className="id-right">
                <div className="id-form-container">

                    {/* Step Indicator Header */}
                    <div className="id-step-indicator">
                        <div className="id-step-header">
                            <span className="id-step-label">STEP 2 OF 3 - IDENTITY CHECK</span>
                            <span className="id-step-percent">67%</span>
                        </div>
                        <div className="id-step-progress-bar">
                            <div className="id-step-progress-fill" style={{ width: '67%' }}></div>
                        </div>
                    </div>

                    {/* Main Header */}
                    <h2 className="id-form-title">
                        Prove you're <span className="text-orange">real</span>. Once.
                    </h2>
                    <p className="id-form-desc">
                        Required for verified ranks and scholarship eligibility. Your ID is encrypted and never shared.
                    </p>

                    {/* Choose your ID Section */}
                    <div className="id-section">
                        <label className="id-label-title">Choose your ID</label>
                        <div className="id-type-grid">
                            <div
                                className={`id-type-card ${idType === 'aadhaar' ? 'active' : ''}`}
                                onClick={() => setIdType('aadhaar')}
                            >
                                <div className="id-card-top">
                                    <div className="id-card-icon-box">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={idType === 'aadhaar' ? '#ff5e00' : '#888'} strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="16" rx="2" />
                                            <circle cx="9" cy="10" r="2" />
                                            <line x1="14" y1="9" x2="18" y2="9" />
                                            <line x1="14" y1="12" x2="18" y2="12" />
                                            <line x1="7" y1="16" x2="17" y2="16" />
                                        </svg>
                                    </div>
                                    {idType === 'aadhaar' && (
                                        <div className="id-card-check-icon">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2.5">
                                                <circle cx="12" cy="12" r="9" stroke="#ff5e00" strokeWidth="2" fill="none" />
                                                <path d="M8 12l3 3 5-5" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <div className="id-card-name">Aadhaar</div>
                                <div className="id-card-sub">Govt. Issued</div>
                            </div>

                            <div
                                className={`id-type-card ${idType === 'student-id' ? 'active' : ''}`}
                                onClick={() => setIdType('student-id')}
                            >
                                <div className="id-card-top">
                                    <div className="id-card-icon-box">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={idType === 'student-id' ? '#ff5e00' : '#888'} strokeWidth="2">
                                            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                            <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                        </svg>
                                    </div>
                                    {idType === 'student-id' && (
                                        <div className="id-card-check-icon">
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2.5">
                                                <circle cx="12" cy="12" r="9" stroke="#ff5e00" strokeWidth="2" fill="none" />
                                                <path d="M8 12l3 3 5-5" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <div className="id-card-name">Student ID</div>
                                <div className="id-card-sub">School / college</div>
                            </div>
                        </div>
                    </div>

                    {/* ID Number Input */}
                    <div className="id-input-field-group">
                        <label className="id-field-label">
                            {idType === 'aadhaar' ? 'Aadhaar number' : 'Student ID number'}
                        </label>
                        <input
                            type="text"
                            className="id-text-input"
                            placeholder={idType === 'aadhaar' ? 'XXXX XXXX XXXX' : 'Enter your Student ID number'}
                            value={idNumber}
                            onChange={handleIdNumberChange}
                        />
                        <div className="id-field-help">
                            Encrypted with AES-256. We only store the last 4 digits.
                        </div>
                    </div>

                    {/* Upload ID front page */}
                    <div
                        className={`id-upload-area ${isDragging ? 'dragging' : ''} ${uploadedFile ? 'has-file' : ''}`}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            style={{ display: 'none' }}
                            accept="image/*,.pdf"
                            onChange={handleFileSelect}
                        />
                        <div className="id-upload-icon-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="17 8 12 3 7 8" />
                                <line x1="12" y1="3" x2="12" y2="15" />
                            </svg>
                        </div>
                        <div className="id-upload-text-content">
                            <span className="id-upload-title">
                                {uploadedFile ? uploadedFile.name : 'Upload ID front page'}
                            </span>
                            <span className="id-upload-desc">
                                {uploadedFile ? `${(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB · File attached` : 'JPG, PNG or PDF · max 5 MB'}
                            </span>
                        </div>
                    </div>

                    {/* Liveness Selfie Section */}
                    <div className="id-liveness-wrapper">
                        <div className="id-liveness-head">
                            <span className="id-liveness-label">Liveness selfie</span>
                            <span className="id-required-tag">REQUIRED</span>
                        </div>

                        <div className="id-camera-box">
                            <div className={`id-camera-viewport-content ${capturedSelfie ? 'captured' : ''}`}>
                                <div className="id-face-target-ring">
                                    <svg width="140" height="140" viewBox="0 0 100 100" fill="none">
                                        {/* Outer dotted ring */}
                                        <circle cx="50" cy="50" r="44" stroke="#ffb700" strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
                                        {/* Corner framing brackets */}
                                        <path d="M 24,18 L 18,18 L 18,24" stroke="#ffb700" strokeWidth="2.5" strokeLinecap="round" />
                                        <path d="M 76,18 L 82,18 L 82,24" stroke="#ffb700" strokeWidth="2.5" strokeLinecap="round" />
                                        <path d="M 24,82 L 18,82 L 18,76" stroke="#ffb700" strokeWidth="2.5" strokeLinecap="round" />
                                        <path d="M 76,82 L 82,82 L 82,76" stroke="#ffb700" strokeWidth="2.5" strokeLinecap="round" />

                                        {/* Center face illustration */}
                                        <path d="M35 44C35 44 36.5 41 50 41C63.5 41 65 44 65 44" stroke="#ffb700" strokeWidth="2" strokeLinecap="round" />
                                        <circle cx="38" cy="48" r="3" fill="#ffb700" />
                                        <circle cx="62" cy="48" r="3" fill="#ffb700" />
                                        <path d="M 40 60 Q 50 69 60 60" stroke="#ffb700" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                                    </svg>
                                </div>
                            </div>

                            {/* Camera overlay bottom bar */}
                            <div className="id-camera-controls">
                                <div className="id-position-pill">
                                    <span className={`id-dot ${capturedSelfie ? 'green' : 'green-pulse'}`}></span>
                                    {capturedSelfie ? 'Selfie captured successfully' : 'Position your face in the circle'}
                                </div>
                                <button
                                    type="button"
                                    className="id-capture-btn"
                                    onClick={handleCaptureSelfie}
                                >
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                                        <circle cx="12" cy="13" r="4" />
                                    </svg>
                                    {capturedSelfie ? 'Retake' : 'Capture'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Why We Verify Notice Box */}
                    <div className="id-why-verify">
                        <div className="id-why-verify-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff6b00" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <line x1="12" y1="8" x2="12" y2="8.01" strokeWidth="3" />
                                <line x1="12" y1="12" x2="12" y2="16" />
                            </svg>
                        </div>
                        <div className="id-why-verify-text">
                            <strong>Why we verify:</strong> impersonation, multi-account fraud, and AI-bot submissions are auto-blocked. Verification keeps the leaderboard real.
                        </div>
                    </div>

                    {/* Navigation Buttons Row */}
                    <div className="id-button-row">
                        <button type="button" className="id-back-button" onClick={handleBack}>
                            Back
                        </button>
                        <button
                            type="button"
                            className="id-finish-button"
                            disabled={isSubmitting}
                            onClick={handleVerifyAndFinish}
                        >
                            {isSubmitting ? 'Verifying...' : (
                                <>
                                    Verify &amp; finish <span className="arrow">&rarr;</span>
                                </>
                            )}
                        </button>
                    </div>

                    {/* Encryption Security Footer */}
                    <div className="id-digilocker-footer">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#00c853" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        DigiLocker-grade encryption &middot; ISO 27001 compliant
                    </div>

                    {isSuccess && (
                        <div className="id-success-modal">
                            <div className="id-success-card">
                                <div className="id-success-icon">✓</div>
                                <h3>Identity Verified!</h3>
                                <p>Your details have been securely authenticated.</p>
                                <button onClick={() => window.location.hash = ''}>Go to Dashboard</button>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default IdentityVerificationScreen;
