// routes/auth.js
const express  = require('express');
const bcrypt   = require('bcryptjs');
const {secret,tokenId} = require('../middleware/session');
const jwt      = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { run, get } = require('../db/database');
const router   = express.Router();

function generateTokens(user) {
  const payload = { id: user.id, email: user.email, role: user.role, name: user.name };
  const refreshToken = jwt.sign({id:user.id},secret,{expiresIn:'30d',jwtid:require('node:crypto').randomUUID()});
  const accessToken = jwt.sign({...payload,sid:tokenId(refreshToken)},secret,{expiresIn:'7d'});
  const expiresAt    = new Date(Date.now() + 30*24*3600*1000).toISOString();
  run('INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)', [user.id, tokenId(refreshToken), expiresAt]);
  return { accessToken, refreshToken };
}

// POST /api/auth/register
router.post('/register', [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().normalizeEmail(),
  body('password').isString().bail().isLength({min:8}).isByteLength({max:72}).withMessage('Use 8+ characters and at most 72 bytes'),
  body('role').isIn(['candidate','recruiter'])
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array().map(({msg}) => ({msg})) });

  const { name, email, password, role } = req.body;
  if (get('SELECT id FROM users WHERE email = ?', [email])) {
    return res.status(409).json({ error: 'Email already registered.' });
  }

  const hash = bcrypt.hashSync(password, 10);
  const { lastInsertRowid } = run('INSERT INTO users (email, password_hash, role, name) VALUES (?, ?, ?, ?)', [email, hash, role, name]);

  if (role === 'candidate') run('INSERT INTO candidate_profiles (user_id) VALUES (?)', [lastInsertRowid]);
  else run('INSERT INTO recruiter_profiles (user_id) VALUES (?)', [lastInsertRowid]);

  const user = get('SELECT * FROM users WHERE id = ?', [lastInsertRowid]);
  const { accessToken, refreshToken } = generateTokens(user);
  res.status(201).json({ message: 'Account created', user: { id: user.id, name, email, role }, accessToken, refreshToken });
});

// POST /api/auth/login
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isString().notEmpty()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array().map(({msg}) => ({msg})) });

  const { email, password } = req.body;
  const user = get('SELECT * FROM users WHERE email = ?', [email]);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  const { accessToken, refreshToken } = generateTokens(user);
  res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email, role: user.role }, accessToken, refreshToken });
});

// POST /api/auth/refresh
router.post('/refresh', (req, res) => {
  const { refreshToken } = req.body;
  if (typeof refreshToken !== 'string' || !refreshToken) return res.status(400).json({ error: 'Refresh token required.' });
  const stored = get(`SELECT * FROM refresh_tokens WHERE token = ? AND expires_at > datetime('now')`, [tokenId(refreshToken)]);
  if (!stored) return res.status(401).json({ error: 'Invalid or expired refresh token.' });
  try {
    const decoded = jwt.verify(refreshToken, secret);
    const user    = get('SELECT * FROM users WHERE id = ?', [decoded.id]);
    if (!user) return res.status(401).json({ error: 'User not found.' });
    run('DELETE FROM refresh_tokens WHERE token = ?', [tokenId(refreshToken)]);
    res.json({ ...generateTokens(user), user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch { res.status(401).json({ error: 'Invalid token.' }); }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  const { refreshToken } = req.body;
  if (typeof refreshToken === 'string') run('DELETE FROM refresh_tokens WHERE token = ?', [tokenId(refreshToken)]);
  res.json({ message: 'Logged out.' });
});

module.exports = router;
