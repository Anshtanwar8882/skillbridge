const test=require('node:test');
const assert=require('node:assert/strict');
const {draft}=require('../../resume/draft.cjs');
const profile={branch:'Army',trade_role:'ArmyLogistics',years_service:4,defence_id:'PRIVATE-ID',doc_name:'PRIVATE-FILE'};
const skills=[{skill_name:'Leadership'},{skill_name:'Supply Chain'}];
test('Draft uses model ranking, civilian wording and only permitted profile fields',async()=>{
  const result=await draft(profile,skills,{target:'Logistics Coordinator',details:'Prepared duty rosters for the unit.'},
    async lines=>{
      assert.doesNotMatch(lines.join(' '),/PRIVATE/);
      return [[1,0],[0,1],[1,0],[1,0]];
    });
  assert.match(result.skills,/^Supply chain coordination/);
  assert.match(result.experience,/Prepared shift schedules for the team/);
  assert.equal(result.service,'Indian Army | Logistics | 4 years');
  assert.doesNotMatch(JSON.stringify(result),/PRIVATE/);
});
test('A missing skill list does not invent experience',async()=>{
  const result=await draft(profile,[],{target:'Supervisor',details:'Prepared reports.'},async()=>[[1],[1]]);
  assert.equal(result.experience,'Prepared reports.');
  assert.equal(result.skills,'');
});
