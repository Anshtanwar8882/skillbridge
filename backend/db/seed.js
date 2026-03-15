// db/seed.js
const bcrypt = require('bcryptjs');
const { initDB, run, get } = require('./database');

async function seed() {
  await initDB();
  console.log('🌱 Seeding demo data...\n');

  const candidateHash = bcrypt.hashSync('agniveer123', 10);
  const recruiterHash = bcrypt.hashSync('recruit123', 10);
  const demoHash      = bcrypt.hashSync('demo123', 10);

  function insertUser(email, hash, role, name) {
    const existing = get('SELECT id FROM users WHERE email = ?', [email]);
    if (existing) return existing.id;
    const { lastInsertRowid } = run(
      'INSERT INTO users (email, password_hash, role, name) VALUES (?, ?, ?, ?)',
      [email, hash, role, name]
    );
    return lastInsertRowid;
  }

  function insertCandidateProfile(userId, phone, defenceId, state, edu, branch, role, years, key) {
    const existing = get('SELECT id FROM candidate_profiles WHERE user_id = ?', [userId]);
    if (existing) return existing.id;
    const { lastInsertRowid } = run(
      `INSERT INTO candidate_profiles (user_id, phone, defence_id, state, education, branch, trade_role, years_service, role_data_key, is_verified) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [userId, phone, defenceId, state, edu, branch, role, years, key]
    );
    return lastInsertRowid;
  }

  function insertSkills(cpId, skills) {
    skills.forEach(([name, type]) => {
      run('INSERT INTO skills (candidate_id, skill_name, skill_type) VALUES (?, ?, ?)', [cpId, name, type]);
    });
  }

  // Demo candidate
  const candId = insertUser('candidate@demo.in', candidateHash, 'candidate', 'Arjun Sharma');
  const cpId   = insertCandidateProfile(candId, '9876543210', 'AGN-2021-001', 'Rajasthan', 'Class 12', 'Army', 'Infantry', 4, 'Infantry');
  insertSkills(cpId, [['Tactical Operations','military'],['Team Leadership','military'],['Crisis Management','civilian'],['Security Management','civilian']]);
  console.log('✅ candidate@demo.in / agniveer123');

  // Demo recruiter
  const recId = insertUser('recruiter@skillbridge.in', recruiterHash, 'recruiter', 'Priya Mehta');
  const recExists = get('SELECT id FROM recruiter_profiles WHERE user_id = ?', [recId]);
  if (!recExists) run('INSERT INTO recruiter_profiles (user_id, company_name, designation) VALUES (?, ?, ?)', [recId, 'SkillBridge Talent', 'Senior Recruiter']);
  console.log('✅ recruiter@skillbridge.in / recruit123');

  // Extra candidates
  const extras = [
    { name:'Ravi Kumar',   email:'ravi@demo.in',   branch:'Army',     role:'ArmySignals',   key:'Signals',     state:'Uttar Pradesh',  skills:[['Radio Communication','military'],['Network Operations','civilian']] },
    { name:'Suresh Nair',  email:'suresh@demo.in', branch:'Navy',     role:'NavyTechnical', key:'Engineering', state:'Kerala',         skills:[['Marine Engineering','military'],['Electronics Repair','civilian']] },
    { name:'Deepak Singh', email:'deepak@demo.in', branch:'Army',     role:'ArmyLogistics', key:'Logistics',   state:'Punjab',         skills:[['Supply Chain','military'],['Inventory Management','civilian']] },
    { name:'Amita Verma',  email:'amita@demo.in',  branch:'AirForce', role:'IAFMedical',    key:'Medical',     state:'Madhya Pradesh', skills:[['First Aid','military'],['Patient Care','civilian']] },
    { name:'Kiran Reddy',  email:'kiran@demo.in',  branch:'AirForce', role:'IAFTechnical',  key:'Engineering', state:'Telangana',      skills:[['Aircraft Maintenance','military'],['Avionics','civilian']] },
  ];
  extras.forEach((c, i) => {
    const uid  = insertUser(c.email, demoHash, 'candidate', c.name);
    const cpid = insertCandidateProfile(uid, `987654321${i}`, `AGN-2021-00${i+2}`, c.state, 'Class 12', c.branch, c.role, 4, c.key);
    insertSkills(cpid, c.skills);
    console.log(`✅ ${c.email} / demo123`);
  });

  console.log('\n🎉 Seeding complete!');
}

seed().catch(err => { console.error('❌ Seed failed:', err); process.exit(1); });
