// ─────────────────────────────────────────────────────
// src/lib/api.js — React API Helper
// All fetch() calls to the Node.js backend go here
// ─────────────────────────────────────────────────────

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ─── Helper: get session token from localStorage ───
const getToken = () => localStorage.getItem('ts_token');

// ─── Generic fetch wrapper ─────────────────────────
async function request(endpoint, method = 'GET', body = null, auth = false) {
    const headers = { 'Content-Type': 'application/json' };

    if (auth && getToken()) {
        headers['Authorization'] = `Bearer ${getToken()}`;
    }

    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    const res  = await fetch(`${BASE_URL}${endpoint}`, options);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.error || 'API request failed');
    }

    return data;
}

// ════════════════════════════════════════════════════
// AUTH API CALLS
// ════════════════════════════════════════════════════

/**
 * Register new student
 * Called from RegisterScreen.jsx
 * @param {Object} body - { first_name, last_name, email, phone, password }
 */
export const register = (body) =>
    request('/auth/register', 'POST', body);

/**
 * Login existing student
 * Called from LoginScreen.jsx
 * @param {Object} body - { email_or_phone, password, remember_me }
 */
export const login = (body) =>
    request('/auth/login', 'POST', body);

/**
 * Verify 6-digit OTP
 * Called from VerifyOtpScreen.jsx
 * @param {Object} body - { user_id, otp_code, purpose }
 */
export const verifyOtp = (body) =>
    request('/auth/verify-otp', 'POST', body);

/**
 * Resend OTP (30s cooldown enforced server-side)
 * Called from the "Resend code" button in VerifyOtpScreen.jsx
 * @param {Object} body - { user_id, purpose }
 */
export const resendOtp = (body) =>
    request('/auth/resend-otp', 'POST', body);

/**
 * Logout — invalidates session
 * @param {string} token - session token from localStorage
 */
export const logout = () =>
    request('/auth/logout', 'POST', null, true);

/**
 * Admin Login
 * Called from AdminLoginScreen.jsx
 * @param {Object} body - { work_email, password, trust_device }
 */
export const adminLogin = (body) =>
    request('/admin/login', 'POST', body);

