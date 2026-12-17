const {createHash} = require('node:crypto');
const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32) throw new Error('Set JWT_SECRET to a random secret of at least 32 characters.');
const tokenId = token => createHash('sha256').update(token).digest('hex');
const attempts = new Map();
const windowMs = 60000;
setInterval(() => attempts.clear(), windowMs).unref();
function limit(req,res,next) {
  const key = req.ip;
  const count = (attempts.get(key)||0)+1;
  attempts.set(key,count);
  if(count>20) return res.status(429).json({error:'Too many requests. Try again in a minute.'});
  next();
}
module.exports = {secret,tokenId,limit};
