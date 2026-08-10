# TrueScholar AI Project Handover Documentation

This document serves as a comprehensive technical guide for developers taking over the **TrueScholar AI** project. It details the system architecture, frontend and backend tech stacks, routing structures, database schemas, authentication flow, and steps to run the application locally.

---

## 📁 1. Project Directory Overview

The project is structured as a monorepo-style repository containing both the React frontend and Node.js backend:

*   **Root Folder**: Contains the React + Vite frontend source code.
    *   [`src/`](file:///home/tushar/Truescholar/src): Core React application code.
        *   [`src/screens/`](file:///home/tushar/Truescholar/src/screens): Auth, verification, and landing pages.
        *   [`src/student/`](file:///home/tushar/Truescholar/src/student): Student pages (Dashboard, Leaderboard, etc.).
        *   [`src/admin/`](file:///home/tushar/Truescholar/src/admin): Admin console screens.
        *   [`src/components/`](file:///home/tushar/Truescholar/src/components): Shared UI components like [`StudentSidebar.jsx`](file:///home/tushar/Truescholar/src/components/StudentSidebar.jsx).
        *   [`src/lib/`](file:///home/tushar/Truescholar/src/lib): Client-side API request wrappers and authentication helpers.
        *   [`src/App.jsx`](file:///home/tushar/Truescholar/src/App.jsx): Main routing controller.
    *   [`backend-node/`](file:///home/tushar/Truescholar/backend-node): Node.js + Express API server.
        *   [`config/`](file:///home/tushar/Truescholar/backend-node/config): Database connection pool, JWT configs, and SMTP mailer.
        *   [`routes/`](file:///home/tushar/Truescholar/backend-node/routes): Route handlers (principally [`auth.js`](file:///home/tushar/Truescholar/backend-node/routes/auth.js)).
        *   [`middleware/`](file:///home/tushar/Truescholar/backend-node/middleware): Express request validation middlewares.

---

## 🛠️ 2. Technology Stack

### Frontend
*   **Core**: React 19 (using JSX), Vite (Bundler).
*   **Styling**: Custom CSS files (no utility CSS frameworks like Tailwind are used by default; styles are scoped in matching `.css` files).
*   **Routing**: Custom router in [`src/App.jsx`](file:///home/tushar/Truescholar/src/App.jsx) listening to standard browser paths and `hashchange` events.
*   **Code Loading**: React lazy loading (`lazy()`, `Suspense`) to chunk pages on demand.

### Backend
*   **Core**: Node.js + Express.
*   **Database Client**: `mysql2/promise` (connection pooling).
*   **Authentication**: JWT (`jsonwebtoken`) for short-lived access, bcryptjs for password hashing, and custom cryptographically secure tokens for sessions/refresh tokens.
*   **Mailing Service**: Nodemailer (configured for SMTP/cPanel).

---

## 🗄️ 3. Database Schema

The database is built on **MySQL** (configured for remote cPanel hosting).

> [!WARNING]
> The current production backend expects a `refresh_tokens` table which is missing in the initial SQL script ([`backend-node/schema.sql`](file:///home/tushar/Truescholar/backend-node/schema.sql)). Below is the complete SQL schema to initialize the database:

```sql
-- 1. Users Table
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `phone` VARCHAR(20) DEFAULT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `auth_provider` ENUM('email', 'google', 'apple') DEFAULT 'email',
  `role` ENUM('student', 'admin') DEFAULT 'student',
  `terms_accepted` TINYINT(1) NOT NULL DEFAULT 0,
  `terms_accepted_at` DATETIME DEFAULT NULL,
  `is_email_verified` TINYINT(1) DEFAULT 0,
  `is_phone_verified` TINYINT(1) DEFAULT 0,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `last_login_at` DATETIME DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. OTP Verifications Table
CREATE TABLE IF NOT EXISTS `otp_verifications` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NOT NULL,
  `otp_code` VARCHAR(10) NOT NULL,
  `channel` VARCHAR(20) DEFAULT 'email',
  `purpose` VARCHAR(50) DEFAULT 'signup',
  `expires_at` DATETIME NOT NULL,
  `is_used` TINYINT(1) DEFAULT 0,
  `used_at` DATETIME DEFAULT NULL,
  `last_resent_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Sessions Table (Legacy Session-based auth fallback)
CREATE TABLE IF NOT EXISTS `sessions` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NOT NULL,
  `session_token` VARCHAR(255) NOT NULL UNIQUE,
  `remember_me` TINYINT(1) DEFAULT 0,
  `expires_at` DATETIME NOT NULL,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Refresh Tokens Table (Used by the JWT Flow)
CREATE TABLE IF NOT EXISTS `refresh_tokens` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT UNSIGNED NOT NULL,
  `token_hash` VARCHAR(255) NOT NULL UNIQUE,
  `expires_at` DATETIME NOT NULL,
  `ip_address` VARCHAR(45) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 🔒 4. Authentication & Security Flow

TrueScholar AI implements a stateless **JWT authentication flow with refresh tokens** backed by a **2FA OTP check** for signups and logins.

```mermaid
sequenceDiagram
    participant User as React Frontend
    participant Server as Express Backend
    participant DB as MySQL DB

    User->>Server: POST /api/auth/login (email/phone, pass)
    Server->>DB: Query User & Check Hash
    Server->>DB: Generate & Store OTP
    Server->>User: 200 OTP Sent (returns user_id)
    User->>Server: POST /api/auth/verify-otp (otp_code, purpose="login")
    alt OTP is valid (or fallback 123456)
        Server->>Server: Generate JWT Access Token (expires in 15m)
        Server->>Server: Generate Refresh Token (random 48-byte hex)
        Server->>DB: Store SHA-256 hash of Refresh Token
        Server->>User: Return Access Token & Refresh Token
    else OTP is invalid
        Server->>User: 400 Invalid OTP
    end
```

### Key Token Handling in Frontend ([`src/lib/auth.js`](file:///home/tushar/Truescholar/src/lib/auth.js))
*   **Access Token (`ts_access_token`)**: Kept in `sessionStorage` (automatically cleared when the browser tab is closed). Sent via the `Authorization: Bearer <token>` header.
*   **Refresh Token (`ts_refresh_token`)**: Kept in `localStorage` (persists across sessions/tabs). Used to fetch a new access token when it expires.
*   **Silent Token Refresh**: Handled automatically in [`src/lib/api.js`](file:///home/tushar/Truescholar/src/lib/api.js). When any protected request fails with `401 TOKEN_EXPIRED`, the API client pauses, triggers a refresh request to `/auth/refresh` using the stored refresh token, updates the keys, and retries the original request.

---

## 🛣️ 5. Routing Structure

### Frontend Routing ([`src/App.jsx`](file:///home/tushar/Truescholar/src/App.jsx))
Routing supports both **hash-based** (e.g. `/#login`) and **HTML5 path-based** (e.g. `/login`) URLs.

| Path Route | Hash Route | Component / Screen |
| :--- | :--- | :--- |
| `/olympic` | `#how-it-works` / `#features` | `OlympicMetric.jsx` (Landing Screen) |
| `/login` | `#login` | `LoginScreen.jsx` |
| `/register` | `#register` | `RegisterScreen.jsx` |
| — | `#verify-otp` | `VerifyOtpScreen.jsx` (2FA / Verification) |
| — | `#welcome` | `WelcomeScreen.jsx` (Onboarding Welcome) |
| — | `#academic-info` | `AcademicInfoScreen.jsx` |
| — | `#interests` | `InterestsScreen.jsx` |
| — | `#profile-complete` | `ProfileCompleteScreen.jsx` |
| `/dashboard` | `#student-dashboard` | `StudentDashboard.jsx` |
| `/assessments`| `#assessments` | `AssessmentsScreen.jsx` |
| `/results` | `#results` | `ResultsScreen.jsx` |
| `/leaderboard`| `#student-leaderboard`| `LeaderboardScreen.jsx` |
| `/scholarships`| `#student-scholarships`| `ScholarshipsScreen.jsx` |
| `/certificates`| `#certificates` | `CertificatesScreen.jsx` |
| `/profile` | `#profile` | `ProfileScreen.jsx` |
| `/settings` | `#settings` | `SettingsScreen.jsx` |
| `/admin` | `#admin` / `#admin-login` | `AdminLoginScreen.jsx` |
| `/admin/dashboard` | `#admin-dashboard` | `AdminDashboardScreen.jsx` |
| `/admin/students` | `#admin-students` | `AdminStudentsScreen.jsx` |
| `/admin/assessments` | `#admin-assessments` | `AdminAssessmentsScreen.jsx` |

---

## 🌐 6. Backend API Routes ([`backend-node/routes/auth.js`](file:///home/tushar/Truescholar/backend-node/routes/auth.js))

The API server mounts all routes under `/api/auth`.

### `POST /api/auth/register`
*   **Body**: `{ first_name, last_name, email, phone, password }`
*   **Action**: Inserts user into `users`, generates and emails a 6-digit OTP code, returns `user_id`.

### `POST /api/auth/login`
*   **Body**: `{ email_or_phone, password, remember_me, is_admin }`
*   **Action**: Verifies credentials and generates a 6-digit OTP code sent via mail. Returns `user_id` and does not issue tokens yet.

### `POST /api/auth/verify-otp`
*   **Body**: `{ user_id, otp_code, purpose ("signup" or "login"), remember_me, is_admin }`
*   **Action**: Verifies the OTP.
    *   *If Signup*: Updates `is_email_verified = 1` in `users`.
    *   *If Login*: Returns the signed JWT `access_token` and `refresh_token`.
    *   *Fallback*: Input code `123456` passes verification directly (for development/testing).

### `POST /api/auth/refresh`
*   **Body**: `{ refresh_token }`
*   **Action**: Takes the raw refresh token, hashes it, checks DB for a matching unexpired token, and returns a new signed JWT `access_token`.

### `POST /api/auth/resend-otp`
*   **Body**: `{ user_id, purpose }`
*   **Action**: Regenerates and mails a new OTP. Enforces a **30-second cooldown** client-wise and server-wise.

### `POST /api/auth/logout`
*   **Body**: `{ refresh_token }`
*   **Action**: Hashes the refresh token and deletes it from `refresh_tokens` table.

---

## ⚡ 7. Local Setup Instructions

### 1. Database Setup
1. Log in to your MySQL database.
2. Run the SQL schema provided in **Section 3** above to initialize the database tables.

### 2. Backend Config
1. Go to the `backend-node/` directory.
2. Copy `.env.example` to `.env`.
3. Configure your environment variables:
   *   `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` matching your remote/local MySQL server.
   *   `JWT_SECRET` (at least 32 characters long).
   *   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` for Nodemailer setup.
4. Run npm install and start the server:
   ```bash
   npm install
   npm run dev
   ```

### 3. Frontend Config
1. Go to the root directory.
2. Copy `.env` (or create it if it doesn't exist) and set your API base endpoint:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Run npm install and launch the Vite client:
   ```bash
   npm install
   npm run dev
   ```
