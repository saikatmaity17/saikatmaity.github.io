import {labs59,fixtures59,trace59,assess59,python59,project59,zip59} from './rules59.js';
import {record} from './model.js';
import {today,weeks} from './plan.js';

let labIndex59=0,tab59=0,node59=0,example59=0;
export function open59(lesson){
 labIndex59=Math.max(0,labs59.findIndex(l=>l.lesson===lesson));tab59=node59=example59=0
}
const start59=['220','202','022','200','020'];
export function status59(s,i){
 const lab=labs59[i],key='range.'+i+'.',get=k=>s.evidence[key+k]||'';
 const mode=/^[012]{3}$/.test(get('mode'))?get('mode'):start59[i];
 const last=/^[012]{3}$/.test(get('last'))?get('last'):'';
 const result=last?assess59(lab,last):null;
 const n=s.events.filter(e=>e.kind==='lab'&&e.id==='range.'+i).length;
 const answers=lab.questions.map((q,j)=>get('q'+j));
 const score=answers.filter((a,j)=>a===String(lab.questions[j][2])).length;
 const submitted=answers.every(x=>/^[012]$/.test(x));
 return {lab,key,mode,last,result,n,answers,score,submitted,passed:result?.passed===9,
  documented:get('note').trim().length>=30,reflected:get('interview').trim().length>=30}
}
export function practice59({s,btn,go,esc,card,tag,bar,evidence,save,redraw,toast,download,navigate}){
 const all=labs59.map((_,i)=>status59(s,i)),idx=labIndex59;
 const {lab,mode,key,last,result,answers,score,submitted,n}=all[idx];
 const records=fixtures59(lab),passed=all.filter(x=>x.passed).length;
 const next=all.map((x,i)=>({i,priority:x.passed?100:x.result?.passed??10})).sort((a,b)=>a.priority-b.priority)[0].i;
 const op=(a,l,c)=>btn('range:'+a,l,c);
 const pill=(a,t,active)=>`<button type="button" data-do="range:${a}" class="${active?'primary':'btn'}" aria-pressed="${active}">${esc(t)}</button>`;
 const fmt=v=>esc(JSON.stringify(v));
 const gateName=i=>lab.gates[i][1];
 function setup(){
  return card('Policy builder',`<p>${lab.goal}</p>${lab.gates.map(([k,t,v],i)=>{
   const order=[0,1,2].map(j=>(idx+i+j)%3);
   return `<label class="wwRule">${i+1} · ${t}<select data-sim="${i}">${order.map(j=>`<option value="${j}" ${mode[i]==j?'selected':''}>${v.slice(0,j+1).map(fmt).join(' or ')}</option>`).join('')}</select></label>`
  }).join('')}<div class="actions">${op('run','Run 9 tests','primary')}${op('reset','Reset rules')}${btn('week:'+lab.lesson,'Open lesson','link')}</div>
  <small>${n} scored runs · ${last===mode?'This configuration was tested.':'Run tests to record this configuration.'}</small>`)
 }
 function diagram(){
  const row=records[example59],path=trace59(lab,mode,row.data);
  const fail=path.indexOf(false),out=lab.outcome[Number(fail<0)];
  return card('Decision trace',`<label class="wwRule">Inspect a synthetic record<select data-sim="example">${records.map((r,i)=>`<option value="${i}" ${example59===i?'selected':''}>Record ${i+1} · ${Object.values(r.data).map(fmt).join(' / ')}</option>`).join('')}</select></label>
  <div class="wwPath" aria-label="Decision flow">${lab.gates.map(([k,t],i)=>`<button aria-pressed="${i===node59}" data-do="range:node,${i}" class="${fail!==-1&&i>fail?'idle':path[i]?'yes':'no'}"><small>0${i+1} · ${fail!==-1&&i>fail?'Skipped':path[i]?'Pass':'Stop'}</small>${t}<strong>${fmt(row.data[k])}</strong></button>`).join('')}</div>
  <div class="wwFocus"><b>${gateName(node59)}</b><p>${lab.gates[node59][3]}</p></div>
  <p>Decision <b>${out}</b> · Expected <b>${lab.outcome[+row.expected]}</b></p><small>Choose a stage to inspect its rule. Processing stops at the first failed check.</small>`,tag('Record '+(example59+1)))
 }
 function results(){
  if(!result)return card('Test results','<p>Run the starter rules first. Select a mismatch to trace the record and change one rule at a time.</p>');
  const gap=result.gaps.indexOf(Math.max(...result.gaps)),changed=last!==mode;
  return card('Last run · '+result.passed+'/9',`${bar(result.passed,9)}
  <p>${result.unsafe} false accepts · ${result.blocked} false rejects</p>
  ${changed?'<p>Rules changed since this run. Traces now use your current choices.</p>':''}
  <div class="wwFocus">${result.passed===9?lab.challenge:'Revisit '+gateName(gap)+'. '+lab.gates[gap][3]}</div>
  <div class="wwRecords">${result.rows.map((x,i)=>`<button data-do="range:trace,${i}" class="${x.actual===x.expected?'':'bad'}"><b>${i+1} · ${x.actual===x.expected?'Match':'Mismatch'}</b><small>${lab.outcome[+x.actual]} / expected ${lab.outcome[+x.expected]}</small></button>`).join('')}</div>`,tag('Attempt '+n))
 }
 function python(){
  const custom=s.evidence[key+'json']??JSON.stringify(records[0].data,null,2);
  return `<div class="wwCols"><div class="stack">${setup()}${card('Try your own record',`<p>Use fictional values only. Try a missing field or a different type. The browser reads 1.0 as 1. Use Python to check decimal types.</p><textarea data-proof="${key}json" aria-label="JSON record" maxlength="6000" rows="6">${esc(custom)}</textarea><div class="actions">${op('preview','Preview record','primary')}${op('sample','Load selected record')}</div><p id="wwPreview" role="status"></p>`)}</div>
  ${card('Generated Python',`<p>The browser simulates the selected rules. Download the project to edit and run real Python locally.</p><pre>${esc(python59(lab,mode))}</pre><div class="actions">${op('zip','Download project ZIP','primary')}</div><p>Extract the folder, then run both commands from it.</p><pre>python3 policy.py\npython3 -m unittest -v</pre><small>Python 3.10+ · No dependencies · Starter rules can intentionally fail tests.</small>`)}</div>${results()}`
 }
 function interview(){
  return `<div class="wwCols">${card('Interview simulation',`<p>You are explaining the ${lab.name} decision to a hiring panel. Answer each follow-up, then describe the evidence behind your decision.</p>${lab.questions.map(([q,opts,ok,why],j)=>`<div class="wwQ"><b>${j+1}. ${q}</b>${opts.map((text,i)=>pill('answer,'+j+','+i,text,answers[j]===String(i))).join('')}${answers[j]?`<p>${+answers[j]===ok?'Correct':'Revisit this answer'} · ${why}</p>`:''}</div>`).join('')}<small>Latest answers count. You may retry.</small>`,tag(submitted?score+'/2':'In progress'))}
  ${card('Explain your decision',`<p>Describe the initial failure, the change you made, one passing test and a limitation. Keep it under 90 seconds when speaking.</p>${evidence(key+'interview','Your interview notes','What did you verify? What remains uncertain?')}<p>Written answers are for self-review. Only the two choices receive an automatic score.</p><div class="actions">${op('report','Download assessment')}${go(16,'More interviews')}</div>`)}</div>`
 }
 function portfolio(){
  const documented=all.filter(x=>x.passed&&x.documented).length;
  return `<div class="wwCols">${card('Portfolio evidence',`<h3>${lab.title}</h3>${evidence(key+'note','Record your contribution','Describe a failed test, a change and your retest. Use fictional data.')}<p>Write at least 30 characters and pass all nine checks to count a documented lab.</p>
  <div class="actions">${op('zip','Download project ZIP','primary')}${op('report','Download assessment')}</div>
  <small>The ZIP includes your current rules, synthetic fixtures, tests, GitHub workflow and README template. Both exports exclude private notes and custom records. Use Academy backup to keep those.</small>`)}
  ${card('Achievements',`<p>${passed}/5 simulations passed · ${documented}/5 documented</p>${bar(documented,5)}
  ${all.map((x,i)=>op('pick,'+i,'<span class="grow">'+x.lab.name+'<small>'+(x.result?x.result.passed+'/9 on last run':'Not tested')+' · Interview '+(x.submitted?x.score+'/2':'pending')+'</small></span>'+tag(x.passed&&x.documented?'Documented':x.passed?'Passed':'Practise'),'line')).join('')}
  <p>${all.every(x=>x.submitted&&x.score===2)?'✓ Interview set complete':'Answer all ten interview questions correctly to finish the set.'}</p>${go(12,'Open GitHub portfolio')}`)}</div>`
 }
 function view(){
  const suggested=passed===5?'All five passed. Review your contributions.':'Recommended next · '+labs59[next].name;
  return `<div class="stack ww59"><section class="wwHead"><div><small>WHITE WOLF &nbsp; / &nbsp; SIMULATION ${idx+1} OF 5</small><h2>${lab.title}</h2><p>${suggested}</p>${op(passed===5?'tab,3':'pick,'+next,passed===5?'View portfolio':'Open recommendation','btn')}</div><div class="wwGauge" style="--ww:${passed*20}%"><b>${passed}/5</b><small>passed</small></div></section>
  <div class="actions">${labs59.map((l,i)=>pill('pick,'+i,l.name,idx===i)).join('')}</div>
  <div class="wwTabs">${['Simulation','Python playground','Interview','Evidence'].map((v,i)=>pill('tab,'+i,v,tab59===i)).join('')}</div>
  ${tab59===0?`<div class="wwCols">${setup()}${diagram()}</div>${results()}`:tab59===1?python():tab59===2?interview():portfolio()}</div>`
 }
 function change(t){
  if(t.dataset.sim==='example')example59=+t.value;
  else{const bits=[...mode];bits[+t.dataset.sim]=t.value;s.evidence[key+'mode']=bits.join('');save()}
  redraw();document.querySelector('[data-sim="'+t.dataset.sim+'"]')?.focus({preventScroll:true})
 }
 function command(arg){
  const [act,a,b]=arg.split(',');
  if(act==='jump'){open59(+a);navigate(36);return}
  if(act==='pick')open59(labs59[+a].lesson);
  if(act==='tab')tab59=+a;
  if(act==='node')node59=+a;
  if(act==='trace'){
   tab59=0;example59=+a;
   const path=trace59(lab,mode,records[example59].data);
   node59=Math.max(0,path.findIndex((v,i)=>v!==lab.gates[i][2].slice(0,2).includes(records[example59].data[lab.gates[i][0]])))
  }
  if(act==='reset')delete s.evidence[key+'mode'];
  if(act==='run'){
   const r=assess59(lab,mode);
   s.evidence[key+'last']=mode;
   record(s,'lab',lab.lesson,'range.'+idx,r.passed===9);
   toast(r.passed+'/9 checks matched');
  }
  if(act==='answer')s.evidence[key+'q'+a]=b;
  if(act==='sample')s.evidence[key+'json']=JSON.stringify(records[example59].data,null,2);
  if(act==='preview'){
   const out=document.querySelector('#wwPreview');
   try{
    const data=JSON.parse(document.querySelector('[data-proof="'+key+'json"]').value);
    if(!data||typeof data!=='object'||Array.isArray(data))throw Error();
    const i=trace59(lab,mode,data).indexOf(false);
    out.textContent=i<0?lab.outcome[1]+' · All three checks passed':lab.outcome[0]+' · Stopped at '+gateName(i)
   }catch{out.textContent='Enter a valid JSON object with quoted field names.'}
   return
  }
  if(act==='zip')return download(lab.slug+'.zip',zip59(project59(lab,mode)),'application/zip');
  if(act==='report')return download('lab-assessment-'+today()+'.md',['# White Wolf · Practice assessment',today(),'Synthetic exercises. Latest recorded results only. Written work is self-assessed.',...all.map(x=>'## '+x.lab.name+'\n'+x.n+' runs · '+(x.result?x.result.passed+'/9 · '+x.result.unsafe+' false accepts · '+x.result.blocked+' false rejects':'Untested')+'\n\nInterview '+(x.submitted?x.score+'/2':'incomplete')+' · Evidence '+(x.passed&&x.documented?'recorded':'pending')+'\n\nNext practice · '+(!x.result?'Run the baseline':x.passed?x.lab.challenge:x.lab.gates[x.result.gaps.indexOf(Math.max(...x.result.gaps))][3]))].join('\n\n'),'text/markdown');
  save();redraw();
  if(typeof document!=='undefined'&&['trace','pick','tab','run'].includes(act))document.querySelector(act==='run'?'.ww59>.card':'.wwTabs')?.scrollIntoView({block:'start'})
 }
 return {view,change,command,refreshEvidence(){const panel=document.querySelector('.ww59 .wwCols');if(panel&&tab59===3){const fragment=document.createElement('template');fragment.innerHTML=portfolio();panel.lastElementChild.replaceWith(fragment.content.firstElementChild.lastElementChild)}}}
}
