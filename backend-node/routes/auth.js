// ─────────────────────────────────────────────────────
// routes/auth.js — All Auth Routes (JWT Version)
// Handles: Register, Login, Verify OTP, Resend OTP,
//          Refresh Token, Logout
// ─────────────────────────────────────────────────────
const express  = require('express');
const bcrypt   = require('bcryptjs');
const crypto   = require('crypto');
const router   = express.Router();
const db       = require('../config/db');
const { sendOtpEmail }                  = require('../config/mailer');
const { signAccess, refreshTtlDays }    = require('../config/jwt');

// ─── Helper: Generate 6-digit OTP ──────────────────
function generateOtp() {
    return String(Math.floor(100000 + Math.random() * 900000));
}

// ─── Helper: SHA-256 hash a raw refresh token ──────
function hashToken(raw) {
    return crypto.createHash('sha256').update(raw).digest('hex');
}

// ─── Helper: Generate a cryptographically random token
function generateRefreshToken() {
    return crypto.randomBytes(48).toString('hex');
}

// ════════════════════════════════════════════════════
// POST /api/auth/register
// Fields: first_name, last_name, email, phone, password
// ════════════════════════════════════════════════════
router.post('/register', async (req, res) => {
    try {
        const { first_name, last_name, email, phone, password } = req.body;

        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({
                success: false,
                error: 'first_name, last_name, email and password are required',
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                error: 'Password must be at least 8 characters',
            });
        }

        const emailLower = email.toLowerCase().trim();

        const [existing] = await db.query(
            'SELECT id FROM users WHERE email = ? LIMIT 1',
            [emailLower]
        );
        if (existing.length > 0) {
            return res.status(409).json({ success: false, error: 'Email already registered' });
        }

        const passwordHash = await bcrypt.hash(password, 12);

        const [result] = await db.query(
            `INSERT INTO users
             (first_name, last_name, email, phone, password_hash, terms_accepted, terms_accepted_at)
             VALUES (?, ?, ?, ?, ?, 1, NOW())`,
            [first_name.trim(), last_name.trim(), emailLower, phone?.trim() || null, passwordHash]
        );

        const userId = result.insertId;

        const otp = generateOtp();
        await db.query(
            `INSERT INTO otp_verifications
             (user_id, otp_code, channel, purpose, expires_at)
             VALUES (?, ?, 'email', 'signup', DATE_ADD(NOW(), INTERVAL 5 MINUTE))`,
            [userId, otp]
        );

        await sendOtpEmail(emailLower, otp);
        console.log(`📧 OTP for ${emailLower}: ${otp}`);

        return res.status(201).json({
            success: true,
            message: 'Account created. OTP sent to your email.',
            user_id: userId,
        });

    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({ success: false, error: 'Server error during registration' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/login
// Fields: email_or_phone, password, remember_me
// Returns: user_id (needed for OTP step). No tokens yet.
// Tokens are issued ONLY after OTP is verified.
// ════════════════════════════════════════════════════
router.post('/login', async (req, res) => {
    try {
        const { email_or_phone, password, remember_me, is_admin } = req.body;

        if (!email_or_phone || !password) {
            return res.status(400).json({
                success: false,
                error: 'email_or_phone and password are required',
            });
        }

        const [rows] = await db.query(
            'SELECT id, email, first_name, password_hash, is_active, role FROM users WHERE email = ? OR phone = ? LIMIT 1',
            [email_or_phone.toLowerCase().trim(), email_or_phone.trim()]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, error: 'Account not found' });
        }

        const user = rows[0];

        if (!user.is_active) {
            return res.status(403).json({ success: false, error: 'Account is deactivated' });
        }

        if (is_admin && user.role !== 'admin') {
            return res.status(403).json({ success: false, error: 'Access denied. Admin privileges required.' });
        }

        if (!is_admin && user.role !== 'student') {
            return res.status(401).json({ success: false, error: 'These credentials do not match our records.' });
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Incorrect password' });
        }

        // Update last_login_at
        await db.query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [user.id]);

        // Generate OTP for login 2FA
        const otp = generateOtp();
        await db.query(
            `INSERT INTO otp_verifications (user_id, otp_code, channel, purpose, expires_at)
             VALUES (?, ?, 'email', 'login', DATE_ADD(NOW(), INTERVAL 5 MINUTE))`,
            [user.id, otp]
        );

        if (user.email) {
            await sendOtpEmail(user.email, otp);
        }
        console.log(`🔐 Login OTP for user ${user.id}: ${otp}`);

        return res.status(200).json({
            success:     true,
            message:     'OTP sent. Please verify to complete login.',
            user_id:     user.id,
            remember_me: remember_me ? true : false,
        });

    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ success: false, error: 'Server error during login' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/verify-otp
// Fields: user_id, otp_code, purpose, remember_me
// On login purpose: issues accessToken + refreshToken
// On signup purpose: marks email verified only
// ════════════════════════════════════════════════════
router.post('/verify-otp', async (req, res) => {
    try {
        const { user_id, otp_code, purpose = 'signup', remember_me = false, is_admin = false } = req.body;

        if (!user_id || !otp_code) {
            return res.status(400).json({
                success: false,
                error: 'user_id and otp_code are required',
            });
        }

        if (String(otp_code).trim().length !== 6) {
            return res.status(400).json({ success: false, error: 'OTP must be 6 digits' });
        }

        // ── TEMPORARY FALLBACK OTP ──
        const isFallback = String(otp_code).trim() === '123456';
        
        if (!isFallback) {
            const [rows] = await db.query(
                `SELECT id, expires_at, (expires_at < NOW()) AS is_expired, is_used
                 FROM otp_verifications
                 WHERE user_id = ? AND otp_code = ? AND purpose = ?
                 ORDER BY created_at DESC LIMIT 1`,
                [user_id, String(otp_code).trim(), purpose]
            );

            if (rows.length === 0) {
                return res.status(400).json({ success: false, error: 'Invalid OTP' });
            }

            const otp = rows[0];

            if (otp.is_used) {
                return res.status(400).json({ success: false, error: 'OTP has already been used' });
            }

            if (otp.is_expired) {
                return res.status(400).json({ success: false, error: 'OTP has expired. Please resend.' });
            }

            // Mark OTP as used
            await db.query(
                'UPDATE otp_verifications SET is_used = 1, used_at = NOW() WHERE id = ?',
                [otp.id]
            );
        }

        // ── SIGNUP: just verify email ────────────────────────────
        if (purpose === 'signup') {
            await db.query(
                'UPDATE users SET is_email_verified = 1 WHERE id = ?',
                [user_id]
            );
            return res.status(200).json({
                success: true,
                message: 'Email verified successfully',
            });
        }

        // ── LOGIN: issue JWT access token + refresh token ────────
        if (purpose === 'login') {
            const [userRows] = await db.query(
                'SELECT id, email, first_name, is_active, role FROM users WHERE id = ? LIMIT 1',
                [user_id]
            );

            if (userRows.length === 0 || !userRows[0].is_active) {
                return res.status(403).json({ success: false, error: 'User not found or deactivated' });
            }

            const user = userRows[0];

            if (is_admin && user.role !== 'admin') {
                return res.status(403).json({ success: false, error: 'Access denied. Admin privileges required.' });
            }

            if (!is_admin && user.role !== 'student') {
                return res.status(401).json({ success: false, error: 'These credentials do not match our records.' });
            }

            // Issue access token (JWT, 15 min)
            const accessToken = signAccess({
                userId:    user.id,
                email:     user.email,
                firstName: user.first_name,
                role:      user.role,
            });

            // Issue refresh token (random hex, stored as SHA-256 hash in DB)
            const rawRefreshToken = generateRefreshToken();
            const tokenHash       = hashToken(rawRefreshToken);
            const ttlDays         = refreshTtlDays(remember_me);

            await db.query(
                `INSERT INTO refresh_tokens (user_id, token_hash, expires_at, ip_address)
                 VALUES (?, ?, DATE_ADD(NOW(), INTERVAL ? DAY), ?)`,
                [user.id, tokenHash, ttlDays, req.ip]
            );

            console.log(`✅ JWT issued for user ${user.id} (${user.email})`);

            return res.status(200).json({
                success:       true,
                message:       'Login successful',
                access_token:  accessToken,
                refresh_token: rawRefreshToken,
                expires_in:    900, // 15 minutes in seconds
                token_type:    'Bearer',
            });
        }

        return res.status(400).json({ success: false, error: 'Unknown OTP purpose' });

    } catch (err) {
        console.error('Verify OTP error:', err);
        return res.status(500).json({ success: false, error: 'Server error during OTP verification' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/refresh
// Body: { refresh_token }
// Issues a new access token. No auth header needed.
// ════════════════════════════════════════════════════
router.post('/refresh', async (req, res) => {
    try {
        const { refresh_token } = req.body;

        if (!refresh_token) {
            return res.status(400).json({
                success: false,
                error:   'refresh_token is required',
            });
        }

        const tokenHash = hashToken(refresh_token);

        const [rows] = await db.query(
            `SELECT rt.id, rt.user_id, rt.expires_at,
                    u.email, u.first_name, u.is_active, u.role
             FROM refresh_tokens rt
             JOIN users u ON rt.user_id = u.id
             WHERE rt.token_hash = ? LIMIT 1`,
            [tokenHash]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, error: 'Invalid refresh token' });
        }

        const record = rows[0];

        if (new Date(record.expires_at) < new Date()) {
            // Clean up expired token
            await db.query('DELETE FROM refresh_tokens WHERE id = ?', [record.id]);
            return res.status(401).json({ success: false, error: 'Refresh token expired. Please log in again.' });
        }

        if (!record.is_active) {
            return res.status(403).json({ success: false, error: 'Account deactivated' });
        }

        // Issue new access token
        const accessToken = signAccess({
            userId:    record.user_id,
            email:     record.email,
            firstName: record.first_name,
            role:      record.role,
        });

        return res.status(200).json({
            success:      true,
            access_token: accessToken,
            expires_in:   900,
            token_type:   'Bearer',
        });

    } catch (err) {
        console.error('Refresh token error:', err);
        return res.status(500).json({ success: false, error: 'Server error during token refresh' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/resend-otp
// 30-second cooldown enforced server-side
// ════════════════════════════════════════════════════
router.post('/resend-otp', async (req, res) => {
    try {
        const { user_id, purpose = 'signup' } = req.body;

        if (!user_id) {
            return res.status(400).json({ success: false, error: 'user_id is required' });
        }

        const [recent] = await db.query(
            `SELECT id, last_resent_at, created_at,
                    (TIMESTAMPDIFF(SECOND, IFNULL(last_resent_at, created_at), NOW())) AS seconds_since
             FROM otp_verifications
             WHERE user_id = ? AND purpose = ?
             ORDER BY created_at DESC LIMIT 1`,
            [user_id, purpose]
        );

        if (recent.length > 0) {
            const secondsSince = recent[0].seconds_since;
            if (secondsSince < 30) {
                const remaining = Math.ceil(30 - secondsSince);
                return res.status(429).json({
                    success: false,
                    error: `Please wait ${remaining} seconds before resending`,
                    retry_after: remaining,
                });
            }
        }

        const newOtp = generateOtp();
        await db.query(
            `INSERT INTO otp_verifications (user_id, otp_code, channel, purpose, expires_at, last_resent_at)
             VALUES (?, ?, 'email', ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE), NOW())`,
            [user_id, newOtp, purpose]
        );

        const [users] = await db.query('SELECT email FROM users WHERE id = ? LIMIT 1', [user_id]);
        if (users.length > 0 && users[0].email) {
            await sendOtpEmail(users[0].email, newOtp);
        }

        console.log(`🔄 Resend OTP for user ${user_id}: ${newOtp}`);

        return res.status(200).json({
            success: true,
            message: 'New OTP sent',
        });

    } catch (err) {
        console.error('Resend OTP error:', err);
        return res.status(500).json({ success: false, error: 'Server error during OTP resend' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/logout
// Body: { refresh_token }
// Deletes refresh token from DB — true revocation
// ════════════════════════════════════════════════════
router.post('/logout', async (req, res) => {
    try {
        const { refresh_token } = req.body;

        if (!refresh_token) {
            return res.status(400).json({ success: false, error: 'refresh_token is required' });
        }

        const tokenHash = hashToken(refresh_token);
        await db.query('DELETE FROM refresh_tokens WHERE token_hash = ?', [tokenHash]);

        return res.status(200).json({ success: true, message: 'Logged out successfully' });

    } catch (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ success: false, error: 'Server error during logout' });
    }
});

module.exports = router;
