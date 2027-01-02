import {opportunities54,pathways54,answers54,repoRules54,stages54,week54,budget54,link54,job54,jobs54,terms54,scores54,profile54,questions54,grade54} from './career.js';
import {coachPlan} from './coach.js';
import {weeks,today} from './plan.js';

const panels54=['Overview','Dubai jobs','Interview','CV & LinkedIn','GitHub','HTB path','Exam budget','Weekly review'];
const symbol54=[0,14,16,18,12,5,13,2];
let panel54=0,round54=0,filter54='';
export function reset54(){panel54=round54=0;filter54=''}
export function career54({s,C,role,byProj,projectRow,esc,btn,card,go,box,tag,bar,ext,I,rolePicker,checked,count,save,toast,redraw,download,$}){
 const x=C.roles[role],plan=coachPlan(s,x),ev=s.evidence;
 const get=k=>ev['pro.'+k]||'',set=(k,v)=>{ev['pro.'+k]=String(v)};
 let score=scores54(x,role,s.checks,ev,plan),jobs=jobs54(ev);
 const action=(key,label,cls='btn')=>btn('cx:'+key,label,cls);
 const jump=(i,label=panels54[i],cls='link')=>action('tab,'+i,label,cls);
 const field=(key,label,hint='',size=300,lines=0,type='text')=>{
  const attrs=`maxlength="${size}" data-proof="pro.${key}" placeholder="${esc(hint)}"`;
  return `<label class="rsField">${esc(label)}${lines?`<textarea rows="${lines}" ${attrs}>${esc(get(key))}</textarea>`:`<input type="${type}" ${attrs} value="${esc(get(key))}">`}</label>`
 };
 const select=(id,label,values,current)=>`<label class="rsField">${label}<select data-csel="${id}">${values.map(v=>`<option ${current===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
 const pair=(a,b)=>'<div class="coachPair">'+a+b+'</div>';
 const week=week54(today()),wk='week.'+role+'.'+week;
 const active=jobs.filter(j=>j.stage!=='Closed'&&j.roleName===x.title);
 const roleProjects=x.projects.map(byProj);
 const keySkill=i=>'skill.'+role+'.'+i;
 const proofKey=i=>'role'+role+'.'+i;
 function home(){
  const next=score.skills.indexOf(false),repo=score.repos.indexOf(false);
  const blocks=['Skills evidenced','Core lessons','Portfolio reviews','Mock rounds'];
  const summary=score.counts.map(([n,total],i)=>`<div><small>${blocks[i]}</small><b>${n} <span>/ ${total}</span></b>${bar(n,total)}</div>`).join('');
  const top=`<section class="cxHero"><div class="cxRing" style="--covered:${score.percent}%"><b>${score.percent}%</b></div><div><div class="eyebrow">Dubai · September 2027</div><h2>${esc(x.title)}</h2><span>Preparation progress</span></div>
   <svg viewBox="0 0 360 140" aria-hidden="true"><defs><linearGradient id="cxFog" x2="0" y2="1"><stop stop-color="#44ddfc" stop-opacity=".45"/><stop offset="1" stop-color="#142d50" stop-opacity=".1"/></linearGradient></defs>
   <g fill="none" stroke="#78ddf7" opacity=".32"><circle cx="216" cy="122" r="96"/><circle cx="216" cy="122" r="75"/><path d="M6 106 Q111 10 321 32" stroke-dasharray="4 5"/><circle cx="321" cy="32" r="4" fill="#78ddf7"/></g>
   <path d="M0 120h30v-12h13v-9h17v13h15V78l15-7v35h8V89h19v24h17Q143 82 161 75l-4-16 7 16q17 15 17 38h15v-12h5V85h4V66h4V46h4V32h2l2-29 2 29h2v29h4v15h4v17h5v16h13V84h11v18h12V68l18-15v55h8V74l17-13v45h13V89h12v24h22v27H0" fill="url(#cxFog)" stroke="#69dbfb" stroke-width="1.3"/>
   <path d="M165 77v33h14m38-73v80m-8-43v43m72-50v48m25-42v42M0 124h360" stroke="#90eafa" opacity=".45"/></svg></section>`;
  const skills=x.skills.map((skill,i)=>`<div class="cxRule">${box(proofKey(i),esc(skill))}${field(keySkill(i),'Supporting evidence','Describe one test, result or artefact',600,2)}</div>`).join('');
  const practice=card('Next steps',`<p>${next<0?'Rehearse one skill with a concrete example.':'Support your '+esc(x.skills[next])+' claim with a concrete example and tick the skill.'}</p>
   ${plan.gaps.length?btn('week:'+plan.next,I(15)+esc(weeks[plan.next].title),'line'):go(30,'Review role path')}
   ${repo>=0?projectRow(roleProjects[repo]):jump(4,'Recheck portfolio')}
   <div class="actions">${jump(7,get(wk+'.result')?'Review weekly score':'Take weekly review','primary')}${jump(1,active.length+' active jobs')}</div>`)+
   card('How progress works','<p>Each category contributes 25%. A skill needs a checked box and a note. Core lessons need completion, a note, a quiz pass and a case pass. Reviews and mock rounds use your own rubric checks.</p><small>This tracks preparation only. It cannot predict a hiring decision.</small><div class="actions">'+go(30,'Learning engine')+go(14,'Role guide')+action('backup','Private backup','link')+'</div>');
  return top+'<div class="card cxMetrics">'+summary+'</div>'+pair(card('Evidence by skill','<p>Use short, redacted examples. Progress recalculates when you finish editing.</p>'+skills),'<div class="stack">'+practice+'</div>')
 }
 const jobFields=['employer','title','url','deadline','requirements','notes','stage','roleName','id'];
 const draft=k=>get('draft.'+k);
 const clearJob=()=>jobFields.forEach(k=>delete ev['pro.draft.'+k]);
 function jobsView(){
  const f=(key,...args)=>field('draft.'+key,...args);
  const form=card(draft('id')?'Edit opportunity':'Track an opportunity',
   f('employer','Employer','Organisation',100)+f('title','Job title','Role as advertised',150)+
   f('url','Posting URL · optional','https://…',500,0,'url')+
   pair(f('deadline','Closing date','',10,0,'date'),select('stage','Stage',stages54,draft('stage')||'Saved'))+
   select('track','Role to compare',C.roles.map(z=>z.title),draft('roleName')||x.title)+
   f('requirements','Requirements','Paste public skills and tools only',2200,4)+'<small id="cxTerms">'+esc(matching())+'</small>'+
   f('notes','Next action','Check eligibility and tailor evidence',900,2)+
   '<div class="actions">'+action('saveJob','Save job','primary')+action('clearJob','Clear draft')+'</div><small id="cxError" role="alert"></small>');
  const sources=card('Employer portals','<p>Look for junior, trainee and analyst roles. Check eligibility, location and shift requirements directly.</p><div class="actions">'+opportunities54.map(([name,url])=>ext(url,name)).join('')+'</div><details><summary>Experienced role examples · 30 Dec 2026</summary><p>'+ext('https://www.emiratesgroupcareers.com/search-and-apply/27680/','Emirates · Testing Lead')+' · Practise writing a remediation report that a developer can retest.</p><p>'+ext('https://jobs.smartrecruiters.com/checkpointsoftwaretechnologies2/744000163158129','Check Point · Threat Intelligence Analyst')+' · Practise a concise evidence briefing. The listing asks for Arabic and English. Confirm work eligibility with the employer.</p><small>Use these as skill benchmarks. Listings may close or change.</small></details>');
  const filtered=jobs.filter(j=>!filter54||j.stage===filter54);
  const items=filtered.map(j=>`<article class="cxRule">${tag(j.stage)}<h3>${esc(j.title)}</h3><b>${esc(j.employer)}</b><small>${esc(j.roleName)}${j.deadline?' · '+(j.deadline<today()?'Date passed':'Closes')+' '+j.deadline:''}</small>
   <details><summary>Requirements and next action</summary><p>${esc(j.requirements||'No requirements saved.')}</p><p>${esc(j.notes)}</p></details>
   <div class="actions">${j.url?ext(j.url,'Posting'):''}${action('edit,'+j.id,'Edit','link')}${action('remove,'+j.id,'Remove','link')}</div></article>`).join('');
  return pair(form,'<div class="stack">'+sources+card('My applications',select('filter','All roles · filter by stage',['All stages',...stages54],filter54||'All stages')+(items||'<p>No matching records yet.</p>')+'<small>Manual tracker. No application is sent.</small>',tag(filtered.length+' shown'))+'</div>')
 }
 function matching(){
  const profile=C.roles.find(z=>z.title===draft('roleName'))||x;
  const matches=terms54(draft('requirements'),profile);
  const lacking=matches.filter(m=>{
   const i=profile.skills.indexOf(m),n=C.roles.indexOf(profile);
   return i>=0&&!(checked('role'+n+'.'+i)&&get('skill.'+n+'.'+i).trim())
  });
  return 'Exact terms from this role · '+(matches.join(' · ')||'None yet')+'. '+(lacking.length?'Add evidence for '+lacking.join(', ')+'. ':'')+'Check equivalent wording manually.'
 }
 function mock(){
  const r=round54,project=roleProjects[0],k='reply.'+role+'.'+r;
  const rounds=[
   ['Technical decision',x.interview,answers54[x.title],['Name two pieces of relevant evidence','Explain a competing interpretation or risk','State your decision and the authority for it']],
   ['Project defence',project.interview,'Explain the starting condition. Use a repeatable test such as “'+project.tests[0]+'”. State the actual observation, compare it with the expected result and explain one limit.',['Explain your own contribution','Describe the test and observed outcome','Acknowledge a limitation and propose a retest']],
   ['Stakeholder briefing','Your evidence is incomplete and a service owner wants an immediate all-clear. Give a 60-second update.','I can confirm the observed symptom. The cause and impact are still uncertain. I will check an independent source with the service owner and report back at an agreed time. Until then, I recommend keeping the case open.',['Separate confirmed facts from assumptions','Explain possible impact without overstating it','Give an owner, next check and update time']]
  ];
  const [title,prompt,example,tests]=rounds[r];
  return card('Mock interview',`<div class="actions">${rounds.map(([name],i)=>action('round,'+i,(i+1)+' · '+name,r===i?'primary':'btn')).join('')}</div>
   <h3>${esc(title)}</h3><p>${esc(prompt)}</p>${r===1?projectRow(project):''}
   ${field(k,'Your answer','Give a short spoken answer, then record it here.',3000,5)}
   ${get('show.'+k)==='yes'?`<div class="cxExample"><b>Reference approach</b><p>${esc(example)}</p><small>Self-assess your answer. Editing your answer resets these checks.</small>${tests.map((t,j)=>box('pro.mark.'+role+'.'+r+'.'+j,t)).join('')}</div>`:action('reveal','Review my answer','primary')}
   <div class="actions">${action('round,'+((r+1)%3),r===2?'Return to round 1':'Next round')}${go(16,'Flashcards')}</div>`,tag(score.counts[3][0]+' / 3 reviewed'))
 }
 const cvFields=[['What did you build?','Built a local alert review tool'],['Method or tool','Python and synthetic events'],['Observed result','A measured test result you can defend'],['Limitation','What you have yet to verify'],['GitHub URL · optional','https://github.com/owner/repository']];
 const cvKey=i=>'cv.'+role+'.'+i;
 const cvValues=()=>cvFields.map((_,i)=>get(cvKey(i)));
 const profileText=()=>profile54(x.title,cvValues());
 function profileView(){
  return pair(card('Turn a project into evidence','<p>Use a completed independent project. Enter short phrases without final punctuation. Leave out names, client details and unsupported numbers.</p>'+cvFields.map(([label,hint],i)=>field(cvKey(i),label,hint,380,i<4?2:0)).join('')),
   card('Draft preview','<pre id="cxDraft">'+esc(profileText())+'</pre><small>Only these draft fields and your target role are exported. Check the wording before sharing.</small><div class="actions">'+action('export','Download draft','primary')+jump(4,'Review GitHub')+'</div><small id="cxError" role="alert"></small><h3>Before you share</h3>'+['Match the job description with verified skills','Label study and independent work accurately','Confirm the result and all sharing permissions'].map((v,i)=>box('pro.cvcheck.'+role+'.'+i,v)).join('')))
 }
 function repos(){
  return card('GitHub portfolio assessment','<p>Review each role project locally. Require all five checks and one recorded test result. Repository links are optional. No account access or automatic code scan is involved.</p>',go(12,'All repositories'))+
  roleProjects.map((p,i)=>{
   const url=link54(get('url.'+p.id),true),keys=repoRules54.map((_,j)=>'pro.repo.'+p.id+'.'+j);
   return card(esc(p.title),'<p>'+esc(p.deliver)+'</p>'+bar(count(keys),5)+repoRules54.map((t,j)=>box(keys[j],t)).join('')+field('demo.'+p.id,'Observed test result',p.tests[0],800,2)+field('url.'+p.id,'Repository URL','https://github.com/owner/repository',400)+
   '<div class="actions">'+btn('project:'+p.id,'Project brief')+(url?ext(url,'Open repository'):get('url.'+p.id)?'<small>Use the HTTPS repository root on github.com</small>':'')+jump(3,'Draft CV bullet')+'</div>',tag(score.repos[i]?'Reviewed':count(keys)+' / 5 checks'))
  }).join('')
 }
 function htb(){
  const keys=pathways54.map((_,i)=>'pro.htb.'+i);
  return card('HTB Academy · SOC progression','<p>Start from Junior Cybersecurity Analyst. Use your student account to check included modules before buying extra access. These milestones are a personal plan. They do not sync with HTB.</p>'+bar(count(keys),keys.length),tag(count(keys)+' / 4'))+
  pathways54.map(([name,slug,task],i)=>card((i+1)+' · '+name,'<p>'+task+'</p>'+(slug?ext('https://academy.hackthebox.com/path/preview/'+slug,'Open HTB path'):projectRow(byProj('soc-shift-handover')))+field('htb.'+i,'Private reflection','What can you explain without a walkthrough? Omit flags and solutions.',900,2)+box(keys[i],'Milestone complete'))).join('')
 }
 const amount=n=>(n/100).toLocaleString('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2})+' AED';
 function spend(){
  const chosen=C.certs.flatMap((_,i)=>checked('pro.cost.'+i)?[get('cost.'+i)]:[]);
  const b=budget54(get('budget'),chosen);
  return `<b>${amount(b.known)} with confirmed estimates</b>
  <p>${b.missing?b.missing+(b.missing===1?' selected cost is':' selected costs are')+' missing or invalid. ':''}${b.limit===null?'Enter an AED budget.':b.missing?'Complete costs to calculate the balance.':amount(Math.abs(b.balance))+(b.balance<0?' over budget':' remaining')}</p>
  ${b.limit>0?bar(Math.min(b.known,b.limit),b.limit):''}`
 }
 function budget(){
  return card('Optional exam plan','<p>For '+esc(x.title)+' consider '+esc(x.cert)+'. Check eligibility first. Study the objectives and complete a project before committing to an exam.</p>'+
  field('budget','Total budget in AED','Enter your own limit',12)+'<div id="cxMoney" aria-live="polite">'+spend()+'</div><small>Use local quotes including tax, materials and any retake allowance. Enter up to two decimal places without commas. Blank prices remain unknown.</small>',go(13,'Study checklist'))+
  '<div class="grid">'+C.certs.map((c,i)=>card(esc(c.title),'<p>'+esc(c.why)+'</p>'+ext(c.url,'Verify with provider')+box('pro.cost.'+i,'Include in budget')+
   field('cost.'+i,'Estimate in AED','Awaiting quote',12)+field('target.'+i,'Target date','',10,0,'date')+bar(count([0,1,2].map(j=>'cert'+i+j)),3)+'<small>Preparation · '+count([0,1,2].map(j=>'cert'+i+j))+' of 3 steps</small>')).join('')+'</div>'
 }
 const qs=questions54(week,plan.target);
 function weekly(){
  const previous=Object.keys(ev).filter(k=>k.startsWith('pro.week.'+role+'.')&&/^pro\.week\.\d+\.\d{4}-\d\d-\d\d\.result$/.test(k)&&/^[0-3]$/.test(ev[k])).sort().reverse();
  const result=get(wk+'.result'),locked=/^[0-3]$/.test(result);
  const history=previous.map(k=>`<div class="cxRule"><b>${k.split('.')[3]} · ${ev[k]} / 3</b>${bar(+ev[k],3)}<small>${esc(ev[k.replace(/result$/,'note')]||'')}</small></div>`).join('');
  return pair(card('Weekly skills check',`<small>Week of ${week} · Dubai · ${esc(x.title)}</small><p>Three questions from your core lessons. The first score is saved for each role every Monday-to-Sunday week.</p>`+
   qs.map(({lesson,right},i)=>{
    const w=weeks[lesson],a=get(wk+'.'+i),opts=right?[w.b,w.a]:[w.a,w.b];
    return `<fieldset><legend>${i+1}. ${esc(w.q)}</legend>${opts.map((v,j)=>`<label class="check"><input type="radio" name="cx${i}" data-week="${week}" data-csel="q${i}" value="${j}" ${String(j)===a?'checked':''} ${locked?'disabled':''}>${esc(v)}</label>`).join('')}
    ${locked?tag(a===String(right)?'Correct':'Review')+'<p>'+esc(w.a)+'</p>'+btn('week:'+lesson,'Review lesson','link'):''}</fieldset>`
   }).join('')+(locked?field(wk+'.note','One change to make next week','What will you practise?',650,3):action('grade','Score this week','primary')+'<small id="cxError" role="alert"></small>'),locked?tag(result+' / 3'):''),
   card('Weekly history',history||'<p>Finish your first review to start a record for this role.</p>',go(25,'Revision queue')))
 }
 function view(){
  const panels=[home,jobsView,mock,profileView,repos,htb,budget,weekly];
  return `<div class="stack rs53 cx54"><div class="between"><small>Dubai, UAE · Choose a target role</small>${rolePicker()}</div>
  <div class="cxNav" role="group" aria-label="Career sections">${panels54.map((label,i)=>`<button data-do="cx:tab,${i}" aria-pressed="${panel54===i}">${I(symbol54[i],17)}${label}</button>`).join('')}</div>
  ${panels[panel54]()}<small>Stored in this browser · Back up before moving devices. Keep private exports outside Git.</small></div>`
 }
 function refresh(){save();redraw()}
 function invalid(message){
  if($('#cxError'))$('#cxError').textContent=message;
  else toast(message)
 }
 function command(code){
  const [op,id]=code.split(',');
  const job=jobs.find(j=>j.id===id);
  if(op==='tab'||op==='round'){
   if(op==='tab')panel54=Number(id);else round54=Number(id);
   redraw();window.scrollTo(0,0);return
  }
  if(op==='backup')download('white-wolf-'+today()+'.json',JSON.stringify(s,null,2));
  if(op==='saveJob'){
   try{
    const item=job54({...Object.fromEntries(jobFields.map(k=>[k,draft(k)])),id:draft('id')||'j'+Date.now(),stage:draft('stage')||'Saved',roleName:draft('roleName')||x.title});
    if(!C.roles.some(r=>r.title===item.roleName))throw Error('Select a target role.');
    if(jobs.some(j=>j.id!==item.id&&item.url&&link54(item.url)===link54(j.url)))throw Error('This link is already saved. Edit that job instead.');
    set('job.'+item.id,JSON.stringify(item));clearJob();filter54='';refresh();toast('Job saved locally')
   }catch(e){invalid(e.message)}
  }
  if(op==='clearJob'||op==='edit'&&job){
   if(jobFields.some(k=>draft(k))&&!confirm('Replace the current draft? Saved jobs will stay in your list.'))return;
   clearJob();if(job)jobFields.forEach(k=>set('draft.'+k,job[k]));
   refresh();window.scrollTo(0,0)
  }
  if(op==='remove'&&job&&confirm('Remove this saved job and its notes?')){
   delete ev['pro.job.'+id];if(draft('id')===id)clearJob();refresh()
  }
  if(op==='reveal'){
   const k='reply.'+role+'.'+round54;
   if(!get(k).trim())return toast('Record your answer first.');
   set('show.'+k,'yes');refresh()
  }
  if(op==='export'){
   const values=cvValues();
   if(values.slice(0,4).some(v=>!v.trim()))return invalid('Complete all four project fields before exporting.');
   if(values[4]&&!link54(values[4].trim(),true))return invalid('Use a GitHub repository root URL or leave it blank.');
   download('career-profile.txt',profileText(),'text/plain')
  }
  if(op==='grade'){
   if($('[data-week]')?.dataset.week!==week){redraw();toast('The Dubai week has changed. Review the new questions.');return}
   const result=grade54(qs,qs.map((_,i)=>get(wk+'.'+i)));
   if(result===null)return invalid('Answer all three questions first.');
   set(wk+'.result',result);refresh();window.scrollTo(0,0)
  }
 }
 function change(t){
  const key=t.dataset.csel;
  if(key==='stage'||key==='track'){
   set('draft.'+(key==='stage'?'stage':'roleName'),t.value);save();
   $('#cxTerms').textContent=matching()
  }
  if(key==='filter'){filter54=t.value==='All stages'?'':t.value;redraw()}
  if(/^q[012]$/.test(key)&&t.dataset.week!==week){redraw();toast('A new Dubai week has started. Review the new questions.');return}
  if(/^q[012]$/.test(key)&&!get(wk+'.result')){set(wk+'.'+key[1],t.value);save()}
 }
 function input(t){
  const k=t.dataset.proof||'';
  if(k==='pro.draft.requirements')$('#cxTerms').textContent=matching();
  if(k.startsWith('pro.cv.'))$('#cxDraft').textContent=profileText();
  if(k==='pro.budget'||k.startsWith('pro.cost.'))$('#cxMoney').innerHTML=spend();
  if(k.startsWith('pro.reply.')){
   for(let j=0;j<3;j++){
    const marker='pro.mark.'+role+'.'+round54+'.'+j;
    delete s.checks[marker];
    const control=$('[data-key="'+marker+'"]');
    if(control)control.checked=false
   }
   save();score=scores54(x,role,s.checks,ev,plan)
  }
  if(k.startsWith('pro.skill.')||k.startsWith('pro.demo.')||k.startsWith('pro.url.')||k.startsWith('pro.reply.')||k===('pro.'+wk+'.note')){
   const old=$('.cx54');
   if(!old)return;
   const temp=document.createElement('div');temp.innerHTML=view();
   // Refresh summaries without discarding focus, text selection or the input being edited.
   const selectors=['.cxHero','.cxMetrics','.cx54 .coachPair > .stack','.cx54 .card > .between > .tag','.cx54 .card > .actions'];
   for(const selector of selectors){
    const previous=main.querySelectorAll(selector),next=temp.querySelectorAll(selector);
    previous.forEach((node,i)=>{if(next[i]&&!node.contains(t))node.replaceWith(next[i].cloneNode(true))})
   }
   if(panel54===7)old.querySelector('.coachPair').lastElementChild.replaceWith(temp.querySelector('.coachPair').lastElementChild)
  }
 }
 return {view,command,change,input}
}
