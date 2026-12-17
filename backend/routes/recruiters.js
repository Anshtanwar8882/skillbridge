// routes/recruiters.js
const express = require('express');
const { authenticate, requireRole } = require('../middleware/auth');
const { run, get, all } = require('../db/database');
const router = express.Router();

router.use(authenticate, requireRole('recruiter'));

// GET /api/recruiters/me
router.get('/me', (req, res) => {
  const user    = get('SELECT id, name, email, role FROM users WHERE id = ?', [req.user.id]);
  const profile = get('SELECT * FROM recruiter_profiles WHERE user_id = ?', [req.user.id]);
  res.json({ user, profile: profile || {} });
});

// PUT /api/recruiters/me
router.put('/me', (req, res) => {
  const { company_name, designation, phone } = req.body;
  run(`UPDATE recruiter_profiles SET
    company_name = COALESCE(?, company_name),
    designation  = COALESCE(?, designation),
    phone        = COALESCE(?, phone)
    WHERE user_id = ?`, [company_name, designation, phone, req.user.id]);
  res.json({ message: 'Recruiter profile updated.' });
});

const findCandidates = require('./findCandidates');
router.get('/candidates', (req, res) => {
  const result = findCandidates({ get, all }, req.user.id, req.query);
  res.status(result.error ? 400 : 200).json(result);
});

// GET /api/recruiters/candidates/:id
router.get('/candidates/:id', (req, res) => {
  const user    = get('SELECT id, name, email, created_at FROM users WHERE id = ? AND role = "candidate"', [req.params.id]);
  if (!user) return res.status(404).json({ error: 'Candidate not found.' });
  const profile = get('SELECT * FROM candidate_profiles WHERE user_id = ?', [user.id]);
  const skills  = profile ? all('SELECT skill_name, skill_type FROM skills WHERE candidate_id = ?', [profile.id]) : [];
  res.json({ user, profile, skills });
});

// POST /api/recruiters/offer/:candidateId
router.post('/offer/:candidateId', (req, res) => {
  const { message } = req.body;
  const candidate   = get('SELECT id FROM users WHERE id = ? AND role = "candidate"', [req.params.candidateId]);
  if (!candidate) return res.status(404).json({ error: 'Candidate not found.' });
  run('INSERT INTO hire_offers (recruiter_id, candidate_id, message) VALUES (?, ?, ?)',
    [req.user.id, req.params.candidateId, message || '']);
  res.json({ message: 'Offer sent successfully.' });
});

// GET /api/recruiters/offers
router.get('/offers', (req, res) => {
  const offers = all(`
    SELECT ho.*, u.name as candidate_name, u.email as candidate_email
    FROM hire_offers ho
    JOIN users u ON u.id = ho.candidate_id
    WHERE ho.recruiter_id = ?
    ORDER BY ho.sent_at DESC`, [req.user.id]);
  res.json({ offers });
});

// POST /api/recruiters/save/:candidateId  (toggle bookmark)
router.post('/save/:candidateId', (req, res) => {
  const existing = get('SELECT id FROM saved_candidates WHERE recruiter_id = ? AND candidate_id = ?',
    [req.user.id, req.params.candidateId]);
  if (existing) {
    run('DELETE FROM saved_candidates WHERE recruiter_id = ? AND candidate_id = ?',
      [req.user.id, req.params.candidateId]);
    return res.json({ saved: false, message: 'Bookmark removed.' });
  }
  run('INSERT INTO saved_candidates (recruiter_id, candidate_id) VALUES (?, ?)',
    [req.user.id, req.params.candidateId]);
  res.json({ saved: true, message: 'Candidate bookmarked.' });
});

// GET /api/recruiters/saved
router.get('/saved', (req, res) => {
  const saved = all(`
    SELECT u.id, u.name, u.email, cp.branch, cp.trade_role, cp.state
    FROM saved_candidates sc
    JOIN users u ON u.id = sc.candidate_id
    JOIN candidate_profiles cp ON cp.user_id = u.id
    WHERE sc.recruiter_id = ?`, [req.user.id]);
  res.json({ saved });
});

module.exports = router;
