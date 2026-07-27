// ─────────────────────────────────────────────────────
// routes/auth.js — All Auth Routes
// Handles: Register, Login, Verify OTP, Resend OTP
// ─────────────────────────────────────────────────────
const express  = require('express');
const bcrypt   = require('bcryptjs');
const router   = express.Router();
const db       = require('../config/db');
const { sendOtpEmail } = require('../config/mailer');

// ─── Helper: Generate 6-digit OTP ──────────────────
function generateOtp() {
    return String(Math.floor(100000 + Math.random() * 900000));
}

// ════════════════════════════════════════════════════
// POST /api/auth/register
// Fields from RegisterScreen.jsx:
//   first_name, last_name, email, phone, password
// ════════════════════════════════════════════════════
router.post('/register', async (req, res) => {
    try {
        const { first_name, last_name, email, phone, password } = req.body;

        // --- Validate required fields ---
        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({ success: false, error: 'first_name, last_name, email and password are required' });
        }

        if (password.length < 8) {
            return res.status(400).json({ success: false, error: 'Password must be at least 8 characters' });
        }

        const emailLower = email.toLowerCase().trim();

        // --- Check if email already exists ---
        const [existing] = await db.query(
            'SELECT id FROM users WHERE email = ? LIMIT 1',
            [emailLower]
        );
        if (existing.length > 0) {
            return res.status(409).json({ success: false, error: 'Email already registered' });
        }

        // --- Hash password with bcrypt (cost=12) ---
        const passwordHash = await bcrypt.hash(password, 12);

        // --- Insert user into users table ---
        const [result] = await db.query(
            `INSERT INTO users
             (first_name, last_name, email, phone, password_hash, terms_accepted, terms_accepted_at)
             VALUES (?, ?, ?, ?, ?, 1, NOW())`,
            [first_name.trim(), last_name.trim(), emailLower, phone?.trim() || null, passwordHash]
        );

        const userId = result.insertId;

        // --- Generate OTP for email verification (Expires in 5 minutes via MySQL DATE_ADD) ---
        const otp = generateOtp();

        await db.query(
            `INSERT INTO otp_verifications
             (user_id, otp_code, channel, purpose, expires_at)
             VALUES (?, ?, 'email', 'signup', DATE_ADD(NOW(), INTERVAL 5 MINUTE))`,
            [userId, otp]
        );

        // --- Send OTP via Email ---
        await sendOtpEmail(emailLower, otp);
        console.log(`📧 OTP for ${emailLower}: ${otp}`);

        return res.status(201).json({
            success: true,
            message: 'Account created. OTP sent to your email.',
            user_id: userId,
            dev_otp: process.env.NODE_ENV === 'development' ? otp : undefined,
        });

    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({ success: false, error: 'Server error during registration' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/login
// Fields from LoginScreen.jsx:
//   email_or_phone, password, remember_me (checkbox)
// ════════════════════════════════════════════════════
router.post('/login', async (req, res) => {
    try {
        const { email_or_phone, password, remember_me } = req.body;

        if (!email_or_phone || !password) {
            return res.status(400).json({ success: false, error: 'email_or_phone and password are required' });
        }

        // --- Find user by email OR phone ---
        const [rows] = await db.query(
            'SELECT id, email, password_hash, is_active, is_email_verified FROM users WHERE email = ? OR phone = ? LIMIT 1',
            [email_or_phone.toLowerCase().trim(), email_or_phone.trim()]
        );

        if (rows.length === 0) {
            return res.status(401).json({ success: false, error: 'Account not found' });
        }

        const user = rows[0];

        if (!user.is_active) {
            return res.status(403).json({ success: false, error: 'Account is deactivated' });
        }

        // --- Verify password ---
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Incorrect password' });
        }

        // --- Create session token ---
        const sessionToken = require('crypto').randomBytes(32).toString('hex');
        const days = remember_me ? 30 : 1;

        await db.query(
            `INSERT INTO sessions (user_id, session_token, remember_me, expires_at, ip_address)
             VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL ? DAY), ?)`,
            [user.id, sessionToken, remember_me ? 1 : 0, days, req.ip]
        );

        // Update last_login_at
        await db.query('UPDATE users SET last_login_at = NOW() WHERE id = ?', [user.id]);

        // --- OTP for login (send to email) ---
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
            success: true,
            message: 'OTP sent. Please verify to complete login.',
            user_id: user.id,
            session_token: sessionToken,
            dev_otp: process.env.NODE_ENV === 'development' ? otp : undefined,
        });

    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ success: false, error: 'Server error during login' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/verify-otp
// Fields from VerifyOtpScreen.jsx:
//   user_id, otp_code (6-digit), purpose
// ════════════════════════════════════════════════════
router.post('/verify-otp', async (req, res) => {
    try {
        const { user_id, otp_code, purpose = 'signup' } = req.body;

        if (!user_id || !otp_code) {
            return res.status(400).json({ success: false, error: 'user_id and otp_code are required' });
        }

        if (String(otp_code).trim().length !== 6) {
            return res.status(400).json({ success: false, error: 'OTP must be 6 digits' });
        }

        // --- Fetch latest unused OTP for this user ---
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

        // Check expiry using MySQL native server time comparison
        if (otp.is_expired) {
            return res.status(400).json({ success: false, error: 'OTP has expired. Please resend.' });
        }

        // --- Mark OTP as used ---
        await db.query(
            'UPDATE otp_verifications SET is_used = 1, used_at = NOW() WHERE id = ?',
            [otp.id]
        );

        // --- Mark user as verified ---
        if (purpose === 'signup') {
            await db.query(
                'UPDATE users SET is_email_verified = 1 WHERE id = ?',
                [user_id]
            );
        }

        return res.status(200).json({
            success: true,
            message: 'OTP verified successfully',
        });

    } catch (err) {
        console.error('Verify OTP error:', err);
        return res.status(500).json({ success: false, error: 'Server error during OTP verification' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/resend-otp
// Handles the "Resend code" button in VerifyOtpScreen.jsx
// 30-second cooldown enforced server-side
// ════════════════════════════════════════════════════
router.post('/resend-otp', async (req, res) => {
    try {
        const { user_id, purpose = 'signup' } = req.body;

        if (!user_id) {
            return res.status(400).json({ success: false, error: 'user_id is required' });
        }

        // --- Check 30-second cooldown ---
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

        // --- Generate new OTP ---
        const newOtp = generateOtp();

        await db.query(
            `INSERT INTO otp_verifications (user_id, otp_code, channel, purpose, expires_at, last_resent_at)
             VALUES (?, ?, 'email', ?, DATE_ADD(NOW(), INTERVAL 5 MINUTE), NOW())`,
            [user_id, newOtp, purpose]
        );

        // Fetch user email to send
        const [users] = await db.query('SELECT email FROM users WHERE id = ? LIMIT 1', [user_id]);
        if (users.length > 0 && users[0].email) {
            await sendOtpEmail(users[0].email, newOtp);
        }

        console.log(`🔄 Resend OTP for user ${user_id}: ${newOtp}`);

        return res.status(200).json({
            success: true,
            message: 'New OTP sent',
            dev_otp: process.env.NODE_ENV === 'development' ? newOtp : undefined,
        });

    } catch (err) {
        console.error('Resend OTP error:', err);
        return res.status(500).json({ success: false, error: 'Server error during OTP resend' });
    }
});

// ════════════════════════════════════════════════════
// POST /api/auth/logout
// Invalidates the session token
// ════════════════════════════════════════════════════
router.post('/logout', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(400).json({ success: false, error: 'No session token provided' });
        }
        await db.query(
            'UPDATE sessions SET is_active = 0 WHERE session_token = ?',
            [token]
        );
        return res.status(200).json({ success: true, message: 'Logged out successfully' });
    } catch (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ success: false, error: 'Server error during logout' });
    }
});

module.exports = router;
