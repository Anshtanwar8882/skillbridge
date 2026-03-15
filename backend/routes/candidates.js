// routes/candidates.js
const express = require('express');
const { body, validationResult } = require('express-validator');
const { authenticate, requireRole } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const { run, get, all } = require('../db/database');
const router = express.Router();

router.use(authenticate, requireRole('candidate'));

// GET /api/candidates/me
router.get('/me', (req, res) => {
  const user    = get('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [req.user.id]);
  const profile = get('SELECT * FROM candidate_profiles WHERE user_id = ?', [req.user.id]);
  const skills  = profile ? all('SELECT skill_name, skill_type FROM skills WHERE candidate_id = ?', [profile.id]) : [];
  res.json({ user, profile: profile || {}, skills });
});

// PUT /api/candidates/me
router.put('/me', [
  body('phone').optional().matches(/^\d{10}$/).withMessage('Phone must be 10 digits'),
  body('branch').optional().isIn(['Army','Navy','AirForce']),
  body('years_service').optional().isInt({ min: 1, max: 10 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, phone, defence_id, state, education, branch, trade_role, years_service, role_data_key } = req.body;
  if (name) run('UPDATE users SET name = ?, updated_at = datetime("now") WHERE id = ?', [name, req.user.id]);

  run(`UPDATE candidate_profiles SET
    phone         = COALESCE(?, phone),
    defence_id    = COALESCE(?, defence_id),
    state         = COALESCE(?, state),
    education     = COALESCE(?, education),
    branch        = COALESCE(?, branch),
    trade_role    = COALESCE(?, trade_role),
    years_service = COALESCE(?, years_service),
    role_data_key = COALESCE(?, role_data_key),
    updated_at    = datetime('now')
    WHERE user_id = ?`,
    [phone, defence_id, state, education, branch, trade_role, years_service, role_data_key, req.user.id]);

  res.json({ message: 'Profile updated.' });
});

// POST /api/candidates/me/skills
router.post('/me/skills', (req, res) => {
  const { skills } = req.body;
  if (!Array.isArray(skills)) return res.status(400).json({ error: 'skills must be an array.' });
  const profile = get('SELECT id FROM candidate_profiles WHERE user_id = ?', [req.user.id]);
  if (!profile) return res.status(404).json({ error: 'Profile not found.' });
  run('DELETE FROM skills WHERE candidate_id = ?', [profile.id]);
  skills.forEach(s => run('INSERT INTO skills (candidate_id, skill_name, skill_type) VALUES (?, ?, ?)',
    [profile.id, s.skill_name, s.skill_type || 'civilian']));
  res.json({ message: `${skills.length} skills saved.` });
});

// POST /api/candidates/me/document
router.post('/me/document', upload.single('document'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });
  run(`UPDATE candidate_profiles SET doc_name = ?, doc_path = ?, updated_at = datetime('now') WHERE user_id = ?`,
    [req.file.originalname, req.file.filename, req.user.id]);
  res.json({ message: 'Document uploaded.', filename: req.file.filename, originalname: req.file.originalname });
});

module.exports = router;
