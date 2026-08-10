// ─────────────────────────────────────────────────────
// server.js — TrueScholar AI Backend Entry Point
// Node.js + Express + MySQL (cPanel)
// ─────────────────────────────────────────────────────
require('dotenv').config();

// ── JWT startup guard — must run before anything else ─
// This will call process.exit(1) if JWT_SECRET is missing/weak
require('./config/jwt');

const express = require('express');
const cors    = require('cors');
const app     = express();

// ─── Middleware ─────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS — allow React frontend to call this API
const allowedOrigins = process.env.FRONTEND_URL 
    ? process.env.FRONTEND_URL.split(',') 
    : ['https://truescholar.atlantechglobal.com'];

app.use(cors({
    origin: allowedOrigins,
    methods:        ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials:    true,
}));

// ─── Routes ──────────────────────────────────────────
app.use('/api/auth', require('./routes/auth'));

// ─── Health check ────────────────────────────────────
app.get('/', (req, res) => {
    res.json({
        success: true,
        app:     'TrueScholar AI Backend',
        version: '1.0.0',
        status:  'running',
        auth:    'JWT (HS256)',
        time:    new Date().toISOString(),
    });
});

// ─── 404 Handler ─────────────────────────────────────
app.use((req, res) => {
    res.status(404).json({ success: false, error: `Route ${req.method} ${req.path} not found` });
});

// ─── Global Error Handler ────────────────────────────
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
});

// ─── Start Server ────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n🚀 TrueScholar backend running on http://localhost:${PORT}`);
    console.log(`   ENV:  ${process.env.NODE_ENV || 'development'}`);
    console.log(`   DB:   ${process.env.DB_NAME} @ ${process.env.DB_HOST}`);
    console.log(`   Auth: JWT (HS256, 15min access / 7-30d refresh)\n`);
});
