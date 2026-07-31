// ─────────────────────────────────────────────────────
// config/jwt.js — Production JWT Helpers
// No fallback. Server crashes on bad/missing secret.
// ─────────────────────────────────────────────────────
const jwt = require('jsonwebtoken');

const SECRET = process.env.JWT_SECRET;

// ── Startup guard — fail fast ────────────────────────
if (!SECRET || SECRET.length < 32) {
    console.error('\n❌ FATAL: JWT_SECRET is missing or too short (min 32 chars).');
    console.error('   Set JWT_SECRET in your .env file and restart.\n');
    process.exit(1);
}

const ACCESS_EXPIRES = '15m'; // short-lived access token

/**
 * Sign an access token.
 * @param {{ userId, email, firstName, role }} payload
 * @returns {string} signed JWT
 */
function signAccess(payload) {
    return jwt.sign(
        {
            sub:       String(payload.userId),
            email:     payload.email,
            firstName: payload.firstName,
            role:      payload.role || 'student',
        },
        SECRET,
        { expiresIn: ACCESS_EXPIRES, algorithm: 'HS256' }
    );
}

/**
 * Verify an access token. Throws on invalid/expired.
 * @param {string} token
 * @returns {object} decoded payload
 */
function verifyAccess(token) {
    return jwt.verify(token, SECRET, { algorithms: ['HS256'] });
}

/**
 * Returns refresh token TTL in days based on rememberMe flag.
 * @param {boolean} rememberMe
 * @returns {number}
 */
function refreshTtlDays(rememberMe) {
    return rememberMe ? 30 : 7;
}

module.exports = { signAccess, verifyAccess, refreshTtlDays };
