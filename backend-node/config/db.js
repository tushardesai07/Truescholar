// ─────────────────────────────────────────────────────
// db.js — MySQL Connection Pool
// Connects to your cPanel MySQL database using mysql2
// ─────────────────────────────────────────────────────
const mysql = require('mysql2/promise');
require('dotenv').config();

// Create a connection pool (more efficient than single connection)
const pool = mysql.createPool({
    host:               process.env.DB_HOST     || 'localhost',
    port:               parseInt(process.env.DB_PORT) || 3306,
    user:               process.env.DB_USER,
    password:           process.env.DB_PASSWORD,
    database:           process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit:    10,        // max 10 concurrent DB connections
    queueLimit:         0,
    charset:            'utf8mb4',
});

// Test connection on startup
pool.getConnection()
    .then(conn => {
        console.log('✅ MySQL connected to:', process.env.DB_NAME);
        conn.release();
    })
    .catch(err => {
        console.error('❌ MySQL connection failed:', err.message);
        process.exit(1); // Stop server if DB is unreachable
    });

module.exports = pool;
