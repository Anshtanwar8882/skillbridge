const jwt = require('jsonwebtoken');
const {secret:SECRET} = require('./session');
const {get} = require('../db/database');

function authenticate(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'No token provided.' });
  try {
    req.user = jwt.verify(authHeader.split(' ')[1], SECRET);
    if (!req.user.sid || !get('SELECT id FROM refresh_tokens WHERE user_id=? AND token=? AND expires_at > ?',
        [req.user.id,req.user.sid,new Date().toISOString()]))
      return res.status(401).json({error:'Session expired. Sign in again.'});
    next();
  } catch (err) {
    res.status(401).json({ error: err.name === 'TokenExpiredError' ? 'Session expired.' : 'Invalid token.' });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role))
      return res.status(403).json({ error: `Access denied. Required: ${roles.join(' or ')}` });
    if (!req.user.sid || !get('SELECT id FROM refresh_tokens WHERE user_id=? AND token=? AND expires_at > ?',
        [req.user.id,req.user.sid,new Date().toISOString()]))
      return res.status(401).json({error:'Session expired. Sign in again.'});
    next();
  };
}

module.exports = { authenticate, requireRole };
