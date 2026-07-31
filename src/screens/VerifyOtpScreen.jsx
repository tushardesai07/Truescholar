import React, { useState, useRef, useEffect } from 'react';
import { verifyOtp, resendOtp } from '../lib/api';
import { saveTokens, clearTokens } from '../lib/auth';
import './VerifyOtpScreen.css';

const VerifyOtpScreen = () => {
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [timer, setTimer] = useState(30);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const inputRefs = useRef([]);

    const userId    = localStorage.getItem('ts_user_id');
    const purpose   = localStorage.getItem('ts_otp_purpose') || 'signup';
    const rememberMe = localStorage.getItem('ts_remember_me') === '1';

    useEffect(() => {
        inputRefs.current[0]?.focus();
    }, []);

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => setTimer((t) => t - 1), 1000);
            return () => clearInterval(interval);
        }
    }, [timer]);

    const handleChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1);
        setOtp(newOtp);
        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        const newOtp = [...otp];
        for (let i = 0; i < pasted.length; i++) {
            newOtp[i] = pasted[i];
        }
        setOtp(newOtp);
        const nextIndex = Math.min(pasted.length, 5);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleVerify = async () => {
        const otpCode = otp.join('');
        if (otpCode.length !== 6) {
            setErrorMsg('Please enter all 6 digits of the OTP.');
            return;
        }
        if (!userId) {
            setErrorMsg('Session expired. Please register or login again.');
            return;
        }
        setLoading(true);
        setErrorMsg('');
        setSuccessMsg('');

        try {
            const data = await verifyOtp({
                user_id:    parseInt(userId),
                otp_code:   otpCode,
                purpose:    purpose,
                remember_me: rememberMe,
            });

            if (data.success) {
                setSuccessMsg('OTP verified successfully!');

                if (purpose === 'login' && data.access_token && data.refresh_token) {
                    // ── Save JWT tokens ──────────────────────────────
                    saveTokens(data.access_token, data.refresh_token);
                    // Clean up temp login keys
                    localStorage.removeItem('ts_user_id');
                    localStorage.removeItem('ts_otp_purpose');
                    localStorage.removeItem('ts_remember_me');

                    setTimeout(() => {
                        window.location.hash = '#student-dashboard';
                    }, 700);
                } else {
                    // signup — go to identity verification
                    setTimeout(() => {
                        window.location.hash = '#identity-verification';
                    }, 700);
                }
            }
        } catch (err) {
            setErrorMsg(err.message || 'OTP verification failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        if (!userId) {
            setErrorMsg('Session expired. Please register or login again.');
            return;
        }
        setErrorMsg('');
        setSuccessMsg('');
        try {
            const data = await resendOtp({
                user_id: parseInt(userId),
                purpose: purpose
            });
            if (data.success) {
                setSuccessMsg('A new OTP has been sent.');
                setTimer(30); // reset cooldown
            }
        } catch (err) {
            setErrorMsg(err.message || 'Failed to resend OTP.');
        }
    };

    return (
        <div className="otp-screen">
            {/* Decorative Particles */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="otp-left">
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
            <div className="otp-right">
                <div className="otp-form-container">

                    <div className="otp-step-indicator">
                        <div className="step-header">
                            <span className="step-label">STEP 1 OF 3 &middot; VERIFICATION</span>
                            <span className="step-percent">33%</span>
                        </div>
                        <div className="step-progress-bar">
                            <div className="step-progress-fill" style={{ width: '33%' }}></div>
                        </div>
                    </div>

                    <div className="otp-icon-badge">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ff5e00" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    </div>

                    <h2 className="otp-form-title">
                        Verify your <span className="text-orange">identity</span>.
                    </h2>
                    <p className="otp-form-desc">
                        We've sent a 6-digit verification code to your registered email &amp; phone. Enter it below to continue.
                    </p>

                    {errorMsg && <div className="otp-error-message" style={{ color: '#ef4444', background: '#fef2f2', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px', fontWeight: '600', border: '1.5px solid #fca5a5' }}>{errorMsg}</div>}
                    {successMsg && <div className="otp-success-message" style={{ color: '#16a34a', background: '#f0fdf4', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px', fontWeight: '600', border: '1.5px solid #bbf7d0' }}>{successMsg}</div>}

                    <div className="otp-input-group" onPaste={handlePaste}>
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                inputMode="numeric"
                                maxLength={1}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className={`otp-input ${digit ? 'filled' : ''}`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        className="otp-verify-btn"
                        onClick={handleVerify}
                        disabled={loading}
                    >
                        {loading ? 'Verifying...' : 'Verify & continue'} <span className="arrow">→</span>
                    </button>

                    <div className="otp-resend">
                        {timer > 0 ? (
                            <span className="otp-timer">Resend code in <strong>00:{timer.toString().padStart(2, '0')}</strong></span>
                        ) : (
                            <button className="otp-resend-btn" onClick={handleResend}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="23 4 23 10 17 10" />
                                    <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
                                </svg>
                                Resend code
                            </button>
                        )}
                    </div>

                    <div className="otp-security-note">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00c853" strokeWidth="2">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        End-to-end encrypted &middot; OTP expires in 5 minutes
                    </div>

                    <div className="otp-back-link">
                        <a href="#login">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            Back to sign in
                        </a>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default VerifyOtpScreen;
