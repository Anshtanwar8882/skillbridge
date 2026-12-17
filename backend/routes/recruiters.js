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
    WHERE user_id = ?`, [company_name ?? null, designation ?? null, phone ?? null, req.user.id]);
  res.json({ message: 'Recruiter profile updated.' });
});

// GET /api/recruiters/candidates?branch=Army&search=Ravi&page=1
router.get('/candidates', (req, res) => {
  const { branch, search, state, skill, page = 1 } = req.query;
  if (![branch,search,state,skill].every(value=>value===undefined || typeof value==='string') ||
      !/^[1-9][0-9]{0,5}$/.test(page)) return res.status(400).json({error:'Invalid filters.'});
  const limit  = 20;
  const offset = (parseInt(page) - 1) * limit;

  let sql = `
    SELECT u.id, u.name, u.created_at,
           cp.branch, cp.trade_role, cp.state, cp.years_service, cp.role_data_key, cp.is_verified
    FROM users u
    JOIN candidate_profiles cp ON cp.user_id = u.id
    WHERE u.role = 'candidate' AND cp.trade_role IS NOT NULL
  `;
  const params = [];

  if (state) { sql += ' AND cp.state = ?'; params.push(state); }
  if (skill) {
    sql += ' AND EXISTS (SELECT 1 FROM skills s WHERE s.candidate_id=cp.id AND s.skill_name LIKE ?)';
    params.push('%'+skill+'%');
  }
  if (branch)  { sql += ' AND cp.branch = ?';           params.push(branch); }
  if (search)  { sql += ' AND (u.name LIKE ? OR cp.trade_role LIKE ? OR cp.role_data_key LIKE ?)'; params.push(`%${search}%`, `%${search}%`, `%${search}%`); }

  sql += ` LIMIT ? OFFSET ?`;
  params.push(limit, offset);

  const candidates = all(sql, params);

  // Attach skills to each candidate
  const result = candidates.map(c => {
    const profile = get('SELECT id FROM candidate_profiles WHERE user_id = ?', [c.id]);
    const skills  = profile ? all('SELECT skill_name FROM skills WHERE candidate_id = ?', [profile.id]) : [];
    return { ...c, skills: skills.map(s => s.skill_name) };
  });

  res.json({ candidates: result, page: parseInt(page), count: result.length });
});

// GET /api/recruiters/candidates/:id
router.get('/candidates/:id', (req, res) => {
  const user    = get('SELECT id, name, created_at FROM users WHERE id = ? AND role = "candidate"', [req.params.id]);
  if (!user) return res.status(404).json({ error: 'Candidate not found.' });
  const profile = get('SELECT id,branch,trade_role,state,years_service,education,role_data_key,is_verified FROM candidate_profiles WHERE user_id = ?', [user.id]);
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
    SELECT ho.*, u.name as candidate_name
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
    SELECT u.id, u.name, cp.branch, cp.trade_role, cp.state
    FROM saved_candidates sc
    JOIN users u ON u.id = sc.candidate_id
    JOIN candidate_profiles cp ON cp.user_id = u.id
    WHERE sc.recruiter_id = ?`, [req.user.id]);
  res.json({ saved });
});

module.exports = router;
