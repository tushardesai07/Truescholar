// ─────────────────────────────────────────────────────
// middleware/authenticateJWT.js
// Replaces validateSession.js — no DB hit on every request.
// Verifies the JWT access token from Authorization header.
// No fallback. Returns 401 on any failure.
// ─────────────────────────────────────────────────────
const { verifyAccess } = require('../config/jwt');

const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            error:   'No access token provided',
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const decoded = verifyAccess(token);

        // Attach user info to request — no DB query needed
        req.user = {
            id:        parseInt(decoded.sub, 10),
            email:     decoded.email,
            firstName: decoded.firstName,
            role:      decoded.role,
        };

        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                error:   'Access token expired',
                code:    'TOKEN_EXPIRED',
            });
        }
        return res.status(401).json({
            success: false,
            error:   'Invalid access token',
        });
    }
};

module.exports = authenticateJWT;
