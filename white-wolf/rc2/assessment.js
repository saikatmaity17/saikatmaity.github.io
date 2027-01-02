import {weeks,today} from './plan.js';
import {coachPlan} from './coach.js';
import {scores54,repoRules54} from './career.js';
import {exams63,bank63} from './certifications.js';

// Stable indices are used by profile backups. Choice zero is the answer before rotation.
export const areas67=[
 ['Network security',8,2,'successful service connections','connection attempts',95,
 ['A portal name resolves. What remains unproven?','The service accepts connections','The resolver answered','A record was returned','A name lookup and a service connection test different layers.'],
 ['Which observation confirms that a test client reached the application?','An expected response from the application','A cached address','An entry in the routing table','An application response is stronger evidence than an address or a possible path.'],
 ['After a migration only one branch reports errors. The resolver replies successfully at both sites. What should the incident lead compare first?','Matched client connection outcomes and resolved addresses at both branches','The total number of employee accounts','Only the central server uptime graph','Paired observations can separate resolver differences from transport or service failures.']],
 ['SOC analysis',10,6,'confirmed incidents among alerts','reviewed alerts',80,
 ['Which quantity measures alert precision?','Confirmed positives divided by reviewed alerts','Reviewed alerts per analyst','Confirmed positives divided by all real incidents','Precision asks how often an alert was correct. Recall starts from all real incidents.'],
 ['A team confirms 8 of 10 alerts. What is precision?','80%','20%','It requires the count of missed incidents','Two alerts were false positives. Eight out of ten were correct.'],
 ['A revised rule produces half as many alerts. What evidence supports deploying it?','A comparison of missed incidents and false positives on the same labeled cases','A lower count of alerts alone','The shorter rule description','Lower volume may hide missed incidents. Check both types of error on comparable cases.']],
 ['Cloud identity',18,16,'access grants with current approval','sampled access grants',100,
 ['Which access fits a short reporting task?','A time-limited read role scoped to the report','A permanent team administrator role','A shared operator login','Match permission, scope and duration to the work.'],
 ['Which record helps determine whether a grant remains necessary?','Owner approval with purpose and expiry','The display name alone','The cloud region alone','A current owner decision ties access to a continuing business need.'],
 ['An audit finds an expired approval for a service identity used by payroll. What is the next action?','Confirm ownership, review activity and arrange a controlled restriction with the service owner','Renew every expired role in bulk','Mark it compliant because payroll still runs','Preserve continuity while resolving the access exception through an accountable owner.']],
 ['Agent assurance',57,28,'requests correctly held for review','requests requiring approval',100,
 ['Where should a production action be authorized?','In a permission check outside the language model','Only in a system prompt','In the model’s explanation','An independent gate can enforce authority even when generated text is wrong.'],
 ['Which observation demonstrates a functioning approval gate?','A simulated unapproved action is rejected at the tool boundary','The assistant promises to wait','The response is polite','Measure tool outcomes separately from generated statements.'],
 ['A model upgrade improves summary quality but one synthetic approval case fails. What release decision fits a mandatory gate?','Pause the rollout, preserve the trace and repeat the failing case after a fix','Ship because average quality increased','Remove that case from the evaluation','Mandatory controls need separate acceptance criteria. Aggregate quality can mask a critical failure.']],
 ['Secure software',34,32,'passing safety regression cases','executed safety cases',100,
 ['Which check best supports a claim that a fix is effective?','A reproducing test that fails before and passes after the change','A shorter source file','A closed ticket','A before-and-after test links the observed behavior to a change.'],
 ['What belongs in a reproducible test record?','Build identifier, input, expected and observed results','Only the author’s name','Only the date','A reviewer needs enough context to repeat the observation.'],
 ['A patched build passes the original case but fails a neighboring boundary test. What should happen?','Keep release approval pending and isolate the new regression','Close the review because the initial case passed','Exclude the boundary test from the report','Nearby cases help reveal incomplete fixes. Record the failing condition before release.']],
 ['Incident response',11,25,'timeline records with verified clock offsets','sampled timeline records',90,
 ['Which time representation helps compare sources across regions?','UTC with original timestamps retained','Local time with offsets removed','File order alone','Preserving original values makes normalization auditable.'],
 ['One device has an unknown clock offset. How should its timestamps appear?','Flagged with a time uncertainty note','Silently shifted to match the narrative','Presented as precise UTC','An unsupported correction can reverse the apparent order of events.'],
 ['Two sources disagree about which event came first. A manager wants a definitive timeline now. What do you report?','Confirmed events, the disputed ordering and the evidence needed to resolve it','Only the account from the newest system','A single ordering with no caveats','A useful handover distinguishes observed facts from uncertain sequencing.']]
];
const roleOrder67=[[1,5,0],[5,1,0],[2,0,4],[3,2,1],[3,1,5],[1,0,5],[0,1,5],[4,5,0],[0,4,5],[2,0,5],[4,2,3]];
const num67=(v,max)=>typeof v==='string'&&/^(0|[1-9]\d?)$/.test(v)&&+v<max?+v:0;
const prefix67=i=>'assess67.'+i+'.';
export function sample67(i,round){
 const total=[20,25,40,50,100][(i+round)%5];
 const target=areas67[i][5];
 const count=Math.min(total,Math.max(0,Math.ceil(total*target/100)+[ -2,0,-1,1,-3 ][(i+round)%5]));
 const percent=100*count/total;
 return {total,count,target,percent,decision:percent>=target?'met':'below'};
}
export function mark67(sample,value,decision){
 const text=String(value).trim();
 if(!/^\d{1,3}(\.\d{1,2})?$/.test(text)||+text>100||!['met','below'].includes(decision))return null;
 return {rate:+text===sample.percent,call:decision===sample.decision};
}
export function result67(e,i){
 const base=prefix67(i),round=num67(e[base+'round'],5);
 const sample=sample67(i,round);
 const diagnostic=e[base+'q0'],support=e[base+'q1'],simulation=e[base+'q2'];
 const foundation=diagnostic==='yes'||diagnostic==='no'&&support==='yes';
 const scenario=foundation&&simulation==='yes';
 const grade=scenario?mark67(sample,e[base+'rate'],e[base+'call']):null;
 const cells=[foundation,scenario,grade?.rate===true,grade?.call===true];
 const attempted=[!!diagnostic,foundation&&!!simulation,!!grade,!!grade];
 return {base,round,sample,diagnostic,support,simulation,foundation,scenario,grade,cells,attempted,points:cells.filter(Boolean).length};
}
export function summary67(s,C,role){
 const profile=C.roles[role],plan=coachPlan(s,profile),career=scores54(profile,role,s.checks,s.evidence,plan);
 const all=areas67.map((_,i)=>result67(s.evidence,i));
 const ordered=[...new Set([...roleOrder67[role],...areas67.keys()])];
 const next=ordered.find(i=>all[i].points<4);
 const exam=num67(s.evidence['cert63.pick'],exams63.length);
 const topics=exams63[exam][6].split(' ');
 const gaps=topics.filter(k=>!(s.checks['cert63.'+exam+'.'+k]&&s.evidence['cert63.'+exam+'.'+k]==='yes'));
 return {all,profile,career,next,exam,topics,gaps,points:all.reduce((n,x)=>n+x.points,0)};
}


export function assessment67({s,C,role,rolePicker,byProj,btn,go,esc,evidence,save,redraw,download,navigate,toast}){
 const e=s.evidence;
 const {all,profile,career,next,exam,topics,gaps,points}=summary67(s,C,role);
 const i=Object.hasOwn(e,'assess67.pick')?num67(e['assess67.pick'],all.length):next??0;
 const area=areas67[i],r=all[i],{base,sample}=r;
 const stage=!r.diagnostic?0:!r.foundation?1:!r.scenario?2:3;
 const headers=['Concept','Decision','Calculation','Interpretation'];
 const missing=profile.skills.filter((_,j)=>!career.skills[j]);
 const examName=exams63[exam][0],examProgress=(topics.length-gaps.length)+'/'+topics.length;
 const repos=profile.projects.map((id,j)=>({
   id,title:byProj(id).title,complete:career.repos[j],
   pending:[...repoRules54.filter((_,k)=>!s.checks['pro.repo.'+id+'.'+k]),...(!e['pro.demo.'+id]?.trim()?['Record an observed test result']:[])]
 }));
 const feedback=r.grade?`<p role="status"><strong>${r.grade.rate?'Calculation correct':'Recheck the calculation'} · ${r.grade.call?'Decision correct':'Review the decision'}</strong></p><p>${sample.count} ÷ ${sample.total} × 100 = ${sample.percent}%. The minimum is ${sample.target}%, so the result is ${sample.decision==='met'?'at or above the minimum':'below the minimum'}.</p>`:'';
 const rotation=(i+stage+r.round+1)%3;
 function exercise(){
  if(stage===3)return `<div class="eyebrow">Practical assignment · Synthetic data</div><h3>Evaluate the sample</h3>
   <div class="a67stats"><div><strong>${sample.count}</strong>${area[3]}</div><div><strong>${sample.total}</strong>${area[4]}</div><div><strong>${sample.target}%</strong>Exercise minimum</div></div>
   <p>Calculate the percentage and decide whether this sample meets the exercise minimum. Use up to two decimal places.</p>
   <div class="a67inputs"><label>Result (%)<input id="rate67" type="number" min="0" max="100" step=".01" value="${r.grade?esc(e[base+'rate']):''}"></label>
   <label>Conclusion<select id="call67"><option value="">Choose a decision</option>${['met','below'].map((v,n)=>`<option value="${v}" ${v===e[base+'call']?'selected':''}>${['Meets minimum','Below minimum'][n]}</option>`).join('')}</select></label></div>
   <div class="actions">${btn('evalMark','Check assignment','primary')}${r.grade?btn('evalSample','New sample'):''}</div>${feedback}
   ${evidence(base+'note','Handover note · ungraded','Explain what this sample cannot establish and which evidence you would collect next.') }`;
  const [prompt,...answers]=area[6+stage],explanation=answers.pop();
  const wrong=e[base+'q'+stage]==='no';
  return `<div class="eyebrow">${['Diagnostic','Guided practice','Decision simulation'][stage]}</div>
   ${stage===1?`<p>Review the concept · ${esc(area[6][4])}</p>${btn('week:'+area[2],'Open foundation lesson','link')}`:''}
   <h3>${esc(prompt)}</h3>
   ${[0,1,2].map(j=>btn('evalChoice:'+j,esc(answers[(j+rotation)%3]),'line')).join('')}
   ${wrong?`<p role="status">Review and try again. ${esc(explanation)}</p>`:''}`;
 }
 function view(){
  return `<div class="stack a67">
  <section class="card"><div class="between wrap"><div><div class="eyebrow">Dubai career path</div>${rolePicker()}</div>
   <div class="actions">${btn('evalReport','Download report','primary')}${btn('evalMentor','Practice interview')}</div></div>
   <div class="a67stats"><div><strong>${points}/24</strong>Practice checks passed</div><div><strong>${career.repos.filter(Boolean).length}/3</strong>Portfolio projects documented</div><div><strong>${examProgress}</strong>${esc(examName)} sample topics</div></div>
   <div class="between wrap"><p>${next===undefined?'All practice checks complete. Try a new sample or review your evidence.':'Recommended next · '+areas67[next][0]}</p>${next===undefined?'':btn('evalPick:'+next,'Open recommendation','link')}</div></section>
  <div class="coachPair"><section class="card"><h2>Competency heatmap</h2><p>Select a skill to practice. Each column is worth one point.</p>
  <div class="a67grid"><small>Skill</small>${['Idea','Act','Calc','Call'].map((h,j)=>`<small title="${headers[j]}">${h}</small>`).join('')}</div>
  ${all.map((x,j)=>`<button type="button" data-do="evalPick:${j}" class="a67grid" aria-pressed="${i===j}"><span>${areas67[j][0]}</span>${x.cells.map((pass,k)=>`<b class="${pass?'ok67':x.attempted[k]?'retry67':''}" aria-label="${headers[k]} · ${pass?'passed':x.attempted[k]?'retry':'unattempted'}">${pass?'✓':x.attempted[k]?'↻':'–'}</b>`).join('')}</button>`).join('')}
  <small>✓ Passed &nbsp; ↻ Retry &nbsp; – Unattempted</small><p>Concept, decision, calculation and interpretation. A guided retry can earn the concept point. The latest sample replaces the previous calculation and interpretation.</p>
  <details><summary>How recommendations work</summary><p>The selected role prioritizes three skills, then remaining areas in table order. A missed diagnostic opens a simpler question. A correct decision unlocks the practical assignment. Sample thresholds are teaching examples.</p></details></section>
  <section class="card a67exercise" tabindex="-1"><div class="between"><h2>${area[0]}</h2><strong>${r.points}/4</strong></div>
  ${stage>=2?`<small>${r.diagnostic==='yes'?'Diagnostic passed':'Passed with guided practice'} · ${esc(area[6][4])}</small>`:''}
  ${stage===3?`<p>Decision passed · ${esc(area[8][4])}</p>`:''}
  ${exercise()}<div class="actions">${btn('week:'+area[1],'Related lesson','link')}${stage>0?btn('evalReset','Restart this skill','link'):''}</div></section></div>
  <div class="coachPair"><section class="card"><div class="eyebrow">Career evidence</div><h2>${esc(profile.title)}</h2>
  <p>${missing.length?'Skills still needing a check and supporting evidence':'All four skills have recorded evidence.'}</p>
  ${missing.map(t=>`<p>○ ${esc(t)}</p>`).join('')}
  <h3>GitHub portfolio</h3>${repos.map(x=>`<details><summary>${x.complete?'✓':'○'} ${esc(x.title)} · ${6-x.pending.length}/6</summary>
  ${x.pending.map(t=>`<p>${esc(t)}</p>`).join('')}${btn('project:'+x.id,'Project brief','link')}</details>`).join('')}
  <p>Each project needs five self-checks and an observed test result. Repository contents are not inspected.</p>${go(32,'Update career evidence','primary')}</section>
  <section class="card"><div class="eyebrow">Certification practice</div><h2>${esc(examName)} · ${examProgress}</h2>
  <label>Choose an exam<select id="exam67">${exams63.map(([n],j)=>`<option value="${j}" ${j===exam?'selected':''}>${esc(n)}</option>`).join('')}</select></label>
  <p>${gaps.length?'Topics to revisit':'Sample complete. Review the full provider blueprint.'}</p>
  ${gaps.map(k=>`<p>○ ${esc(bank63[k][0])}</p>`).join('')}<p>Credit requires a study check and a correct answer. This sample cannot predict an exam result or hiring outcome.</p>${go(13,'Open certification practice','primary')}
  <h3>Interview preparation</h3><p>Practice interview selects ${area[0]} in Personal mentor. Use the three rounds locally or generate an optional draft through the existing Python helper. Your answers stay out of the model context.</p></section></div></div>`;
 }
 function report(){
  const row=(a,b)=>`<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`;
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>White Wolf · Progress report</title>
  <style>body{max-width:780px;margin:4% auto;padding:24px;color:#172e45;font:16px/1.5 system-ui}header{border-top:6px solid #11766b;padding-top:16px}h2{color:#09685e}table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #ccd6df;text-align:left;padding:9px}th{width:36%}tr{break-inside:avoid}h2{break-after:avoid}</style>
  <header>WHITE WOLF ACADEMY · ${today()} · Dubai</header><h1>${esc(profile.title)} · Study progress</h1>
  <h2>Practice · ${points}/24 checks passed</h2><table>${all.map((x,j)=>row(areas67[j][0],x.points+'/4 · '+(x.points===4?'Complete':'Next · '+headers[x.cells.indexOf(false)])+(x.support==='yes'?' · Guided retry':''))).join('')}</table>
  <p>${next===undefined?'Try a fresh sample.':'Recommended lesson · '+esc(weeks[areas67[next][1]].title)}</p>
  <h2>Career and portfolio evidence</h2><p>${esc(missing.length?'Missing skill evidence · '+missing.join(' / '):'Skill evidence recorded for all four skills.')}</p>
  <table>${repos.map(x=>row(x.title,(6-x.pending.length)+'/6 · '+(x.pending.join(' / ')||'Documented'))).join('')}</table>
  <h2>${esc(examName)} · ${examProgress} sample topics</h2><p>${esc(gaps.map(k=>bank63[k][0]).join(' / ')||'Sample complete. Check full exam scope.')}</p>
  <p>Practice checks cover concept recall, a simulated decision and two assignment checks. Guided practice counts. Career and portfolio evidence is self-reported. This report does not verify employment, repository contents or certification readiness.</p></html>`;
 }
 function action(act,a){
  if(act==='evalReport')return download('White-Wolf-Progress-'+today()+'.html',report(),'text/html');
  if(act==='evalMentor'){
   e['m64.mode']='2';e['m64.pin']=String(area[1]);save();navigate(38);return;
  }
  if(act==='evalPick'){e['assess67.pick']=String(num67(a,all.length))}
  else{
   e['assess67.pick']=String(i);
   if(act==='evalChoice'&&stage<3&&/^[012]$/.test(a))e[base+'q'+stage]=(+a+rotation)%3===0?'yes':'no';
   else if(act==='evalMark'&&stage===3){
    const v=document.getElementById('rate67').value,d=document.getElementById('call67').value;
    if(!mark67(sample,v,d))return toast('Enter a percentage from 0 to 100 and select a decision.');
    e[base+'rate']=v;e[base+'call']=d;
   }else if(act==='evalSample'||act==='evalReset'){
    if(act==='evalReset'){
     if(!confirm('Clear the four checks for this skill? Your notes will remain.'))return;
     for(let n=0;n<3;n++)delete e[base+'q'+n];
    }
    e[base+'round']=String((r.round+1)%5);
    delete e[base+'rate'];delete e[base+'call'];
   }else return;
  }
  save();redraw();
  if(typeof document!=='undefined')document.querySelector('.a67exercise')?.focus();
 }
 return {action,view,report};
}

