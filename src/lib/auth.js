// ─────────────────────────────────────────────────────
// src/lib/auth.js — Frontend Auth Token Helpers
// Single source of truth for token storage/retrieval.
// Access token  → sessionStorage (cleared on tab close)
// Refresh token → localStorage   (persists across tabs)
// ─────────────────────────────────────────────────────

const ACCESS_KEY  = 'ts_access_token';
const REFRESH_KEY = 'ts_refresh_token';

/**
 * Save tokens after successful OTP verification.
 * @param {string}  accessToken
 * @param {string}  refreshToken
 */
export function saveTokens(accessToken, refreshToken) {
    sessionStorage.setItem(ACCESS_KEY,  accessToken);
    localStorage.setItem(REFRESH_KEY,   refreshToken);
}

/**
 * Clear all auth tokens (call on logout or session error).
 */
export function clearTokens() {
    sessionStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
    // Also clear legacy keys from old session-based auth
    localStorage.removeItem('ts_session_token');
    localStorage.removeItem('ts_user_id');
    localStorage.removeItem('ts_user_name');
    localStorage.removeItem('ts_user_email');
    localStorage.removeItem('ts_otp_purpose');
}

/**
 * Get the current access token.
 * @returns {string|null}
 */
export function getAccessToken() {
    return sessionStorage.getItem(ACCESS_KEY);
}

/**
 * Get the current refresh token.
 * @returns {string|null}
 */
export function getRefreshToken() {
    return localStorage.getItem(REFRESH_KEY);
}

/**
 * Check if the user appears to be authenticated
 * (has a refresh token — access token may be expired and will be silently refreshed).
 * @returns {boolean}
 */
export function isAuthenticated() {
    return Boolean(getRefreshToken());
}

/**
 * Decode the JWT access token to get user profile data.
 * @returns {object|null} { id, email, firstName, role } or null if invalid
 */
export function getUserProfile() {
    const token = getAccessToken();
    if (!token) return null;

    try {
        const payloadBase64 = token.split('.')[1];
        if (!payloadBase64) return null;

        const payloadJson = atob(payloadBase64);
        const decoded = JSON.parse(payloadJson);

        return {
            id:        decoded.sub,
            email:     decoded.email,
            firstName: decoded.firstName,
            role:      decoded.role,
        };
    } catch (e) {
        console.error('Failed to decode JWT:', e);
        return null;
    }
}
