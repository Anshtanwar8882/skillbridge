// routes/forgot.js
// POST /api/auth/forgot-password  — request OTP reset code
// POST /api/auth/verify-otp       — verify the code
// POST /api/auth/reset-password   — set new password

const express = require('express');
const bcrypt  = require('bcryptjs');
const { run, get } = require('../db/database');
const router  = express.Router();

// In-memory OTP store: { email -> { otp, expires, userId, verified } }
// In production you'd send via email (Nodemailer / SendGrid etc.)
const otpStore = {};

function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/auth/forgot-password
// Body: { email }
// ─────────────────────────────────────────────────────────────────────────────
router.post('/forgot-password', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email is required.' });

  const normalEmail = email.toLowerCase().trim();
  const user = get('SELECT id, email, name FROM users WHERE email = ?', [normalEmail]);

  // Always return success — don't reveal if email exists (security best practice)
  if (!user) {
    return res.json({ message: 'If that email exists, a reset code has been sent.' });
  }

  const otp     = generateOTP();
  const expires = Date.now() + 10 * 60 * 1000; // valid 10 minutes
  otpStore[normalEmail] = { otp, expires, userId: user.id, verified: false };

  // In production: send otp via email
  // await sendEmail(email, 'SkillBridge Reset Code', `Your code: ${otp}`)
  console.log(`\n🔑 Password reset OTP for ${email}: ${otp}\n`);

  res.json({
    message: 'Reset code sent.',
    dev_otp: otp  // Returned for demo/dev — remove in production
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/auth/verify-otp
// Body: { email, otp }
// ─────────────────────────────────────────────────────────────────────────────
router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ error: 'Email and code are required.' });

  const normalEmail = email.toLowerCase().trim();
  const stored = otpStore[normalEmail];

  if (!stored) {
    return res.status(400).json({ error: 'No reset request found. Please request a new code.' });
  }
  if (Date.now() > stored.expires) {
    delete otpStore[normalEmail];
    return res.status(400).json({ error: 'Code has expired. Please request a new one.' });
  }
  if (stored.otp !== otp.trim()) {
    return res.status(400).json({ error: 'Incorrect code. Please try again.' });
  }

  // Mark verified so reset-password step can proceed
  otpStore[normalEmail].verified = true;
  res.json({ message: 'Code verified successfully.' });
});

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/auth/reset-password
// Body: { email, otp, newPassword }
// ─────────────────────────────────────────────────────────────────────────────
router.post('/reset-password', (req, res) => {
  const { email, otp, newPassword } = req.body;
  if (!email || !otp || !newPassword) {
    return res.status(400).json({ error: 'Email, code, and new password are all required.' });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  const normalEmail = email.toLowerCase().trim();
  const stored = otpStore[normalEmail];

  if (!stored || !stored.verified) {
    return res.status(400).json({ error: 'Please verify your reset code first.' });
  }
  if (stored.otp !== otp.trim()) {
    return res.status(400).json({ error: 'Invalid code.' });
  }

  // Update password
  const hash = bcrypt.hashSync(newPassword, 10);
  run('UPDATE users SET password_hash = ?, updated_at = datetime("now") WHERE id = ?',
    [hash, stored.userId]);

  // Invalidate all existing refresh tokens (force re-login everywhere)
  run('DELETE FROM refresh_tokens WHERE user_id = ?', [stored.userId]);

  // Clear OTP entry
  delete otpStore[normalEmail];

  console.log(`✅ Password reset for user ID ${stored.userId}`);
  res.json({ message: 'Password updated successfully. You can now log in.' });
});

module.exports = router;
