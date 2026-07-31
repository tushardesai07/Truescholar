// ─────────────────────────────────────────────────────
// src/lib/api.js — React API Helper (JWT Version)
// • All API calls send the JWT access token
// • On 401 TOKEN_EXPIRED → silently refreshes and retries once
// • On refresh failure → clears tokens and throws
// ─────────────────────────────────────────────────────
import {
    getAccessToken,
    getRefreshToken,
    saveTokens,
    clearTokens,
} from './auth';

const BASE_URL = import.meta.env.VITE_API_URL || 'https://truescholar.atlantechglobal.com/api';

// ─── Refresh the access token silently ─────────────
let _refreshPromise = null; // deduplicate concurrent refresh calls

async function refreshAccessToken() {
    // If a refresh is already in flight, wait for the same promise
    if (_refreshPromise) return _refreshPromise;

    _refreshPromise = (async () => {
        const refreshToken = getRefreshToken();
        if (!refreshToken) throw new Error('No refresh token available. Please log in.');

        const res  = await fetch(`${BASE_URL}/auth/refresh`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json' },
            body:    JSON.stringify({ refresh_token: refreshToken }),
        });

        const data = await res.json();

        if (!res.ok || !data.access_token) {
            clearTokens();
            throw new Error('Session expired. Please log in again.');
        }

        // Save new access token (keep same refresh token)
        saveTokens(data.access_token, refreshToken);
        return data.access_token;
    })();

    try {
        return await _refreshPromise;
    } finally {
        _refreshPromise = null;
    }
}

// ─── Generic fetch wrapper with silent refresh ──────
async function request(endpoint, method = 'GET', body = null, auth = false) {
    const headers = { 'Content-Type': 'application/json' };

    if (auth) {
        const token = getAccessToken();
        if (token) headers['Authorization'] = `Bearer ${token}`;
    }

    const options = { method, headers };
    if (body) options.body = JSON.stringify(body);

    let res  = await fetch(`${BASE_URL}${endpoint}`, options);
    let data = await res.json();

    // ── Silent refresh on expired access token ──────
    if (res.status === 401 && data.code === 'TOKEN_EXPIRED' && auth) {
        try {
            const newToken = await refreshAccessToken();
            // Retry original request with new token
            options.headers['Authorization'] = `Bearer ${newToken}`;
            res  = await fetch(`${BASE_URL}${endpoint}`, options);
            data = await res.json();
        } catch (refreshErr) {
            // Refresh failed — redirect to login
            clearTokens();
            window.location.hash = '#login';
            throw new Error('Session expired. Please log in again.');
        }
    }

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
 * @param {{ first_name, last_name, email, phone, password }} body
 */
export const register = (body) =>
    request('/auth/register', 'POST', body);

/**
 * Login — triggers OTP send. No tokens issued yet.
 * @param {{ email_or_phone, password, remember_me }} body
 */
export const login = (body) =>
    request('/auth/login', 'POST', body);

/**
 * Verify 6-digit OTP.
 * For login purpose: returns { access_token, refresh_token }.
 * @param {{ user_id, otp_code, purpose, remember_me }} body
 */
export const verifyOtp = (body) =>
    request('/auth/verify-otp', 'POST', body);

/**
 * Resend OTP (30s cooldown enforced server-side)
 * @param {{ user_id, purpose }} body
 */
export const resendOtp = (body) =>
    request('/auth/resend-otp', 'POST', body);

/**
 * Logout — deletes refresh token from DB (true revocation)
 * @param {string} refreshToken - raw refresh token
 */
export const logout = (refreshToken) =>
    request('/auth/logout', 'POST', { refresh_token: refreshToken });

/**
 * Admin Login
 * @param {{ user_id, work_email, password, trust_device, two_factor_code }} body
 */
export const adminLogin = (body) => {
    if (body.two_factor_code) {
        // Step 2: Verify OTP
        return request('/auth/verify-otp', 'POST', {
            user_id:     body.user_id,
            otp_code:    body.two_factor_code,
            purpose:     'login',
            remember_me: body.trust_device,
            is_admin:    true,
        });
    } else {
        // Step 1: Login & Send OTP
        return request('/auth/login', 'POST', {
            email_or_phone: body.work_email,
            password:       body.password,
            remember_me:    body.trust_device,
            is_admin:       true,
        });
    }
};
