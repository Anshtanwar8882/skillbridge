const path = require('node:path');
let encoder;
async function embed(lines) {
  if (!encoder) {
    encoder = import('@huggingface/transformers').then(({env,pipeline})=>{
      env.allowRemoteModels = false;
      env.localModelPath = path.join(__dirname,'models')+path.sep;
      return pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2',{
        dtype:'q8',device:'cpu',session_options:{intraOpNumThreads:2}
      });
    }).catch(error=>{encoder=null;throw error;});
  }
  const encode = await encoder;
  return (await encode(lines,{pooling:'mean',normalize:true})).tolist();
}

// Translate only skills provided by the candidate. Never infer a clearance or a credential.
const phrases = {
  'tactical operations':['Field operations','Coordinated field activities around operational priorities and safety procedures.'],
  'tactical planning':['Operations planning','Planned field activities, breaking objectives into tasks and priorities.'],
  'team command':['Team supervision','Assigned responsibilities and coordinated team activities during field operations.'],
  'leadership':['Team leadership','Guided colleagues through daily tasks and communicated priorities.'],
  'team leadership':['Team leadership','Organised team assignments and communicated priorities during operations.'],
  'crisis management':['Incident management','Coordinated responses to urgent situations and adjusted priorities under pressure.'],
  'crisis response':['Emergency response','Responded to urgent incidents using established safety procedures.'],
  'security management':['Security coordination','Coordinated security procedures to protect personnel and facilities.'],
  'weapons handling':['Safety procedures for controlled equipment','Handled controlled equipment according to established safety procedures.'],
  'patrol operations':['Site monitoring','Monitored assigned areas and reported security concerns.'],
  'field navigation':['Route planning','Used maps and location information to plan routes in the field.'],
  'radio operations':['Radio communications','Relayed time-sensitive information between teams using radio systems.'],
  'network setup':['Network configuration','Configured network connections to support team communications.'],
  'inventory control':['Inventory management','Tracked supplies and reconciled stock records.'],
  'supply chain':['Supply chain coordination','Coordinated the movement of materials between supply points and teams.'],
  'medical records':['Healthcare documentation','Maintained patient records and organised clinical information.'],
  'first aid':['First aid','Provided initial assistance during medical incidents.'],
  'access control':['Facility access control','Checked access permissions and monitored entry to restricted areas.'],
  'aircraft maintenance':['Aircraft maintenance','Performed aircraft servicing tasks following technical procedures.'],
  'technical troubleshooting':['Technical support','Investigated equipment problems and identified corrective actions.'],
  'report writing':['Business reporting','Prepared written summaries of activities and observations.'],
  'signals intelligence':['Signal analysis'], 'intelligence analysis':['Information analysis'],
  'armed guard duty':['Site security'], 'escort duty':['Protective services'],
  'naval supply chain':['Maritime logistics'], 'air force logistics':['Aviation logistics'],
  'watch keeping':['Operational monitoring'], 'pre-flight checks':['Pre-departure inspections'],
  'evacuation planning':['Emergency logistics'], 'requisition handling':['Purchase request processing'],
  'airbase security':['Aviation site security'], 'quick reaction':['Incident response'],
  'bomb disposal assist':['Hazard response support'], 'munitions handling':['Controlled materials handling'],
  'heavy weapons':['Specialised equipment operation'], 'weapons maintenance':['Equipment maintenance']
};
const substitutions = [
  [/\bunit personnel\b/gi,'team members'],[/\bunit\b/gi,'team'],[/\bsquad\b/gi,'team'],
  [/\btroops\b/gi,'personnel'],[/\bSOPs\b/g,'standard operating procedures'],
  [/\bbriefings\b/gi,'team briefings'],[/\bduty roster(s?)\b/gi,'shift schedule$1']
];
function civilian(text){
  return substitutions.reduce((value,[pattern,replacement])=>value.replace(pattern,replacement),text.trim());
}
function prepare(profile,skills,details){
  const items = new Map();
  for(const {skill_name} of skills){
    const [label,bullet] = phrases[skill_name.trim().toLowerCase()] || [civilian(skill_name)];
    items.set(label.toLowerCase(),{label,bullet});
  }
  const duties=details.split(/\r?\n/).map(civilian).filter(Boolean);
  const branch = {Army:'Indian Army',Navy:'Indian Navy',AirForce:'Indian Air Force'}[profile.branch]||'Armed Forces';
  const trade=(profile.trade_role||'').replace(/^(Army|Navy|IAF)/,'').replace(/([a-z])([A-Z])/g,'$1 $2');
  const duration=profile.years_service ? profile.years_service+' year'+(profile.years_service===1?'':'s') : '';
  return {items:[...items.values()],duties,branch,trade,duration};
}
async function draft(profile,skills,{target,details},vectorize=embed){
  const {items,duties,branch,trade,duration}=prepare(profile,skills,details);
  const [goal,...vectors]=await vectorize([target,...items.map(i=>i.label),...duties]);
  const scores=vectors.map(v=>v.reduce((sum,n,i)=>sum+n*goal[i],0));
  const ranked=items.map((item,i)=>({...item,score:scores[i]})).sort((a,b)=>b.score-a.score);
  const labels=ranked.map(i=>i.label);
  const highlights=duties.map((text,i)=>({text,score:scores[items.length+i]}))
    .sort((a,b)=>b.score-a.score).map(i=>i.text);
  const evidence=ranked.filter(i=>i.bullet).map(i=>i.bullet);
  if (!evidence.length && labels.length) evidence.push('Applied skills in '+labels.slice(0,3).join(', ')+' during service assignments.');
  const focus = labels.slice(0,3).map(label=>label.replace(/^[A-Z](?=[a-z])/,letter=>letter.toLowerCase()));
  const strengths = new Intl.ListFormat('en-IN').format(focus);
  return {
    summary:branch+' professional'+(duration?' with '+duration+' of service':'')+'.'+
      (strengths?' Brings experience in '+strengths+' to the '+target+' role.':' Seeking a position as '+target+'.'),
    service:[branch,trade,duration].filter(Boolean).join(' | '),
    skills:labels.join(', '),
    experience:[...new Set([...highlights,...evidence])].slice(0,7).join('\n')
  };
}
module.exports={draft,prepare};
