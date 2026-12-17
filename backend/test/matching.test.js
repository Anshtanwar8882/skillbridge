const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const fit = require('../../frontend/matching');
const catalog = [{title:'Support',track:'network'},{title:'Team lead',track:'command'}];

test('Profile changes reorder careers and explain the gaps',()=>{
  const [leader] = fit.rank(catalog,['Team Leadership','Leadership','Crisis Management'],'Graduate (B.A / B.Sc)');
  assert.equal(leader.title,'Team lead');
  assert.equal(leader.score,60);
  assert.deepEqual(leader.gaps,['Physical Fitness','Report Writing']);
  const skills = ['Networking','IT Systems','Documentation',{skill_name:'Technical Troubleshooting'}];
  assert.equal(fit.rank(catalog,skills,'Class 10 (Matriculation)')[0].score,80);
  const [tech] = fit.rank(catalog,skills,'Diploma');
  assert.equal(tech.title,'Support');
  assert.equal(tech.score,100);
  assert.deepEqual(tech.gaps,[]);
});

test('Missing skills, unrecognised inputs and duplicates cannot inflate scores',()=>{
  for(const skills of [[],['unknown']])
    assert.ok(fit.rank(catalog,skills,'Graduate').every(c=>c.score===null));
  assert.equal(fit.rank(catalog,['Networking',' network setup ','NETWORKING'],'')[0].score,20);
  assert.equal(fit.rank(catalog,['Leadership'],'Diploma')[0].score,20);
  assert.equal(fit.educationLevel('Class 12 (Intermediate)'),'Class 12');
});

test('All catalog entries use four distinct, recognised competencies',()=>{
  const source = fs.readFileSync(path.join(__dirname,'../../frontend/app.js'),'utf8');
  const tracks = [...source.matchAll(/track:'([^']+)'/g)];
  assert.equal(tracks.length,[...source.matchAll(/type:'(?:govt|private|psu)',title:/g)].length);
  assert.ok(tracks.length>200);
  assert.doesNotMatch(source,/match:\s*\d/);
  for(const [,track] of tracks){
    const [education,...skills] = fit.targets[track];
    assert.equal(new Set(skills).size,4);
    assert.equal(fit.rank([{title:track,track}],skills,education)[0].score,100);
  }
});
