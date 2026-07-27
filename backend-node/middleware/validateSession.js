// ─────────────────────────────────────────────────────
// middleware/validateSession.js
// Checks the session token in Authorization header
// Usage: add validateSession to any protected route
// ─────────────────────────────────────────────────────
const db = require('../config/db');

const validateSession = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, error: 'No session token provided' });
    }

    const token = authHeader.split(' ')[1];

    try {
        const [rows] = await db.query(
            `SELECT s.user_id, s.expires_at, s.is_active, u.first_name, u.email
             FROM sessions s
             JOIN users u ON s.user_id = u.id
             WHERE s.session_token = ? LIMIT 1`,
            [token]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, error: 'Invalid session' });
        }

        const session = rows[0];

        if (!session.is_active) {
            return res.status(401).json({ success: false, error: 'Session has been revoked' });
        }

        if (new Date(session.expires_at) < new Date()) {
            return res.status(401).json({ success: false, error: 'Session expired. Please log in again.' });
        }

        // Update last_used_at
        await db.query(
            'UPDATE sessions SET last_used_at = NOW() WHERE session_token = ?',
            [token]
        );

        // Attach user info to request
        req.user = {
            id:         session.user_id,
            first_name: session.first_name,
            email:      session.email,
        };

        next();
    } catch (err) {
        console.error('Session validation error:', err);
        return res.status(500).json({ success: false, error: 'Server error during session validation' });
    }
};

module.exports = validateSession;
