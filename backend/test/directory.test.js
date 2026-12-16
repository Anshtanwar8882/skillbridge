const {test} = require('node:test');
const assert = require('node:assert/strict');
const {DatabaseSync} = require('node:sqlite');
const find = require('../routes/findCandidates');
const db = new DatabaseSync(':memory:');
db.exec(`
  CREATE TABLE users(id,name,email,created_at,role);
  CREATE TABLE candidate_profiles(id,user_id,branch,trade_role,state,years_service,role_data_key,is_verified);
  CREATE TABLE skills(candidate_id,skill_name);
  CREATE TABLE saved_candidates(recruiter_id,candidate_id);
  INSERT INTO skills VALUES (101,'Networking'),(101,'Network design'),(102,'Networking');
  INSERT INTO saved_candidates VALUES (90,1),(91,2);
`);
for(let i=1;i<=21;i++) {
  db.prepare("INSERT INTO users VALUES (?, 'Pat', '', '', 'candidate')").run(i);
  db.prepare("INSERT INTO candidate_profiles VALUES (?,?,'Army','Signals',?,4,'',0)").run(100+i,i,i===2?'Delhi':'Punjab');
}
const query = (q, id=90) => find({
  all: (sql,p)=>db.prepare(sql).all(...p),
  get: (sql,p)=>db.prepare(sql).get(...p)
}, id, q);
test('combined search returns one row with both skills',()=>{
  const r=query({search:'sig',state:'pun',skill:'net'});
  assert.equal(r.total,1);
  assert.equal(r.candidates[0].skills.length,2);
  assert.equal(query({skill:'net',state:'Goa'}).total,0);
});
test('shortlists are scoped to the signed-in recruiter',()=>{
  assert.equal(query({saved:'1'}).candidates[0].id,1);
  assert.equal(query({saved:'1'},91).candidates[0].id,2);
  assert.equal(query({saved:'1',state:'Delhi'}).total,0);
});
test('stable pagination and validation',()=>{
  assert.equal(query({}).count,20);
  assert.equal(query({page:'2'}).candidates[0].id,21);
  assert.ok(query({page:'0'}).error);
  assert.ok(query({search:['Pat','Signals']}).error);
});
