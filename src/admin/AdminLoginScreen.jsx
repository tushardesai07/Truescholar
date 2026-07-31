import React, { useState, useRef } from 'react';
import { adminLogin } from '../lib/api';
import './AdminLoginScreen.css';

const AdminLoginScreen = () => {
    const [step, setStep] = useState(1); // 1: Credentials, 2: 2FA
    const [userId, setUserId] = useState(null);
    const [workEmail, setWorkEmail] = useState('');
    const [password, setPassword] = useState('');
    const [trustDevice, setTrustDevice] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const otpInputRefs = [
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null),
    ];

    // ── Step 1: Validate credentials against the backend ──────────
    const handleCredentialsSubmit = async (e) => {
        e.preventDefault();
        if (!workEmail || !password) {
            setErrorMsg('Please provide both work email and password.');
            return;
        }
        setLoading(true);
        setErrorMsg('');

        try {
            // Send credentials to backend — backend validates and sends 2FA OTP
            const data = await adminLogin({
                work_email:   workEmail,
                password:     password,
                trust_device: trustDevice,
            });

            if (data.success) {
                setUserId(data.user_id);
                setStep(2); // Proceed to 2FA code entry
            }
        } catch (err) {
            setErrorMsg(err.message || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleOtpChange = (index, value) => {
        if (value.length > 1) value = value.slice(-1);
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 5) {
            otpInputRefs[index + 1].current?.focus();
        }
    };

    const handleOtpKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpInputRefs[index - 1].current?.focus();
        }
    };

    // ── Step 2: Verify 2FA code — backend issues JWT on success ───
    const handleTwoFactorSubmit = async (e) => {
        e.preventDefault();
        const code = otp.join('');
        if (code.length !== 6) {
            setErrorMsg('Please enter the full 6-digit code.');
            return;
        }
        setLoading(true);
        setErrorMsg('');

        try {
            const data = await adminLogin({
                user_id:         userId,
                work_email:      workEmail,
                password:        password,
                trust_device:    trustDevice,
                two_factor_code: code,
            });

            if (data.success && data.access_token) {
                // Store JWT access token for admin session
                sessionStorage.setItem('ts_admin_access_token', data.access_token);
                if (data.refresh_token) {
                    localStorage.setItem('ts_admin_refresh_token', data.refresh_token);
                }
                localStorage.setItem('ts_admin_email', workEmail);
                window.location.href = '/admin/dashboard#admin-dashboard';
            } else {
                setErrorMsg('Verification failed. Please try again.');
            }
        } catch (err) {
            setErrorMsg(err.message || 'Invalid 2FA code. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="admin-login-page">
            {/* Background glowing particles */}
            <div className="admin-glow-top-right"></div>
            <div className="admin-glow-bottom-left"></div>

            <div className="admin-login-container">
                {/* Header Logo & Admin Tag */}
                <div className="admin-brand-header">
                    <div className="admin-logo-box">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="#ff7b00" />
                            <path d="M5 13.18V17.18C5 17.18 8 21.18 12 21.18C16 21.18 19 17.18 19 17.18V13.18L12 17L5 13.18Z" fill="#111" />
                            <text x="5" y="27" fill="#ff7b00" fontSize="14" fontWeight="bold">ts</text>
                        </svg>
                    </div>
                    <span className="admin-tag-text">ADMIN</span>
                </div>

                {/* Main Auth Card */}
                <div className="admin-auth-card">
                    {/* Glowing Shield Icon */}
                    <div className="admin-shield-icon-wrapper">
                        <div className="admin-shield-icon">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 22S4 18 4 10V5L12 2L20 5V10C20 18 12 22 12 22Z" fill="url(#shield-grad)" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
                                <defs>
                                    <linearGradient id="shield-grad" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
                                        <stop stopColor="#ff7b00" />
                                        <stop offset="1" stopColor="#ea580c" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                    </div>

                    {step === 1 ? (
                        <>
                            <h1 className="admin-card-title">Admin sign-in</h1>
                            <p className="admin-card-subtitle">Access restricted to authorized True Scholar AI staff.</p>

                            <form className="admin-login-form" onSubmit={handleCredentialsSubmit}>
                                {errorMsg && <div className="admin-error-box">{errorMsg}</div>}

                                {/* Work Email Field */}
                                <div className="admin-form-group">
                                    <label className="admin-field-label">Work email</label>
                                    <div className="admin-input-wrapper">
                                        <span className="admin-input-icon">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="2" y="4" width="20" height="16" rx="2" />
                                                <path d="M22 6L12 13L2 6" />
                                            </svg>
                                        </span>
                                        <input
                                            type="email"
                                            className="admin-input"
                                            placeholder="name@truescholar.ai"
                                            value={workEmail}
                                            onChange={(e) => setWorkEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Password Field */}
                                <div className="admin-form-group">
                                    <label className="admin-field-label">Password</label>
                                    <div className="admin-input-wrapper">
                                        <span className="admin-input-icon">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                            </svg>
                                        </span>
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className="admin-input"
                                            placeholder="••••••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <button
                                            type="button"
                                            className="admin-toggle-pwd"
                                            onClick={() => setShowPassword(!showPassword)}
                                            tabIndex="-1"
                                        >
                                            {showPassword ? (
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                                    <line x1="1" y1="1" x2="23" y2="23" />
                                                </svg>
                                            ) : (
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                {/* Options Row */}
                                <div className="admin-extras-row">
                                    <label className="admin-checkbox-label">
                                        <input
                                            type="checkbox"
                                            className="admin-checkbox"
                                            checked={trustDevice}
                                            onChange={(e) => setTrustDevice(e.target.checked)}
                                        />
                                        <span>Trust this device (30d)</span>
                                    </label>
                                    <a href="#admin-forgot" className="admin-forgot-link">Forgot?</a>
                                </div>

                                <button type="submit" className="admin-submit-btn" disabled={loading}>
                                    {loading ? 'Checking...' : 'Continue'} <span className="admin-btn-arrow">→</span>
                                </button>

                                {/* SSO & Passkey Options */}
                                <div className="admin-sso-options">
                                    <button type="button" className="admin-sec-btn">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" />
                                        </svg>
                                        SSO
                                    </button>
                                    <button type="button" className="admin-sec-btn">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <circle cx="12" cy="12" r="10" />
                                            <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                                            <path d="M2 12h20" />
                                        </svg>
                                        Passkey
                                    </button>
                                </div>
                            </form>
                        </>
                    ) : (
                        <>
                            {/* STEP 2: TWO-FACTOR CODE (2FA) */}
                            <h1 className="admin-card-title">Two-factor code</h1>
                            <p className="admin-card-subtitle">Enter the 6-digit code sent to your registered email.</p>

                            <form className="admin-login-form" onSubmit={handleTwoFactorSubmit}>
                                {errorMsg && <div className="admin-error-box">{errorMsg}</div>}

                                <div className="admin-otp-container">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={otpInputRefs[index]}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            className="admin-otp-input"
                                            value={digit}
                                            onChange={(e) => handleOtpChange(index, e.target.value)}
                                            onKeyDown={(e) => handleOtpKeyDown(index, e)}
                                            autoFocus={index === 0}
                                        />
                                    ))}
                                </div>

                                <button type="submit" className="admin-submit-btn" disabled={loading} style={{ marginTop: 24 }}>
                                    {loading ? 'Verifying...' : 'Verify & sign in'}
                                </button>

                                <div className="admin-back-wrapper">
                                    <button type="button" className="admin-back-btn" onClick={() => { setStep(1); setErrorMsg(''); }}>
                                        ← Back
                                    </button>
                                </div>
                            </form>
                        </>
                    )}
                </div>

                {/* Footer */}
                <div className="admin-footer-meta">
                    <span className="admin-meta-item">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ marginRight: 4 }}>
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        SOC 2 Type II
                    </span>
                    <span className="admin-meta-sep">·</span>
                    <span className="admin-meta-item">ISO 27001</span>
                    <span className="admin-meta-sep">·</span>
                    <span className="admin-meta-item">© 2026 True Scholar AI</span>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginScreen;
