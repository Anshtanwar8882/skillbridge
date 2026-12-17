const router = require('express').Router();
const {randomInt, createHash} = require('node:crypto');
const bcrypt = require('bcryptjs');
const {get, run} = require('../db/database');
const {body, validationResult} = require('express-validator');

const pending = new Map();
const digest = code => createHash('sha256').update(code).digest('hex');
const message = 'If that account exists, a code will be emailed shortly.';
const ttl = 10 * 60 * 1000;
setInterval(() => {
  for (const [email, request] of pending)
    if (request.expires <= Date.now()) pending.delete(email);
}, ttl).unref();

router.post(['/forgot-password','/verify-otp','/reset-password'],
  body('email').isString().isEmail().normalizeEmail(), (req,res,next) => {
    if (!validationResult(req).isEmpty()) return res.status(400).json({error:'Invalid email.'});
    next();
  });

router.post('/forgot-password', (req,res) => {
  const {RESEND_API_KEY, RESET_FROM} = process.env;
  if (!RESEND_API_KEY || !RESET_FROM)
    return res.status(503).json({error:'Password reset email is not configured.'});
  const {email} = req.body;
  const user = get('SELECT id,email FROM users WHERE email = ?', [email]);
  res.json({message});
  if (!user || pending.get(email)?.retryAt > Date.now()) return;
  const code = String(randomInt(100000,1000000));
  const request = {id:user.id, hash:digest(code), attempts:5,
    expires:Date.now()+ttl, retryAt:Date.now()+60000};
  pending.set(email,request);
  fetch('https://api.resend.com/emails', {
    method:'POST', signal:AbortSignal.timeout(10000),
    headers:{Authorization:'Bearer '+RESEND_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({from:RESET_FROM,to:[user.email],subject:'SkillBridge password reset',
      text:'Your one-time code is '+code+'. It expires in 10 minutes.'})
  }).then(response => {
    if (!response.ok) throw new Error();
  }).catch(() => {
    if (pending.get(email) === request) pending.delete(email);
    console.error('Reset email delivery failed.');
  });
});

function checkCode(req,res,next) {
  const {email,otp} = req.body;
  const request = pending.get(email);
  if (!request || request.expires <= Date.now() || typeof otp !== 'string' ||
      digest(otp.trim()) !== request.hash) {
    if (request && --request.attempts <= 0) pending.delete(email);
    return res.status(400).json({error:'Invalid or expired code.'});
  }
  req.reset = request;
  next();
}

router.post('/verify-otp',checkCode,(req,res) => {
  req.reset.verified = true;
  res.json({message:'Code verified.'});
});

router.post('/reset-password',checkCode,(req,res) => {
  const {email,newPassword} = req.body;
  if (!req.reset.verified) return res.status(400).json({error:'Verify your code first.'});
  if (typeof newPassword !== 'string' || newPassword.length < 8 || Buffer.byteLength(newPassword)>72)
    return res.status(400).json({error:'Use at least 8 characters and at most 72 bytes.'});
  pending.delete(email);
  run("UPDATE users SET password_hash=?, updated_at=datetime('now') WHERE id=?",
    [bcrypt.hashSync(newPassword,10),req.reset.id]);
  run('DELETE FROM refresh_tokens WHERE user_id=?',[req.reset.id]);
  res.json({message:'Password updated.'});
});
module.exports = router;
