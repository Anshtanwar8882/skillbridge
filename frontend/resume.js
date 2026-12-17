const openResume = (() => {
  const el = id=>document.getElementById('resume-'+id);
  const fields = {
    name:'Full name',target:'Target job',contact:'Contact information',summary:'Professional summary',
    skills:'Core skills',service:'Service and dates',experience:'Experience · one bullet per line',
    education:'Education',certifications:'Certifications (optional)'
  };
  const page=el('page'),info=el('info'),target=el('target'),review=el('review');
  let owner,generated=false;
  const controls={};
  function resize(field){
    field.style.height='auto';
    field.style.height=(field.scrollHeight+4)+'px';
  }
  function invalidate(){
    review.checked=false;
    el('download').disabled=true;
  }
  for(const [key,title] of Object.entries(fields)){
    const label=document.createElement('label');
    const field=document.createElement('textarea');
    field.id='cv-'+key;
    field.maxLength=4000;
    field.rows=1;
    field.placeholder=title;
    label.htmlFor=field.id;
    label.textContent=title;
    if(['name','target','contact'].includes(key)) label.hidden=true;
    field.oninput=()=>{invalidate();resize(field);};
    controls[key]=field;
    page.append(label,field);
  }
  review.onchange=()=>{el('download').disabled=!review.checked;};
  el('build').onclick=async()=>{
    if(!target.value.trim()){info.textContent='Enter a target job first.';return;}
    if(generated&&!confirm('Replace your current draft and edits with a new resume?')) return;
    const job=target.value.trim();
    info.textContent='Ranking your skills and drafting experience…';
    el('build').disabled=true;
    page.inert=true;
    try{
      const result=await apiCall('/api/resume/draft','POST',{target:job,details:el('duties').value});
      const p=currentProfile;
      const values={...result,name:p.name,target:job,contact:[p.email,p.phone,p.state].filter(Boolean).join(' | '),education:p.edu};
      page.hidden=false;
      el('empty').hidden=true;
      el('export').hidden=false;
      for(const [key,field] of Object.entries(controls)){
        field.value=values[key]||'';
        resize(field);
      }
      invalidate();
      generated=true;
      info.textContent='Edit the draft directly. Confirm each suggested duty or remove it. Empty optional fields are omitted.';
      el('build').textContent='Regenerate draft';
      if(innerWidth<980)page.scrollIntoView({block:'start'});
    }catch(error){info.textContent=error.message;}
    finally{el('build').disabled=false;page.inert=false;}
  };
  el('download').onclick=async()=>{
    if(!review.checked)return;
    const data=Object.fromEntries(Object.entries(controls).map(([key,field])=>[key,field.value]));
    el('download').disabled=true;
    try{
      const response=await fetch(API_BASE+'/api/resume/pdf',{
        method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+authToken},
        body:JSON.stringify({...data,reviewed:true})
      });
      if(!response.ok)throw Error((await response.json()).error);
      const a=document.createElement('a');
      a.href=URL.createObjectURL(await response.blob());
      a.download=(data.name.replace(/[^a-z0-9]+/gi,'_')||'Candidate')+'_Resume.pdf';
      a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
      info.textContent='PDF prepared. Check your downloads.';
    }catch(error){info.textContent=error.message;}
    finally{el('download').disabled=!review.checked;}
  };
  window.addEventListener('resize',()=>{
    if(page.offsetWidth) Object.values(controls).forEach(resize);
  });
  return function(){
    if(owner!==currentProfile.userId){
      owner=currentProfile.userId;
      generated=false;
      target.value=el('duties').value=info.textContent='';
      page.hidden=el('export').hidden=true;
      el('empty').hidden=false;
      invalidate();
    }
    const jobs=rankProfile(currentProfile.skills,currentProfile.edu);
    el('jobs').replaceChildren(...jobs.map(job=>new Option(job.title,job.title)));
    if(!target.value&&jobs[0]?.matched.length)target.value=jobs[0].title;
    if(generated)Object.values(controls).forEach(resize);
  };
})();
