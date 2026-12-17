const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const tmp = fs.mkdtempSync(path.join(require('node:os').tmpdir(),'skillbridge-'));
Object.assign(process.env,{NODE_ENV:'test',JWT_SECRET:require('node:crypto').randomUUID(),
  DB_PATH:path.join(tmp,'test.bin'),UPLOAD_DIR:path.join(tmp,'files'),RESEND_API_KEY:''});
const app = require('../server');

test('Candidate, recruiter, private documents and session lifecycle',async t=>{
  await require('../db/database').initDB();
  const server = app.listen(0,'127.0.0.1');
  await require('node:events').once(server,'listening');
  t.after(()=>{ server.close(); fs.rmSync(tmp,{recursive:true,force:true}); });
  const base = 'http://127.0.0.1:'+server.address().port;
  const request = async (url,token,data,status=200,method=data?'POST':'GET')=>{
    const headers = token ? {Authorization:'Bearer '+token} : {};
    const form = data instanceof FormData;
    if (!form) headers['Content-Type']='application/json';
    const res = await fetch(base+url,{headers,method,body:form?data:JSON.stringify(data)});
    assert.equal(res.status,status,url);
    return res.headers.get('content-type')?.includes('application/json') ? res.json() : res.text();
  };
  const signup = role => request('/api/auth/register',null,{role,name:'Test',email:role+'@example.org',password:'test-only-password'},201);
  const c = await signup('candidate');
  const r = await signup('recruiter');
  const me = '/api/candidates/me';
  const doc = me+'/document';
  const file = content => {
    const body = new FormData();
    body.append('document',new Blob([content],{type:'application/pdf'}),'sample.pdf');
    return body;
  };
  await request(me,c.accessToken,{state:'Punjab',trade_role:'ArmySignals',defence_id:'private'},200,'PUT');
  await request(me+'/skills',c.accessToken,{skills:[{skill_name:'Leadership'}]});
  await request(doc,c.accessToken,file('invalid'),400);
  await request(doc,c.accessToken,file('%PDF-1.4 example'));
  assert.equal(await request(doc,c.accessToken),'%PDF-1.4 example');
  await request(doc,r.accessToken,undefined,403);
  await request(doc,null,undefined,401);
  await request('/uploads/'+fs.readdirSync(process.env.UPLOAD_DIR)[0],null,undefined,404);
  const list = '/api/recruiters/candidates';
  const result = await request(list+'?search=Signals&state=Punjab&skill=Leadership',r.accessToken);
  assert.equal(result.count,1);
  assert.equal((await request(list+'?state=Delhi',r.accessToken)).count,0);
  const detail = await request(list+'/'+c.user.id,r.accessToken);
  assert.equal(detail.user.email,undefined);
  for(const key of ['defence_id','doc_path','doc_name','phone']) assert.equal(detail.profile[key],undefined);
  const email=c.user.email;
  await request('/api/auth/forgot-password',null,{email},503);
  await request('/api/auth/logout',null,{refreshToken:r.refreshToken});
  await request(list,r.accessToken,undefined,401);
  const original = global.fetch;
  let otp;
  process.env.RESEND_API_KEY='mock';
  process.env.RESET_FROM='test@example.org';
  t.mock.method(global,'fetch',(url,opts)=>{
    if(url.startsWith(base+'/')) return original(url,opts);
    otp=JSON.parse(opts.body).text.match(/\d{6}/)[0];
    return Promise.resolve({ok:true});
  });
  const reply=await request('/api/auth/forgot-password',null,{email});
  assert.deepEqual(Object.keys(reply),['message']);
  await request('/api/auth/verify-otp',null,{email,otp});
  const reset={email,otp,newPassword:'changed-password'};
  await request('/api/auth/reset-password',null,reset);
  await request(me,c.accessToken,undefined,401);
  await request('/api/auth/reset-password',null,reset,400);
});
