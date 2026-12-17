const router = require('express').Router();
const {authenticate,requireRole}=require('../middleware/auth');
const {get,all}=require('../db/database');
const {draft}=require('../../resume/draft.cjs');
router.use(authenticate,requireRole('candidate'),(req,res,next)=>{
  res.set('Cache-Control','private, no-store');
  next();
});
let busy=false;
router.post('/draft',async(req,res)=>{
  const {target,details=''}=req.body;
  if(typeof target!=='string'||!target.trim()||target.length>120||typeof details!=='string'||
    details.length>2000||details.split('\n').length>12)
    return res.status(400).json({error:'Enter a job title and up to 12 lines of experience.'});
  if(busy) return res.status(429).json({error:'Another resume is being prepared. Try again shortly.'});
  const profile=get('SELECT id,branch,trade_role,years_service FROM candidate_profiles WHERE user_id=?',[req.user.id]);
  if(!profile) return res.status(404).json({error:'Create your profile first.'});
  const skills=all('SELECT skill_name FROM skills WHERE candidate_id=? LIMIT 50',[profile.id]);
  if(!skills.length&&!details.trim()) return res.status(400).json({error:'Add a skill or describe your duties first.'});
  busy=true;
  try{
    res.json(await draft(profile,skills,{target:target.trim(),details}));
  } catch {
    res.status(503).json({error:'Local AI unavailable. Check the resume model installation.'});
  } finally {busy=false;}
});
router.post('/pdf',(req,res,next)=>{
  const data={};
  for(const key of ['name','target','contact','summary','service','skills','experience','education','certifications']){
    const value=req.body[key]??'';
    if(typeof value!=='string'||value.length>4000) return res.status(400).json({error:'Invalid or oversized resume field.'});
    data[key]=value.trim();
  }
  if(!data.name||!data.target||!data.experience||req.body.reviewed!==true)
    return res.status(400).json({error:'Complete and review the resume before downloading.'});
  const pdf=require('../../resume/pdf.cjs')(data);
  res.attachment('Resume.pdf');
  pdf.on('error',next);
  pdf.pipe(res);
  pdf.end();
});
module.exports=router;
