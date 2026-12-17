// server.js — SkillBridge Backend
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const {limit} = require('./middleware/session');
const { initDB } = require('./db/database');

const authRoutes      = require('./routes/auth');
const candidateRoutes = require('./routes/candidates');
const recruiterRoutes = require('./routes/recruiters');
const forgotRoutes    = require('./routes/forgot');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: ['http://localhost:3000','http://localhost:5500','http://127.0.0.1:5500'],
  methods: ['GET','POST','PUT','DELETE','PATCH'],
  allowedHeaders: ['Content-Type','Authorization'],
  credentials: true
}));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(['/api/auth/login','/api/auth/register','/api/auth/forgot-password','/api/auth/verify-otp','/api/auth/reset-password'], limit);

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'SkillBridge API', version: '2.0.0', timestamp: new Date().toISOString() }));

app.use('/api/auth',       authRoutes);
app.use('/api/resume', require('./routes/resume'));
app.use('/api/candidates', candidateRoutes);
app.use('/api/recruiters', recruiterRoutes);
app.use('/api/auth',       forgotRoutes);  // forgot password routes

if (process.env.SERVE_FRONTEND === '1') {
  app.use(express.static(require('node:path').join(__dirname,'../frontend')));
}

app.use((req, res) => res.status(404).json({ error: `Route ${req.method} ${req.path} not found.` }));
app.use((err, req, res, next) => {
  if (err.name === 'MulterError' && err.code !== 'LIMIT_FILE_SIZE') return res.status(400).json({error:'Invalid upload.'});
  if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'File too large. Max 5MB.' });
  res.status(err.status || 500).json({ error: 'Request could not be processed.' });
});

// Start only after DB is ready
module.exports = app;
if (process.env.NODE_ENV !== 'test') initDB().then(() => {
  app.listen(Number(PORT), process.env.HOST || '127.0.0.1', () => {
    console.log(`\n🚀 SkillBridge API → http://localhost:${PORT}`);
    console.log(`   GET  /health`);
    console.log(`   POST /api/auth/register`);
    console.log(`   POST /api/auth/login`);
    console.log(`   GET  /api/candidates/me`);
    console.log(`   GET  /api/recruiters/candidates\n`);
  });
}).catch(err => { console.error('DB init failed:', err); process.exit(1); });
