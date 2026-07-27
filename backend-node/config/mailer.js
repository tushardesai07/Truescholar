// ─────────────────────────────────────────────────────
// mailer.js — Nodemailer Email Service for TrueScholar AI
// Configured for cPanel / custom SMTP / Gmail
// ─────────────────────────────────────────────────────
const nodemailer = require('nodemailer');
require('dotenv').config();

const port = parseInt(process.env.SMTP_PORT) || 465;
const secure = port === 465; // true for port 465, false for 587 / 25

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'truescholar.atlantechglobal.com',
    port: port,
    secure: secure, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
    tls: {
        rejectUnauthorized: false // avoids self-signed SSL cert issues on cPanel
    }
});

/**
 * Send OTP Verification Email
 * @param {string} toEmail - Recipient email address
 * @param {string} otpCode - 6-digit OTP code
 * @returns {Promise<boolean>}
 */
async function sendOtpEmail(toEmail, otpCode) {
    const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER || 'noreply@truescholar.atlantechglobal.com';

    const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 550px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #111827; padding: 24px; text-align: center;">
            <h2 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700;">
                true<span style="color: #ff7b00;">scholar</span><span style="color: #ff7b00;">AI</span>
            </h2>
        </div>
        <div style="padding: 32px 24px; text-align: center; color: #1e293b;">
            <h3 style="font-size: 20px; color: #0f172a; margin-top: 0;">Verify Your Email</h3>
            <p style="font-size: 15px; color: #64748b; line-height: 1.5; margin-bottom: 24px;">
                Use the following 6-digit verification code to complete your signup or login process:
            </p>
            <div style="display: inline-block; background: #f8fafc; border: 2px dashed #ff7b00; border-radius: 8px; padding: 16px 36px; margin-bottom: 24px;">
                <span style="font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #ff7b00;">${otpCode}</span>
            </div>
            <p style="font-size: 13px; color: #94a3b8; margin-bottom: 0;">
                This code is valid for <strong>5 minutes</strong>. If you did not request this, please ignore this email.
            </p>
        </div>
        <div style="background: #f8fafc; padding: 16px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="font-size: 12px; color: #94a3b8; margin: 0;">
                &copy; ${new Date().getFullYear()} TrueScholar AI. All rights reserved.
            </p>
        </div>
    </div>
    `;

    try {
        const info = await transporter.sendMail({
            from: `"TrueScholar AI" <${fromAddress}>`,
            to: toEmail,
            subject: `${otpCode} is your TrueScholar AI verification code`,
            text: `Your TrueScholar AI verification code is: ${otpCode}. It expires in 5 minutes.`,
            html: htmlContent,
        });

        console.log(`📧 Email sent to ${toEmail} | Message ID: ${info.messageId}`);
        return true;
    } catch (error) {
        console.error(`❌ Failed to send email to ${toEmail}:`, error.message);
        return false;
    }
}

module.exports = { sendOtpEmail, transporter };
