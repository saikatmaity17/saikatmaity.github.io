import {today,weeks,day} from './plan.js';
import {coachPlan,lineage} from './coach.js';
import {week54,scores54} from './career.js';
import {record} from './model.js';

const shift56=(d,n)=>new Date(Date.parse(d)+n*day).toISOString().slice(0,10);
const effort56=['quiz','pass','again','lab','complete'];
export function days56(s,date){
 const dates=new Set([...s.sessions.filter(x=>x.min>0),...s.events.filter(x=>effort56.includes(x.kind)),...s.cycles].map(x=>x.date).filter(d=>d<=date));
 let streak=0,best=0,previous='',length=0;
 for(const d of [...dates].sort()){
  length=previous&&shift56(previous,1)===d?length+1:1;
  best=Math.max(best,length);previous=d
 }
 if(previous===date||previous===shift56(date,-1))streak=length;
 return {dates,streak,best}
}
export function weekStats56(s,date,offset=0){
 const start=shift56(week54(date),offset*7);
 const days=Array.from({length:7},(_,i)=>shift56(start,i));
 const include=x=>days.includes(x.date)&&x.date<=date;
 const events=s.events.filter(include);
 const rows=days.map(d=>({date:d,minutes:s.sessions.filter(t=>include(t)&&t.date===d).reduce((a,b)=>a+b.min,0),
  work:events.filter(e=>e.date===d&&effort56.includes(e.kind)).length+s.cycles.filter(c=>include(c)&&c.date===d).length}));
 const stats=[['Quiz',['quiz']],['Cases',['lab']],['Recall',['pass','again']]].map(([label,kinds])=>{
  const tries=events.filter(e=>kinds.includes(e.kind));
  return {label,n:tries.length,ok:tries.filter(e=>e.ok).length}
 });
 return {start,end:days[6],rows,stats,minutes:rows.reduce((a,b)=>a+b.minutes,0),
 active:rows.filter(r=>r.minutes||r.work).length,cycles:s.cycles.filter(include).length,
 misses:[...new Set(events.filter(e=>effort56.includes(e.kind)&&!e.ok).map(e=>e.i))]}
}
export function study56(s,profile,role,date=today()){
 const plan=coachPlan(s,profile,date),activity=days56(s,date);
 const score=scores54(profile,role,s.checks,s.evidence,plan);
 const recent=s.events.filter(e=>['quiz','lab','pass','again'].includes(e.kind)&&e.date<=date);
 const issues=new Map();
 for(const e of recent){
  const type=e.kind==='quiz'?'Quiz':e.kind==='lab'?(e.id.startsWith('range.')?'Simulation':'Case'):'Recall',key=type+'.'+e.i;
  if(e.ok)issues.delete(key);else issues.set(key,{type,i:e.i,date:e.date})
 }
 const gaps=[...issues.values()].sort((a,b)=>Number(plan.ids.includes(b.i))-Number(plan.ids.includes(a.i))||a.date.localeCompare(b.date));
 const queue=[...new Set([...plan.due.map(d=>d.w.i),...gaps.map(x=>x.i),...plan.available.map(x=>x.i),...plan.target])];
 const next=plan.next,w=weeks[next],item=gaps[0];
 const cycle=profile.projects.find(id=>!s.cycles.some(c=>c.id===id))||profile.projects[0];
 const budget=[30,60,120,240,360].includes(+s.evidence['study.minutes'])?+s.evidence['study.minutes']:s.hours*60;
 const blocks=[
  [5,plan.due.length?'Recall a due concept':'Warm up from memory',weeks[queue[0]].title,'study:card,'+queue[0]],
  item?[10,'Repair a missed '+item.type.toLowerCase(),weeks[item.i].title,item.type==='Simulation'?'range:jump,'+item.i:item.type==='Quiz'?'quiz:'+item.i:item.type==='Case'?'case:'+weeks[item.i].caseId:'study:card,'+item.i]:
  [10,plan.gaps.length?'Study the next prerequisite':'Revisit a core lesson',w.title,'week:'+next],
  [15,'Apply the evidence',w.title,'case:'+w.caseId],
  [10,'Check your understanding',w.title,'quiz:'+next],
  [20,'Record a tested milestone',cycle,'study:tab,4']
 ];
 if(plan.due.length>1)for(const x of plan.due.slice(1,5))blocks.push([5,'Spaced recall',x.w.title,'study:card,'+x.w.i]);
 for(const entry of plan.available.filter(x=>x.i!==next).slice(0,3))blocks.push([20,'Continue the role path',weeks[entry.i].title,'week:'+entry.i]);
 blocks.push([30,'Review your repository',cycle,'project:'+cycle],[10,'Reflect on the week','Check progress and export a report','study:tab,5']);
 let used=0;
 const tasks=blocks.filter(([n])=>{if(used+n>budget)return false;used+=n;return true});
 const badges=[
 ['First session','Study on one day',activity.dates.size,1],
 ['Consistent practice','Reach a three-day streak',activity.best,3],
 ['Recall practice','Recall five distinct lessons successfully',new Set(recent.filter(e=>e.kind==='pass'&&e.ok).map(e=>e.i)).size,5],
 ['Case reviewer','Pass three distinct cases',new Set(recent.filter(e=>e.kind==='lab'&&e.ok).map(e=>e.id)).size,3],
 ['Project builder','Record milestones for two projects',new Set(s.cycles.map(c=>c.id)).size,2],
 ['Core evidence','Complete every core lesson for this role',score.counts[1][0],score.counts[1][1]]
 ];
 return {plan,activity,score,gaps,queue,next,budget,used,tasks,badges,cycle}
}
export function summary56(week,profile,study){
 return ['# White Wolf · Weekly learning report',week.start+' to '+week.end+' · Dubai calendar','',
 week.minutes+' logged minutes · '+week.active+' active days · '+week.cycles+' tested milestones','',
 ...week.stats.map(x=>'- '+x.label+' · '+(x.n?x.ok+' / '+x.n+' successful attempts':'No attempts')),
 '','## Lessons with a missed attempt',...(week.misses.length?week.misses.map(i=>'- '+weeks[i].title):['None recorded.']),
 '','## Current preparation · '+profile.title,'September 2027 goal · '+study.score.percent+'% of preparation rubric. This is a current snapshot, independent of the selected week.',
 ...study.score.counts.map(([n,total],i)=>'- '+['Skills','Core lessons','Project reviews','Interview rounds'][i]+' · '+n+' / '+total),
 '','## Suggested next session',...study.tasks.map(([n,t,d])=>'- '+n+' min · '+t+' · '+d),
 '','Study evidence is self-recorded. No hiring outcome is predicted.'].join('\n')
}

let weekOffset73=0,edit73=-1;
let panel56=0,offset56=0,focus56=null,shown56=false;
export function reset56(){weekOffset73=0;edit73=-1;panel56=offset56=0;focus56=null;shown56=false}
export function planner56({s,profile,role,rolePicker,esc,btn,go,bar,tag,card,box,evidence,byProj,projectRow,projectKeys,count,byCase,save,redraw,download,toast,main}){
 const date=today(),study=study56(s,profile,role,date);
 const {plan,score,gaps,queue,activity,cycle}=study;
 const tabs=['Today','Recall','Skill map','Practical','Projects','Weekly report','Week board · 8.0 RC2'];
 const op=(k,label,cls='btn')=>btn('study:'+k,label,cls);
 const tab=(i,label=tabs[i],cls='link')=>op('tab,'+i,label,cls);
 const split=(a,b)=>'<div class="coachPair">'+a+b+'</div>';
 const metrics=()=>card('September 2027 · Dubai',`<small>${esc(profile.title)} · Current preparation</small><div class="sdTitle">${score.percent}%</div>${score.counts.map(([n,total],i)=>`<div class="between">${['Skills with evidence','Core lessons','Repository reviews','Interview rounds'][i]}<b>${n} / ${total}</b></div>${bar(n,total)}`).join('')}<small>Each category contributes 25%. Self-assessment only.</small>`,go(32,'Career details'));
 const awards=()=>card('Achievements',study.badges.map(([name,why,n,total])=>`<div class="sdBadge"><b>${n>=total?'✓':'○'}</b><div>${name}<small>${why}</small></div><span>${Math.min(n,total)}/${total}</span></div>`).join(''),tag(study.badges.filter(x=>x[2]>=x[3]).length+' / 6'));
 const title=d=>byProj(d)?.title||d;
 function daily(){
  const todo=study.tasks.map(([n,t,d,a],i)=>btn(a,`<b>${String(i+1).padStart(2,'0')}</b><span class="grow">${t}<small>${esc(title(d))}</small></span><span>${n} min ↗</span>`,'line sdTask')).join('');
  const list=gaps.map(x=>btn(x.type==='Simulation'?'range:jump,'+x.i:x.type==='Case'?'case:'+weeks[x.i].caseId:x.type==='Quiz'?'quiz:'+x.i:'study:card,'+x.i,`<span>${esc(weeks[x.i].title)}<small>${x.type} · Missed ${x.date}</small></span>`,'line')).join('');
  return `<section class="sdHero"><div><div class="eyebrow">Dubai · ${date}</div><h2>${esc(profile.title)}</h2><span>${study.used} min planned · ${plan.due.length} reviews due</span></div><div><b>${activity.streak}</b> day streak<small>Best · ${activity.best} days</small></div></section>`+
   split('<div class="stack">'+card('Your next session',`<div class="actions">${[30,60,120,240,360].map(n=>op('time,'+n,n<60?'30 min':n/60+' h',n===study.budget?'primary':'btn')).join('')}</div><small>Suggested blocks within your time limit. The plan adapts as you practise.</small>${todo}`,tag(study.used+' / '+study.budget+' min'))+
    card('Skills to revisit',list||'<p>No unresolved misses recorded. Try a case to establish a baseline.</p>',tab(3,'Practise'))+'</div>','<div class="stack">'+metrics()+awards()+'</div>')
 }
 const idx=focus56??queue[0];
 function recall(){
  const w=weeks[idx],due=plan.calendar.find(x=>x.w.i===idx);
  return split(card('Active recall',`<p>${esc(w.q)}</p>${evidence('study.recall.'+idx,'Explain from memory','Write your answer before revealing the reference.') }
   ${shown56?`<div class="ltResult"><b>Reference answer</b><p>${esc(w.a)}</p><small>Common mistake · ${esc(w.b)}</small></div><div class="actions">${op('again','Try again')+op('pass','Recalled','primary')}</div>`:op('show','Reveal answer','primary')}
   <p>Self-rate honestly. A miss is due immediately. Successful checks advance through 1, 3, 7, 14, 30 and 60 days.</p>`,tag(due?.due||'New'))+
   '',card('Review queue',queue.map(i=>{
    const x=plan.calendar.find(q=>q.w.i===i);
    return op('card,'+i,'<span>'+esc(weeks[i].title)+'<small>'+(x?(x.now?'Due · ':'Next · ')+x.due:'Preview')+'</small></span>','line')
   }).join(''),go(25,'Full queue')))
 }
 function map(){
  const selected=plan.ids.includes(idx)?idx:plan.next;
  const nodes=plan.ids.map(i=>{
   const w=weeks[i],n=plan.scores[i].n;
   return `<button class="sdNode" data-do="study:node,${i}" aria-pressed="${selected===i}"><span>${w.pre==null?'Start':'From '+String(w.pre+1).padStart(2,'0')+' →'} ${String(i+1).padStart(2,'0')}</span>${esc(w.title)}${bar(n,4)}<small>${n===4?'Complete':plan.blockers(i).length?'Prerequisites pending':n+' / 4 checks'}</small></button>`
  }).join('');
  const w=weeks[selected];
  return card('Path to '+esc(w.title),'<div class="sdTrail">'+lineage(selected).map(i=>op('node,'+i,esc(weeks[i].title))).join('<b>→</b>')+'</div><p>'+esc(w.idea)+'</p>'+
   plan.scores[selected].proof.map((v,j)=>'<small>'+(v?'✓ ':'○ ')+['Lesson completed','Evidence recorded','Quiz passed','Case passed'][j]+'</small>').join('')+
   '<div class="actions">'+btn('week:'+selected,'Open lesson','primary')+op('card,'+selected,'Recall')+btn('case:'+w.caseId,'Test in a case')+'</div>',go(20,'Knowledge web'))+'<div class="sdNodes">'+nodes+'</div>'
 }
 function practical(){
  const ids=[...new Set(plan.ids.map(i=>weeks[i].caseId))];
  return card('Practice lab',go(36,'Open five simulations and Python projects'))+card('Practical assessment','<p>Open a fictional case, write your conclusion and choose a decision. The latest verdict sets each status. The explanation needs human review.</p>'+ids.map(id=>{
   const c=byCase(id),last=s.events.findLast(e=>e.kind==='lab'&&e.id===id);
   return btn('case:'+id,'<span class="grow">'+esc(c.title)+'<small>'+esc(c.tech)+'</small></span>'+tag(!last?'Start':last.ok?'Passed':'Retry'),'line')
  }).join(''),go(29,'Enterprise drills'))
 }
 function projects(){
  return profile.projects.map(id=>{
   const p=byProj(id),keys=projectKeys(p),done=s.cycles.filter(x=>x.id===id);
   return card(esc(p.title),projectRow(p)+'<p>'+esc(p.deliver)+'</p>'+evidence('cycle.'+id,'Milestone evidence','Test performed, result, limitation and next change')+box('validated.'+id,'I tested the change and removed private information.')+btn('cycle:'+id,'Save milestone','primary')+
    done.slice().reverse().map(c=>'<details><summary>'+c.date+' · Tested milestone</summary><p>'+esc(c.proof)+'</p></details>').join(''),tag(done.length+' saved'))
  }).join('')
 }
 const week=weekStats56(s,date,offset56);
 function report(){
  const previous=weekStats56(s,date,offset56-1),top=Math.max(1,...week.rows.map(r=>r.minutes));
  return card('Dubai study week',`<div class="actions">${op('prev','← Earlier')}${offset56?op('next','Later →')+op('now','This week'):''}</div>
   <b>${week.start} — ${week.end}</b><p>${week.active} active days · ${week.minutes} min logged · ${week.cycles} project milestones</p>
   <div class="sdChart">${week.rows.map((r,i)=>`<div><b>${r.date>date?'—':r.minutes}</b><div><span style="height:${100*r.minutes/top}%"></span></div><small>${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</small><small>${r.work} acts</small></div>`).join('')}</div>
   <small>Bars show logged minutes. Activities include assessments, recall, completed quests and tested milestones. Streaks count active Dubai days through today or yesterday.</small>
   <h3>Previous week · ${previous.minutes} min across ${previous.active} days</h3>
   ${week.stats.map((r,i)=>`<div class="sdBadge"><div>${r.label}<small>Previous · ${previous.stats[i].ok} / ${previous.stats[i].n}</small></div><span>${r.n?r.ok+' / '+r.n+' successful':'No attempts'}</span></div>`).join('')}
   <h3>Missed during the week</h3>${week.misses.map(i=>op('card,'+i,esc(weeks[i].title),'line')).join('')||'<small>None recorded</small>'}
   <p>Report includes a separate current career snapshot and next session. Private notes are excluded.</p>`,op('export','Download report','primary'))+metrics()
 }
 const monday=shift56(week54(date),7*weekOffset73),key73='week73.'+monday;
 const days73=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
 const goals73=['Learn','Practise','Review','Research','Build'];
 const presets73=[
  ['Network security',[2,40,3,8,18,21,55]],
  ['Agentic AI',[53,26,28,29,30,31,57]],
  ['Secure software & hardware',[41,32,33,34,35,50,36]],
  ['SOC analyst',[6,7,8,10,11,12,37]],
  ['MSc research',[36,51,55,56,57,58,25]]
 ];
 function parse73(raw){
  if(typeof raw!=='string'||raw.length>1000)throw Error();
  const a=JSON.parse(raw);
  if(!Array.isArray(a)||a.length!==7||!a.every(r=>r===null||Array.isArray(r)&&r.length===4&&r.every(Number.isInteger)&&r[0]>=0&&r[0]<weeks.length&&r[1]>=15&&r[1]<=360&&r[2]>=0&&r[2]<5&&[0,1].includes(r[3])))throw Error();
  return a;
 }
 let rows73;
 try{rows73=parse73(s.evidence[key73])}catch{rows73=Array(7).fill(null)}
 const template73=()=> 'WW73-'+JSON.stringify(rows73.map(r=>r&&[...r.slice(0,3),0]));
 function board73(){
  const filled=rows73.filter(Boolean),done=filled.filter(r=>r[3]),mins=filled.reduce((n,r)=>n+r[1],0);
  const heading=card('Plan your week',`<div class="actions">${op('back73','← Previous')+op('now73','This week')+op('next73','Next →')}</div>
   <h3>${monday} – ${shift56(monday,6)} · Dubai</h3>
   <div class="metrics69"><div><b>${done.length} / ${filled.length}</b>Sessions done</div><div><b>${mins}</b>Planned minutes</div><div><b>${7-filled.length}</b>Free days</div></div>
   ${bar(done.length,filled.length)}
   <p>Choose a starting plan or add one session per day. Completion is self-reported and does not change lesson scores or logged study time.</p>
   <div class="actions">${presets73.map(([name],i)=>op('preset73,'+i,name)).join('')}</div>`,tag('v8.0 RC2'));
  const grid=rows73.map((r,i)=>{
   const d=shift56(monday,i),label=days73[i]+' · '+d.slice(5);
   if(edit73===i){
    const sel=(id,label,items,val)=>'<label>'+label+'<select id="'+id+'">'+items.map((x,j)=>'<option value="'+j+'" '+(j===val?'selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label>';
    return card(label,sel('lesson73','Lesson',weeks.map(w=>w.title),r?.[0]??study.next)+sel('goal73','Focus',goals73,r?.[2]??0)+
     '<label>Minutes (15–360)<input id="minutes73" type="number" min="15" max="360" required value="'+(r?.[1]??study.budget)+'"></label><div class="actions">'+op('save73,'+i,'Save session','primary')+op('cancel73','Cancel')+(r?op('remove73,'+i,'Remove','link'):'')+'</div>');
   }
   return card(label,r?`<h3>${esc(weeks[r[0]].title)}</h3><small>${goals73[r[2]]} · ${r[1]} min</small><div class="actions">${btn('week:'+r[0],'Lesson')+btn('quiz:'+r[0],'Quiz')+op('done73,'+i,r[3]?'Undo completion':'Mark done',r[3]?'link':'primary')+op('edit73,'+i,'Edit','link')}</div>`:op('edit73,'+i,'+ Add session'),tag(r?.[3]?'✓ Done':d===date?'Today':r?d<date?'Missed':'Planned':'Free'));
  });
  const sharing=card('Share a study week',`<p>Share the plan code with another learner. It contains only lesson numbers, minutes and focus areas. Paste a code to apply it to the selected week.</p>
  <label>Plan code<textarea id="share73" readonly>${template73()}</textarea></label>
  <div class="actions">${op('copy73','Copy code')+op('export73','Download plan')}</div>
  <label>Incoming plan<textarea id="import73" maxlength="1010" placeholder="WW73-…"></textarea></label>${op('import73','Review plan')}`);
  return heading+'<div class="coachPair">'+grid.join('')+sharing+'</div>';
 }
 function handle73(action,i){
  const rows=rows73.slice();
  let write=false;
  if(action==='copy73'){
   const field=main.querySelector('#share73');field.select();
   if(navigator.clipboard)navigator.clipboard.writeText(field.value).then(()=>toast('Plan code copied'),()=>toast('Copy the selected code manually'));
   else toast('Copy the selected code manually');return;
  }
  if(action==='export73'){
   const lines=rows.map((r,i)=>shift56(monday,i)+' · '+(r?goals73[r[2]]+' · '+weeks[r[0]].title+' · '+r[1]+' min':'Free day'));
   download('white-wolf-'+monday+'.txt',['White Wolf Academy · Dubai',...lines,'','Plan code',template73()].join('\n'),'text/plain');return;
  }
  if(action==='edit73')edit73=i;
  else if(action==='cancel73')edit73=-1;
  else if(action==='back73'||action==='next73'||action==='now73'){
   weekOffset73=action==='now73'?0:Math.max(-52,Math.min(52,weekOffset73+(action==='next73'?1:-1)));edit73=-1;
  }else if(action==='preset73'||action==='import73'){
   let incoming;
   try{
    if(action==='preset73')incoming=presets73[i][1].map((id,j)=>[id,Math.min(360,study.budget),[0,0,1,1,2,3,4][j],0]);
    else{
     const text=main.querySelector('#import73').value.trim();
     if(!text.startsWith('WW73-'))throw Error();
     incoming=parse73(text.slice(5)).map(r=>r&&[...r.slice(0,3),0]);
    }
    if(!incoming.some(Boolean))throw Error();
   }catch{toast('Invalid or empty plan. Your week is unchanged.');return}
   if(!confirm('Replace the week of '+monday+' and its completion marks?\n\n'+incoming.map((r,j)=>days73[j]+' · '+(r?weeks[r[0]].title+' · '+r[1]+' min':'Free')).join('\n')))return;
   rows.splice(0,7,...incoming);write=true;
  }else if(action==='save73'){
   const minutes=main.querySelector('#minutes73');if(!minutes.reportValidity())return;
   rows[i]=[+main.querySelector('#lesson73').value,+minutes.value,+main.querySelector('#goal73').value,0];write=true;
  }else if(action==='remove73'&&confirm('Remove this session?')){rows[i]=null;write=true}
  else if(action==='done73'&&rows[i]){rows[i]=[...rows[i].slice(0,3),1-rows[i][3]];write=true}
  if(write){
   const before=s.evidence[key73],raw=JSON.stringify(rows);parse73(raw);s.evidence[key73]=raw;
   if(!save()){if(before===undefined)delete s.evidence[key73];else s.evidence[key73]=before;toast('Could not save. Your week is unchanged.');return}
   edit73=-1;
  }
  redraw();
  if(edit73>=0)main.querySelector('#lesson73')?.focus();
 }
 function view(){
  return `<div class="stack rs53 sd56"><div class="between"><small>Self-paced learning · Dubai</small>${rolePicker()}</div><div class="cxNav">${tabs.map((t,i)=>`<button data-do="study:tab,${i}" aria-pressed="${i===panel56}">${t}</button>`).join('')}</div>${[daily,recall,map,practical,projects,report,board73][panel56]()}</div>`
 }
 function command(arg){
  const [op,v]=arg.split(',');
  if(op.endsWith('73'))return handle73(op,+v);
  if(op==='export'){download('study-'+week.start+'.md',summary56(week,profile,study),'text/markdown');return}
  if(op==='tab'){panel56=+v;focus56=null;shown56=false}
  if(op==='time')s.evidence['study.minutes']=v;
  if(op==='card'||op==='node'){focus56=+v;shown56=false;panel56=op==='node'?2:1}
  if(op==='show')shown56=true;
  if(op==='again'||op==='pass'){
   if(!shown56)return;
   record(s,op,idx,'review',op==='pass');s.checks['recall'+idx]=op==='pass';
   shown56=false;focus56=queue.find(i=>i!==idx&&plan.due.some(q=>q.w.i===i))??queue[(queue.indexOf(idx)+1)%queue.length];
   toast(op==='pass'?'Recall saved':'Queued for another try')
  }
  if(op==='prev')offset56=Math.max(-520,offset56-1);
  if(op==='next')offset56=Math.min(0,offset56+1);
  if(op==='now')offset56=0;
  save();redraw();if(op!=='time'&&op!=='show')window.scrollTo(0,0)
 }
 return {view,command}
}
