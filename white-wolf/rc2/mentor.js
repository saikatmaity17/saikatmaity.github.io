import {weeks,today} from './plan.js';
import {grade,ready,revision} from './model.js';
import {exams63,bank63} from './certifications.js';
import {runner64} from './mentor-runner.js';

const paths64=[
 ['Network security',2,40,8,55,49,50],
 ['Dubai SOC analyst',6,7,10,11,37,58],
 ['Agentic AI assurance',53,27,28,29,30,31,57],
 ['Secure software & hardware',32,34,35,41,59],
 ['Cloud defence',18,19,20,21,49],
 ['ML & dissertation',24,36,42,55,56,57]
];
const modes64=['Study','Research','Interview'];
const times64=[20,45,60,90,120];
const pick64=(list,key)=>list.findIndex((_,i)=>String(i)===key);
export function session64(s,date=today()){
 const e=s.evidence;
 const goal=Math.max(0,pick64(paths64,e['m64.goal']));
 const mode=Math.max(0,pick64(modes64,e['m64.mode']));
 const minutes=times64.find(x=>String(x)===e['m64.time'])||60;
 const [title,...ids]=paths64[goal],queue=revision(s,date),due=queue.filter(x=>x.now);
 const pin=pick64(weeks,e['m64.pin']);
 const target=ids.map(i=>weeks[i]).find(w=>grade(s,w)<3&&!queue.some(x=>x.w.i===w.i&&!x.now));
 let w=target||weeks[ids.at(-1)],reason=target?'Next skill in your path':'Apply the path in a capstone';
 while(!ready(s,w)&&w.pre!=null){ w=weeks[w.pre];reason='Prerequisite for '+(target||weeks[ids.at(-1)]).title }
 const next=due.find(x=>x.weak&&ids.includes(x.w.i))||due.find(x=>x.weak)||due.find(x=>ids.includes(x.w.i))||due[0];
 if(next){w=next.w;reason=next.weak?'Review a missed check':'Review due '+next.due}
 if(pin>=0){w=weeks[pin];reason='Your selected lesson'}
 const step=Math.floor(minutes/5);
 const blocks=[
  [step,'Recall',w.q],
  [minutes-2*step,['Apply','Design a pilot','Rehearse'][mode],[w.lab,w.research,w.example+' Explain your first decision, the evidence and a limitation.'][mode]],
  [step,'Deliver',['Write a short explanation and a test that would change your mind.','Record the baseline, metric, confounder and stop condition.','Give a 90-second handover. Separate observations from inferences.'][mode]]
 ];
 const task={goal:title,mode:modes64[mode],topic:w.title,lesson:String(w.i),minutes:String(minutes),reason};
 return {goal,mode,minutes,blocks,task,w,queue,due,ids,pin,reason};
}

export function mentor64({s,btn,esc,evidence,flash,go,save,redraw,download}){
 const {goal,mode,minutes,blocks,task,w,queue,due,ids,pin,reason}=session64(s);
 const e=s.evidence,base='m64.'+w.i+'.'+mode;
 const exam=pick64(exams63,e['cert63.pick']);
 const gaps=exams63.flatMap(([name,,,,,,topics],i)=>topics.split(' ').filter(k=>e['cert63.'+i+'.'+k]==='no').map(k=>name+' · '+bank63[k][0]));
 const jobs=['Explain the main decision','Choose evidence','Handle uncertainty'];
 const prompts=[w.example+' What do you do first and why?', 'What evidence would change your initial judgment?',w.failure+' How would you prevent this and explain the remaining risk?'];
 const round=Math.max(0,pick64(jobs,e[base+'.round']));
 const field=(label,key,values,selected)=>`<label>${label}<select data-mentor="${key}">${values.map(([id,text])=>`<option value="${id}" ${selected===id?'selected':''}>${esc(text)}</option>`).join('')}</select></label>`;
 const options=list=>list.map((x,i)=>[i,x]);
 const plan=()=>['# '+task.topic,task.goal+' · '+task.mode+' · '+minutes+' min',reason,...blocks.map(([n,t,d])=>n+' min — '+t+'\n'+d),'## Review queue',...queue.map(x=>x.due+' · '+x.w.title),'## Certificate topics to revisit',...gaps].join('\n\n');
 function workspace(){
  if(mode===0)return `<h3>Retrieval practice</h3><p>Say your answer before revealing it. Rating it updates your revision queue.</p>${flash(w)}${evidence(base+'.note','Explain it in your own words')}`;
  if(mode===1)return `<h3>Dissertation pilot</h3><p>${esc(w.research)}</p><details><summary>Compare with a possible design</summary><p>${esc(w.answer)}</p></details>
  ${evidence(base+'.hyp','Testable hypothesis','Compared with … I expect … because …')}
  ${evidence(base+'.method','Study design','Synthetic data, comparator, primary metric and repeated trials')}
  ${evidence(base+'.risk','Validity and ethics','What would disprove your claim? What permissions are needed?')}
  ${go(15,'Open research centre')}`;
  const key=base+'.r'+round;
  const attempted=jobs.filter((_,j)=>e[base+'.r'+j]?.trim()).length;
  const rubrics=['Named a concrete action','Cited relevant evidence','Acknowledged uncertainty'];
  const missing=rubrics.filter((_,j)=>jobs.some((_,n)=>e[base+'.r'+n]?.trim()&&!s.checks[base+'.r'+n+'.'+j]));
  return `<h3>Mock interview · ${round+1}/3</h3><p>${esc(prompts[round])}</p>${evidence(key,'Your response','Use a project example without confidential details.')}
  <details open><summary>Self-assessment · ${rubrics.filter((_,j)=>s.checks[key+'.'+j]).length}/3</summary>
  ${rubrics.map((t,j)=>`<label><input type="checkbox" data-mentor="score${j}" ${s.checks[key+'.'+j]?'checked':''}> ${t}</label>`).join('')}</details>
  <p>Responses saved · ${attempted}/3</p><p>${attempted?(missing.length?"Practice next · "+missing.join(" · "):"All recorded responses meet your self-assessed criteria. Ask a peer to verify them."):"Write a response and mark the criteria you met."}</p><details><summary>Compare your reasoning</summary><p>${esc([w.why,w.answer,w.advanced][round])}</p></details>
  <div class="actions">${btn('mentorNext',round===2?'Return to round 1':'Next question','primary')}${go(32,'Career assessment')}</div>`;
 }
 function view(){
  const tasks=queue.slice(0,6).map(x=>btn('mentorPin:'+x.w.i,esc((x.weak?'Retry':x.now?'Due':x.due)+' · '+x.w.title),'line')).join('');
  return `<div class="stack m64">
   <section class="card m64tools">${field('Career or study path','goal',options(paths64.map(x=>x[0])),goal)}
   ${field('Session','mode',options(modes64),mode)}${field('Time available','time',times64.map(n=>[n,n+' min']),minutes)}
   ${field('Lesson','pin',[[-1,'Automatic recommendation'],...options(weeks.map(x=>x.title))],pin)}</section>
   <div class="layout"><div class="stack">
   <section class="card m64lead"><div class="eyebrow">${esc(reason)} · ${minutes} min</div><h2>${esc(w.title)}</h2>
   <p>${esc(w.why)}</p><div class="actions">${btn('week:'+w.i,'Open lesson','primary')}${btn('quiz:'+w.i,'Take quiz')}${btn('mentorExport','Save plan')}</div>
   ${blocks.map(([n,t,d])=>`<div class="m64row"><strong>${n} min</strong><div><b>${t}</b><p>${esc(d)}</p></div></div>`).join('')}</section>
   <section class="card">${workspace()}${btn('mentorNotes','Export session notes','link')}</section></div>
   <div class="stack"><section class="card"><div class="eyebrow">Path progress</div><h3>${esc(task.goal)}</h3>
   <p>${ids.filter(i=>grade(s,weeks[i])>=3).length} of ${ids.length} at proficient or above</p>
   ${ids.map(i=>btn('mentorPin:'+i,esc((grade(s,weeks[i])>=3?'✓ ':'')+weeks[i].title),'line')).join('')}
   <small>Select any topic to pin it. Choose Automatic recommendation to resume scheduling.</small></section>
   <section class="card"><h3>${due.length} due · ${queue.filter(x=>x.weak).length} missed</h3>
   ${tasks||'<p>Rate a recall card to schedule a review.</p>'}
   <p>Missed checks come first, then due reviews and prerequisites. Successful reviews advance through 1, 3, 7, 14, 30 and 60 days.</p>${go(25,'Full revision queue')}
   <h3>Certification gaps</h3><p>${esc(gaps.slice(0,6).join(' • ')||'No missed certification questions recorded.')}</p>${go(13,exam<0?'Choose certification':'Resume '+exams63[exam][0])}</section></div></div>
   <section class="card"><div class="eyebrow">Optional AI coaching</div><h3>Generate a second plan with Ollama or Hugging Face</h3>
   <p>The plan above uses local rules. The Python helper sends only the context below on request. Review it before using a hosted model. Provider fees may apply.</p>
   <details><summary>Context and setup</summary><pre>${esc(JSON.stringify(task,null,2))}</pre>
   <p>Save both files together. Open a terminal in that folder with Python 3 and replace MODEL with an installed local model or a supported hosted model ID.</p>
   <code>python3 mentor.py ollama MODEL</code>
   <p>For hosted inference set HF_TOKEN in your terminal environment only.</p><code>python3 mentor.py hf MODEL --send-cloud</code>
   <p>Read mentor-plan.txt and paste the draft below. Check claims against lesson references. Use a local model for private study.</p></details>
   <div class="actions">${btn('mentorContext','Save mentor.json')}${btn('mentorRunner','Save mentor.py')}</div>
   ${evidence(base+'.ai','AI draft for this lesson and mode','Paste plain text here. Drafts do not affect grades.')}</section></div>`;
 }
 function action(act,a){
  if(act==='mentorExport')return download('study-plan.md',plan(),'text/markdown');
  if(act==='mentorContext')return download('mentor.json',JSON.stringify(task,null,2));
  if(act==='mentorRunner')return download('mentor.py',runner64,'text/plain');
  if(act==='mentorNotes')return download('session-notes.txt',[task.topic,task.mode,...(mode===2?prompts:[]),...Object.entries(e).filter(([k])=>k.startsWith(base+'.')&&!k.endsWith('.round')).map(([k,v])=>k.slice(base.length+1)+'\n'+v)].join('\n\n'),'text/plain');
  if(act==='mentorPin'&&pick64(weeks,a)>=0)e['m64.pin']=a;
  if(act==='mentorNext'){e[base+'.round']=String((round+1)%3);e['m64.pin']=String(w.i)}
  save();redraw();
 }
 function change(t){
  const key=t.dataset.mentor;
  if(/^score[012]$/.test(key))s.checks[base+'.r'+round+'.'+key.at(-1)]=t.checked;
  else if(['goal','mode','time','pin'].includes(key)){
   e['m64.'+key]=t.value;
   if(key==='goal')delete e['m64.pin'];
  }else return;
  save();redraw();
 }
 return {view,action,change};
}
