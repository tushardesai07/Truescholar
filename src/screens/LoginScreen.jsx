import React, { useState } from 'react';
import { login } from '../lib/api';
import './LoginScreen.css';

const LoginScreen = () => {
    const [emailOrPhone, setEmailOrPhone] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        if (!emailOrPhone || !password) {
            setErrorMsg('Please enter both username and password.');
            return;
        }
        setLoading(true);
        setErrorMsg('');

        // ── BYPASS LOGIN ──────────────────────────────────────────
        if (
            emailOrPhone.trim().toLowerCase() === 'tushardesai1403@gmail.com' &&
            password === '123'
        ) {
            localStorage.setItem('ts_user_id', 'bypass_user_001');
            localStorage.setItem('ts_session_token', 'bypass_session_token_2026');
            localStorage.setItem('ts_user_name', 'Tushar Desai');
            localStorage.setItem('ts_user_email', 'tushardesai1403@gmail.com');
            localStorage.setItem('ts_bypass_mode', '1');
            localStorage.setItem('ts_otp_purpose', 'login');
            setLoading(false);
            window.location.hash = '#verify-otp';
            return;
        }
        // ─────────────────────────────────────────────────────────

        try {
            const data = await login({
                email_or_phone: emailOrPhone,
                password: password,
                remember_me: rememberMe
            });
            
            if (data.success) {
                // Save user details to localStorage for Verification flow
                localStorage.setItem('ts_user_id', data.user_id);
                localStorage.setItem('ts_session_token', data.session_token);
                // Also store a marker for resending OTP purpose
                localStorage.setItem('ts_otp_purpose', 'login');
                
                // Navigate to Verify OTP screen
                window.location.hash = '#verify-otp';
            }
        } catch (err) {
            setErrorMsg(err.message || 'Login failed. Please check credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-screen">
            {/* Decorative Particles for left side */}
            <div className="login-particle lp1"></div>
            <div className="login-particle lp2"></div>
            <div className="login-particle lp3"></div>

            {/* LEFT PANE */}
            <div className="login-left">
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
            <div className="login-right">
                <div className="login-form-container">
                    <h2 className="login-form-title">
                        Welcome back, <span className="text-orange">scholar</span>.
                    </h2>
                    <p className="login-form-desc">
                        Sign in to track your rank, take new assessments, and claim scholarships.
                    </p>

                    <form className="login-form" onSubmit={handleLoginSubmit}>
                        {errorMsg && <div className="login-error-message" style={{ color: '#ef4444', background: '#fef2f2', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px', fontWeight: '600', border: '1.5px solid #fca5a5' }}>{errorMsg}</div>}

                        <div className="form-group">
                            <label>Email or phone</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                        <polyline points="22,6 12,13 2,6" />
                                    </svg>
                                </span>
                                <input
                                    type="text"
                                    placeholder="you@school.edu.in"
                                    value={emailOrPhone}
                                    onChange={(e) => setEmailOrPhone(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <span className="input-icon">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>
                                </span>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-extras">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        className="hidden-checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                    />
                                    <span className="custom-checkbox"></span>
                                    Keep me signed in
                                </label>
                                <div className="show-password" onClick={() => setShowPassword(!showPassword)} style={{ cursor: 'pointer' }}>
                                    {showPassword ? (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                    {showPassword ? 'Hide' : 'Show'}
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="login-submit-btn" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign in'} <span className="arrow">→</span>
                        </button>

                        <a href="#" className="forgot-password">Forgot password?</a>

                        <div className="or-divider">
                            <span>OR CONTINUE WITH</span>
                        </div>

                        <div className="social-buttons">
                            <button type="button" className="social-btn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                                Google
                            </button>
                            <button type="button" className="social-btn">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM14.5422 17.5451C13.4332 18.0641 12.875 18.2562 12 18.2562C11.1091 18.2562 10.5181 18.0401 9.40026 17.5115C8.36109 17.0221 7.42436 15.6568 6.8488 13.882C6.27324 12.1072 6.30232 10.5118 7.02237 9.42171C7.62512 8.50876 8.52843 8.01633 9.49757 8.01633C10.3235 8.01633 11.0264 8.35626 11.667 8.78854C11.7828 8.86657 11.9026 8.94821 12.0232 9.03463C12.1469 8.9458 12.2706 8.86297 12.3904 8.78374C13.0414 8.34425 13.754 8.00192 14.595 8.00192C15.6579 8.00192 16.5986 8.52554 17.1884 9.44458C16.892 9.6101 15.7196 10.3752 15.705 11.9702C15.6888 13.8569 17.3824 14.6548 17.3824 14.6548C17.3824 14.6548 17.0379 15.6796 16.321 16.7115C15.867 17.3627 15.2281 18.0487 14.5422 17.5451ZM14.1504 5.7667C13.4357 5.7667 12.4287 6.36836 11.9216 7.2185C11.4554 8.01166 11.2383 8.9715 11.2383 8.9715C11.2383 8.9715 11.2612 8.9729 11.2995 8.9729C11.7225 8.9729 12.8279 8.84716 13.4542 7.74797C13.8824 6.99221 14.1504 5.7667 14.1504 5.7667Z" />
                                </svg>
                                Apple
                            </button>
                        </div>

                        <div className="login-disclaimer">
                            Protected by AI fraud detection &middot; By signing in you agree to our <u>Terms</u> & <u>Privacy</u>.
                        </div>

                        <div className="login-signup">
                            New to True Scholar? <a href="#register" className="text-orange">Create an account</a>
                        </div>

                    </form>
                </div>
            </div>

        </div>
    );
};

export default LoginScreen;
