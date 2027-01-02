import {commercial75,colors75} from './commercial.js';
import {campus74} from './campus.js';
import {pulsePanel71,community732} from './pulse71.js';
import {home70,ranked70,extra70} from './home70.js';
import {tenant69} from './tenant.js';
import {account69,checkpoint69} from './accounts.js';
import {laboratory68} from './laboratory.js';
import {assessment67} from './assessment.js';
import {bundled66} from './snapshot66.js';
import {operations66} from './operations.js';
import {desk65} from './research65.js';
import {mentor64} from './mentor.js';
import {academy63} from './certifications.js';
import {shelf62} from './shelf.js';
import {discovery61} from './discovery.js';
import {routeIndex60,routes60,groups60,profileStore60,readData60} from './foundation.js';
import {networkDesk} from './network.js';
import {practice59} from './practice.js';
import {digest58,references58} from './digest.js';
import {center57} from './center.js';
import {planner56,reset56} from './planner.js';
import {hfKit} from './hf-kit.js';
import {readHF,hfScores} from './hf.js';
import {lab55,reset55} from './paired-ui.js';
import {career54,reset54} from './career-ui.js';
import {studyPaths,studyFields,phases,calls53,validStudyDate,schedule53,callStatus,arxivPapers,cleanPaper,savedStudies,bib53,protocol53} from './scholar.js';
import {studioKit} from './kit.js';
import {benchModels,benchChoices,benchTabs,studioRefs,designNodes,traceDesign,sampleRun,parseBench,benchStats,benchReport} from './workbench.js';
import {coachPlan,coachProjects} from './coach.js';
import {sourceURL,briefIndex,monthsFor,filterBrief,signalAge} from './intel.js';
import {agentSteps,agentDone,agentKey,agentLog,evaluateAgent} from './agents.js';
import {selectSources,studyGuide,catalogUI,sourceCard} from './catalog.js';
import {drills,scoreDrill,drillReport} from './enterprise.js';
import {tracks,weeks,today,day} from './plan.js';
import {fresh,validate,dep,permission,stages,levels,grade,record,ready,revision,actions,suggest,transition} from './model.js';
import {web,graphDetail} from './graph.js';
import {parseFeed} from './feed.js';
import {profile} from './profile.js';
import {icon as I,wolf} from './icons.js';
const $=s=>document.querySelector(s), main=$('main'),dlg=$('dialog');
const labels=['Dashboard','Curriculum','Daily quests','Skill tree','Resource library',...tracks.slice(1,7),'Project library','GitHub portfolio','Certifications','Dubai careers','Research centre','Interview practice','Progress analytics','Study notes','Intelligence','Knowledge web','Cyber labs','Hacker mindset','Capstone studio','Red & Purple Team','Revision queue','Foundations','Video library','Offline library','Enterprise drills','Learning engine','AI studio','Career accelerator','AI security lab','Study planner','Agent center','Practice lab','Network security','Personal mentor','Assessments','Interactive labs','Account','Campus','Commercial'];
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
// Email confirmation may return credentials in the fragment. This app uses explicit sign-in.
if(/^#(?:access_token|refresh_token|error_description|error)=/.test(location.hash)){
 history.replaceState(null,'',location.pathname+'#account')
}
let vault60;
function failure60(err){
 $('#warning').textContent=err?.message?.startsWith('Another tab')?err.message:'Storage unavailable, full or invalid. Changes may be temporary. Export your JSON backup before leaving.';
}
let R,P,C,cases,archive,feed,s=fresh(),page=0,modal='',arg='',toastId,quiz=[],qi=0,results=[],role=0;
try{
 vault60=profileStore60(localStorage,validate);
 s=vault60.initial??s;
}catch(err){failure60(err)}
function save(){
 if(accountDesk69.signed()){accountDesk69.changed();return true}
 try{checkpoint69(localStorage)}catch{$('#warning').textContent='Daily backup unavailable. Export your profile.'}
 try{vault60.commit(s);return true}
 catch(err){failure60(err);return false}
}
function restore60(data){
 if(!data)return alert('No previous profile on this device.');
 if(!confirm('Replace current progress with '+Object.keys(data.notes).length+' journal entries, '+data.events.length+' events and '+Object.keys(data.evidence).length+' evidence fields? Export current work first.'))return;
 try{if(accountDesk69.signed())accountDesk69.changed();else vault60.commit(data,true)}
 catch(err){failure60(err);alert('Restore could not be verified. Keep your backup.');return}
 s=data;reset56();reset55();reset54();rsEdit='';rsTab=0;rsQuery='';rsFilter='';loadGoal();dlg.close();render();toast('Backup restored and checked')
}
const toast=t=>{$('#toast').textContent=t;clearTimeout(toastId);toastId=setTimeout(()=>$('#toast').textContent='',3300)};
const checked=k=>s.checks[k]===true,count=keys=>keys.filter(checked).length,pct=(n,d)=>Math.round(n*100/(d||1));
const btn=(action,label,cls='btn',name='')=>`<button type="button" data-do="${action}" class="${cls}" ${name?'aria-label="'+esc(name)+'" title="'+esc(name)+'"':''}>${label}</button>`;
const go=(i,l=labels[i],cls='link')=>btn('go:'+i,l,cls);
const tag=t=>`<span class="tag">${esc(t)}</span>`;
const box=(k,l,cls='check')=>`<label class="${cls}"><input type="checkbox" data-key="${k}" ${checked(k)?'checked':''}>${l}</label>`;
const ext=(url,name)=>!/^https:\/\//i.test(url)?esc(name):`<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(name)}</a>`;
const bar=(n,d)=>`<progress value="${n}" max="${d||1}" aria-label="${n} of ${d}"></progress>`;
const card=(title,body,action='',cls='')=>`<section class="card ${cls}"><div class="between"><h2>${title}</h2>${action}</div>${body}</section>`;
const rows=items=>`<div class="stack">${items.join('')}</div>`;
const tile=(i,c=0)=>`<span class="tile c${c%5}">${I(i,21)}</span>`;
const options=(arr,f='')=>arr.map(v=>`<option ${v==f?'selected':''}>${esc(v)}</option>`).join('');
const dateLabel=(d,long=false)=>new Date(d).toLocaleDateString('en-GB',{timeZone:'UTC',...(long?{weekday:'long',year:'numeric'}:{}),day:'numeric',month:long?'long':'short'});
const minutes=n=>n<60?n+' min':Math.floor(n/60)+'h'+(n%60?' '+n%60+'m':'');
const logged=d=>s.sessions.filter(x=>x.date===d).reduce((n,x)=>n+x.min,0);
const doneWeeks=()=>count(weeks.map(w=>'w'+w.i));
const projectKeys=p=>[...p.steps,...p.tests,p.deliver].map((_,i)=>'p.'+p.id+'.'+i);
const finished=p=>projectKeys(p).every(checked);
const focusProject=()=>P.find(p=>checked('pin.'+p.id))||P.find(p=>s.evidence['cycle.'+p.id]?.trim())||P.find(p=>p.track===tracks[s.focus]&&!finished(p))||P[0];
const timer=()=>btn('timer',I(s.timer?38:26,16)+(s.timer?'<span id="clock">End session</span>':'Start session'),'primary');
function practice(){
 return '<div class="practice"><h3>Permission simulator</h3><p>Each digit controls one group, in order of owner, group and others. Add 4 for read, 2 for write and 1 for execute.</p><label>Three-digit file mode<input id="mode" inputmode="numeric" maxlength="3" value="640"></label><output id="bits" aria-live="polite">rw-r-----</output><p>Try making a file readable and writable by its owner alone.</p></div>'
}
function projectRow(p){
 const keys=projectKeys(p);
 return btn('project:'+p.id,tile(11,2)+`<span class="grow">${esc(p.title)}<small>${p.days} day${p.days===1?"":"s"} · ${count(keys)} / ${keys.length} checks</small>${bar(count(keys),keys.length)}</span>`+I(29),'line')
}
const where=i=>tracks[i];
const trackPage=i=>i===7?24:i===0?26:i+4;
const navOrder=groups60;
const icons=[0,15,6,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,3,11,20,36,5,19,32,26,15,12,3,8,14,11,2,8,11,3,6,17,21,14,15,12];
const initials=()=>displayName().split(/\s+/).map(n=>n[0]).join('').slice(0,2).toUpperCase();
const displayName=()=>s.name.trim()||profile.name||tenant69.brand;
const nav=()=>{
 $('aside').innerHTML=`<div class="brand">${tenant69.brand==='White Wolf'?wolf:'<b class="avatar">'+esc(tenant69.brand.slice(0,2).toUpperCase())+'</b>'}<div>${esc(tenant69.brand)}<small>${esc(tenant69.edition||'Academy')} · 7.5</small></div></div><nav aria-label="Academy">${navOrder.map((group,k)=>`<div class="caption">${['Today','Learn','Practice','Research','Career','Library'][k]}</div>`+group.map(i=>`<button data-do="go:${i}" ${page===i?'aria-current="page"':''}>${I(icons[i])}${labels[i]}</button>`).join('')).join('')}</nav><button class="profile" data-do="settings"><b class="avatar">${esc(initials())}</b><span>${esc(displayName())}<small>${tracks[s.focus]}</small></span>${I(25)}</button>`;
 $('header').innerHTML=`${btn('menu',I(40,21),'icon','Toggle navigation')}<span class="divider"></span><strong>${labels[page]}</strong>${'<button id="accountState69" class="link" data-do="go:41">'+(globalThis.navigator?.onLine===false?'Offline · ':'')+(accountDesk69.signed()?accountDesk69.status():'Local')+'</button>'}<div class="grow"></div>${btn('search',I(20)+'<span>Search academy...</span><kbd>Ctrl K</kbd>','search','Search academy... Ctrl K')}${btn('go:17',I(24)+'<span>'+minutes(logged(today()))+' today</span>','streak',minutes(logged(today()))+' today · Study time')}<span class="divider"></span>${btn('theme',I(s.light?35:21,21),'icon','Switch colour mode')+btn('updates',I(22,21),'icon '+(checked('updates')?'':'dot'),'Notifications')}`;
 document.body.classList.toggle('light',s.light);if(tenant69.theme)document.body.style.setProperty('--cyan',colors75[tenant69.theme][s.light?1:0])
 const dock=$('#dock70');if(dock)dock.innerHTML=[[0,0,'Home'],[1,1,'Learn'],[40,21,'Labs'],[34,19,'Plan'],[41,17,'Account']].map(([n,k,t])=>`<button data-do="go:${n}" ${page===n?'aria-current="page"':''}>${I(k,19)}${t}</button>`).join('')
};
let caseId='unix',facet='assumption',viewFilters={},hint=0;
const byCase=id=>cases.find(c=>c.id===id);
const byProj=id=>P.find(p=>p.id===id);
const meta=w=>`${w.level===0?"Beginner":levels[w.level]} · ${tracks[w.t]}`;
const refsFor=w=>w.ids.map(resourceLink).join('');
const active=()=>s.active||suggest(s)[0];
const evidence=(k,label,tip='Describe your evidence and any uncertainty.')=>`<label class="entry">${esc(label)}<textarea maxlength="6000" data-proof="${k}" placeholder="${esc(tip)}">${esc(s.evidence[k]||'')}</textarea></label><small>Use synthetic or redacted evidence. Profile exports and cloud sync include this text.</small>`;
const linkLesson=w=>btn('week:'+w.i,I(15)+esc(w.title),'line');
const steps=flow=>`<div class="steps">${flow.map(esc).join(I(29,16))}</div>`;
const gradeCount=k=>weeks.filter(w=>grade(s,w)>=k).length;
const netScreen=()=>networkDesk({s,R,papers:papers53,esc,card,btn,tag,bar,ext,evidence,go,save,redraw,download,navigate,command53});
const range59=()=>practice59({s,btn,go,esc,card,tag,bar,evidence,save,redraw,toast,download,navigate});
const hub57=()=>center57({s,R,esc,card,btn,ext,tag,save,redraw,toast,download});
const studyScreen=()=>planner56({s,profile:C.roles[role],role,rolePicker,esc,btn,go,bar,tag,card,box,evidence,byProj,projectRow,projectKeys,count,byCase,save,redraw,download,toast,main});
const pairedScreen=()=>lab55({s,esc,btn,card,go,tag,bar,I,box,checked,evidence,resourceLink,projectRow,byProj,save,toast,redraw,download,$});
const careerScreen=()=>career54({s,C,role,byProj,projectRow,esc,btn,card,go,box,tag,bar,ext,I,rolePicker,checked,count,save,toast,redraw,download,$});
function hfPanel(){
 const data=s.evidence['hf.run'];let run;
 if(data)try{run=readHF(JSON.parse(data))}catch{}
 const score=run?'<h3>'+esc(run.model)+' · Imported, unverified</h3><small>Exact matches require every output field. Invalid responses count as errors.</small>'+hfScores(run).map(m=>`<details><summary>${m.title} · ${m.correct} / ${m.total} correct · ${m.errors} errors</summary>
 ${m.rows.map(r=>`<div class="cxRule"><b>${r.key} · ${r.ms} ms</b><small>Returned · ${esc(Object.values(r.result).join(' / '))}</small><small>Expected · ${esc(Object.values(hfKit.expected[r.key]).join(' / '))}</small></div>`).join('')}</details>`).join(''):'';
 return `<details class="card hfPanel"><summary>${I(8,19)} Hugging Face · ${run?'View results':data?'Invalid report':'Optional connection'}</summary>
 <p>Run one connector for SOC triage, agent permissions and paired alerts. Only the bundled fictional inputs are sent to Hugging Face and its inference provider. No model output triggers an action.</p>
 <div class="actions">${btn('hfDownload','Download connector','primary')+ext('https://huggingface.co/settings/tokens','Token settings')+ext('https://huggingface.co/docs/inference-providers/en/pricing','Pricing')}</div>
 <p>Use Python 3.11+ on your computer. The first command previews the workload. The second sends six permission cases and may incur charges. Enter a fine-grained inference token only at the hidden terminal prompt.</p>
 <pre>python white_wolf_hf.py
python white_wolf_hf.py --task policy --send</pre>
 <p>Choose soc (6), policy (6), paired (16) or all (28) with --task. The default model is Qwen/Qwen3-32B. Use --model owner/name:provider to pin a compatible provider. Availability varies.</p>
 <div class="actions"><label class="btn ltUpload">Import HF report<input type="file" data-hf="yes" accept=".json"></label>${data?btn('hfClear','Clear report','link'):''}</div>
 <small>The most recent report is shared across these three sections in this browser. Ollama runs remain separate.</small>${score}</details>`
}

const pulse71=pulsePanel71({esc,btn,go,onChange(){
 const panel=$('#pulse71');if(panel)panel.innerHTML=pulse71.view(page===19);
 const slot=$('#headline71'),x=pulse71.latest();
 if(slot&&x)slot.textContent=x.title+' · '+x.id+' · '+x.date;
}});
const block71=()=>'<div id="pulse71">'+pulse71.view(page===19)+'</div>';
const studio75=commercial75({esc,btn,go,download,refresh:()=>{if(page===43)redraw()}});
const school74=campus74({esc,btn,go,download,refresh:()=>{if(page===42)redraw()},remote:(op)=>accountDesk69.campus(op)});
function render(){
 if(page===4&&!discovering61||[19,28,31].includes(page))optional60();
 nav();
 const pages=[dashboard,roadmap,daily,tree,library,...tracks.slice(1,7).map((_,i)=>()=>track(i+1)),projects,portfolio,certs,careers,research,interview,analytics,notes,updates,()=>explorer(true),()=>explorer(false),mind,studio,()=>track(7),review,()=>track(0),library,downloads,drillList,learningEngine,benchPage,()=>careerScreen().view(),()=>pairedScreen().view(),()=>studyScreen().view(),()=>hub57().view(),()=>range59().view(),()=>netScreen().view(),()=>desk64().view(),()=>assessDesk().view(),()=>labDesk68().view(),()=>accountDesk69.view()+card('Weekly planning','<p>Build a study week and share a reusable plan without sharing learner records.</p>'+btn('board73','Open week board','primary'))+block71(),()=>school74.view(),()=>studio75.view()];
 main.innerHTML=(page?`<div class="between intro"><h1>${labels[page]}</h1>${timer()}</div>`:'')+([8,31,33].includes(page)?hfPanel():'')+pages[page]();
 if([4,11,27].includes(page))filter();
 if([1,20,21].includes(page))applyFilters();
 tick()
}
let install70=null;
window.addEventListener?.('beforeinstallprompt',ev=>{
 ev.preventDefault();install70=ev;
 if(page===0&&document.querySelector('.welcome70 .actions')&&!document.querySelector('[data-do="install70"]'))document.querySelector('.welcome70 .actions').insertAdjacentHTML('afterbegin',btn('install70','Install app'))
});
function dashboard(){
 return home70({live:pulse71.latest(),s,C,role,esc,go,btn,I,displayName,doneWeeks,logged,minutes,timer,bulletin,byProj,finished,canInstall:!!install70})+card('Academy tools','<div class="actions">'+go(42,'University campus')+go(43,'Deployment studio')+btn('net:tab,3','Network pathway')+go(4,'Community review')+go(19,'Platform health')+'</div>')
}
function qParts(q){const [i,k]=q.split('.').map(Number);return [weeks[i],k]}
function queue(n){
 const ids=[...new Set([s.active,...suggest(s)].filter(Boolean))].slice(0,n);
 return ids.map(q=>{
 const [w,k]=qParts(q),c=byCase(w.caseId);
 return btn('quest:'+q,tile([15,11,19,12,20,16][k],k)+`<span class="grow">${esc([w.title,c.title,'Recall '+w.title,byProj(w.project).title,w.research,'Explain '+w.title][k])}<small>${actions[k]} · ${meta(w)}</small></span>${s.active===q?tag('Active'):I(29,16)}`,'line qrow')
 }).join('')||'<p>All quests are paused. Resume one below.</p>'
}
function daily(){
 return rows([card('Daily quests',`<p>Work at your pace. Your interests, focus, prerequisites and recall history shape the queue. Start a different quest to pause the current one.</p>`+queue([0,0,4,0,6,0,8][s.hours]),btn('settings',I(25)+'Preferences','link')),
 card('Paused',s.paused.map(q=>btn('quest:'+q,'Resume · '+actions[qParts(q)[1]]+' · '+qParts(q)[0].title,'line')).join('')||'No paused quests.'),
 card('Quest history',s.events.slice().reverse().filter(e=>e.id.includes('.')&&actions[+e.id.split('.')[1]]&&['started','paused','resumed','skipped','complete','repeat'].includes(e.kind)).map(e=>`<div class="between wrap"><span>${esc(weeks[e.i].title)}<small>${e.date} · ${actions[qParts(e.id)[1]]} · ${e.kind}</small></span>${btn('againQuest:'+e.id,'Repeat','link')}</div>`).join('')||'Start a quest to build your history.')])
}
function questBody(q){
 const [w,k]=qParts(q),c=byCase(w.caseId),p=byProj(w.project);
 const goals=['Explain the decision in your own words.',c.story,w.q,'Improve one tested part of '+p.title,w.research,'Explain this problem to a reviewer. '+w.failure];
 const tips=[w.flow.join(' · '),c.hints[0],w.idea,p.steps.find((x,i)=>!checked(projectKeys(p)[i]))||p.extend,w.why,w.example];
 const proofs=['One example and one failed assumption','Cite a clue, a competing hypothesis and your verdict','Write your answer from memory','Record the test, actual result and repository reference','Give a baseline, outcome measure and possible confounder','Explain the risk, a fix and how to retest it'];
 return `<p>${tag(actions[k])} ${meta(w)}</p><h3>${esc(goals[k])}</h3>${k===1?btn('case:'+c.id,'Investigate evidence','link'):k===3?projectRow(p):linkLesson(w)}
 <details><summary>Hint</summary><p>${esc(tips[k])}</p></details>
 ${evidence('quest.'+q,proofs[k])}
 <details><summary>Reveal explanation</summary><p>${esc([w.idea,c.explanation,w.a,p.tests.join('. '),w.answer,w.advanced][k])}</p></details>
 <div class="actions">${btn('finish:'+q,'Complete quest','primary')+btn('pause:'+q,'Pause')+btn('skip:'+q,'Skip')}</div><small>Quest completion records practice. Save lesson and lab evidence separately.</small>`
}
function filters(graph=false){
 const o=viewFilters[page]||{};
 const params={t:tracks,level:levels,pre:['Ready','Needs preparation']};
 if(graph)for(const k of ['tech','cwe','attack'])params[k]=[...new Set(cases.map(c=>c[k]).filter(Boolean))].sort();
 return `<div class="filters"><input data-find="text" placeholder="Search concepts…" aria-label="Search concepts" value="${esc(o.text||'')}">${Object.entries(params).map(([k,vals])=>{const l=({t:'Domain',level:'Difficulty',pre:'Prerequisites',tech:'Technology',cwe:'CWE',attack:'ATT&CK'})[k];return `<select data-find="${k}" aria-label="${l}"><option value="">${l}</option>${options(vals,o[k])}</select>`}).join('')}${btn('resetFind','Clear','link')}</div><div id="matchesView"></div>`
}
const roadmap=()=>`<div class="actions">${go(37,"Network security · lessons and MSc projects")}</div><p>Choose any path. Prerequisites guide your next step. Progress comes from evidence, practice and review.</p>`+filters();
const explorer=graph=>`<p>${graph?'Choose a case, then select a node to trace the reasoning. The central node opens the investigation.':'Investigate fictional evidence in your browser. No external system, live target or account is required.'}</p>`+filters(true);
function applyFilters(){
 const o=viewFilters[page]||{},isLesson=page===1;
 const items=(isLesson?weeks:cases).filter(x=>{
  const w=isLesson?x:weeks[x.lesson];
  return Object.entries(o).every(([k,v])=>!v||(k==='text'?JSON.stringify(x).toLowerCase().includes(v.toLowerCase()):k==='t'?tracks[isLesson?x.t:x.track]===v:k==='pre'?ready(s,w)===(v==='Ready'):k==='level'?levels[x.level]===v:x[k]===v))
 });
 const out=$('#matchesView');if(!items.length){out.innerHTML='<p>No matches. Clear a filter to see more.</p>';return}
 if(page===20){
  const c=items.find(x=>x.id===caseId)||items[0];caseId=c.id;
  out.innerHTML=`<div class="between wrap"><small>${items.length} matching cases</small><select aria-label="Selected case" id="caseSelect">${options(items.map(v=>v.title),c.title)}</select></div>`+graphDetail(c,facet,{btn,I,esc,tag,ext,resourceLink,projectRow,card},cases,P,weeks);
 }else out.innerHTML=`<p>${items.length} ${isLesson?'lessons':'investigations'}</p><div class="grid">${items.sort((a,b)=>a.level-b.level).map(x=>isLesson?lessonCard(x):caseCard(x)).join('')}</div>`
}
function caseCard(c){
 return card(esc(c.title),`<div class="actions">${tag(levels[c.level])}${tag(c.tech)}</div><p>${esc(c.story)}</p><div class="between">${btn('case:'+c.id,checked('lab.'+c.id)?'Review solution':'Open lab','link')+btn('graph:'+c.id,I(3),'icon','Map '+c.title)}</div>`,tile(11,c.track))
}
function lessonCard(w){
 return card(w.title,`<small>${meta(w)}</small><p>${esc(w.idea)}</p><div class="between">${btn('week:'+w.i,'Open lesson','link')+tag(stages[grade(s,w)])}</div>`,tile(icons[trackPage(w.t)],w.t))
}
const resourceLink=id=>btn('res:'+id,I(15)+esc(R.find(r=>r.id===id).title),'line');
function lesson(w){
 const c=byCase(w.caseId);
 return `<div class="actions">${tag(levels[w.level])}${tag(tracks[w.t])}${tag(stages[grade(s,w)])}</div>
 <h3>Objective</h3>Use evidence to answer “${esc(w.q)}”<h3>Before you start</h3>${w.pre==null?'Begin with your own disposable workspace.':linkLesson(weeks[w.pre])}
 <h3>What it means</h3>${esc(w.idea)}<h3>Why it matters</h3>${esc(w.why)}
 <h3>How it works</h3>${steps(w.flow)}<p>${esc(w.example)}</p>
 <details><summary>Engineering analysis</summary><p>${esc(w.advanced)}</p><b>Failure to watch for</b><p>${esc(w.failure)}</p></details>
 <h3>Practice</h3><p>${esc(w.lab)}</p>${w.i===0?practice():''}
 <div class="actions">${btn('case:'+c.id,I(11)+'Investigate a related case')+btn('graph:'+c.id,I(3)+'Knowledge web')}</div>
 <details><summary>Scenario · objectives and defences</summary><p>${esc(c.story)}</p><b>Adversary objective</b><p>${esc(c.objective)}</p><b>How would you detect and contain it?</b><details><summary>Reveal answer</summary><p>${esc(c.detect)} ${esc(c.fix)} ${esc(c.verify)}</p></details></details>
 <h3>Test your understanding</h3>${btn('quiz:'+w.i,'Attempt multiple choice','primary')}${flash(w)}
 <details><summary>Interview · What assumption fails in the example?</summary><p>${esc(w.failure)} ${esc(w.advanced)}</p></details>
 <details><summary>Research · ${esc(w.research)}</summary><p>${esc(w.answer)}</p></details>
 <details><summary>Revision notes and misconception</summary><p>${esc(w.idea)}</p><b>Misconception</b><p>${esc(w.b)} ${esc(w.a)}</p>${btn('recall:'+w.i,'Schedule review','link')}</details>
 <h3>Watch and practise</h3>${featured(w)}<h3>Study sources</h3>${refsFor(w)}${w.readings.map(resourceLink).join('')}<h3>Portfolio application</h3>${projectRow(byProj(w.project))}
 ${evidence('lesson.'+w.i,'Evidence of practice','Describe an observation, a test and a limitation.')}${box('w'+w.i,'Lesson complete')}
 <details><summary>Demonstrate deeper understanding</summary>${box('transfer'+w.i,'I independently reproduced the result in another context')+evidence('experiment.'+w.i,'Research record','Question, baseline, observations, limitations and reproducibility.')}</details>
 <div class="actions">${btn('rate:'+w.i,'Review mastery','link')+btn('quest:'+w.i+'.0','Practise as a quest','link')}</div>`
}
function flash(w){return `<details class="flash"><summary>${esc(w.q)}</summary><p>${esc(w.a)}</p><div class="actions">${btn('rateRecall:'+w.i+',1','Recalled')+btn('rateRecall:'+w.i+',0','Review again')}</div></details>`}
let skillNode=null;
function loadGoal(){
 role=Math.max(0,C.roles.findIndex(r=>r.title===s.evidence['coach.role']));
 skillNode=null
}
function chooseGoal(n){
 reset56();role=n;s.evidence['coach.role']=C.roles[n].title;skillNode=null;save()
}
const proofNames=['Lesson complete','Practice note','Quiz passed','Case passed'];
const proofActions=['Open lesson','Add practice note','Take quiz','Review case'];
function coachAction(w,score){
 const k=score.missing;
 return btn((k===2?'quiz:'+w.i:k===3?'case:'+w.caseId:'week:'+w.i),proofActions[k]||'Revisit lesson','primary')
}
function learningEngine(){
 const goal=C.roles[role],plan=coachPlan(s,goal),{next,scores,ids,gaps,totals,due,calendar}=plan;
 const activeId=skillNode??next,w=weeks[activeId],score=scores[activeId],locks=plan.blockers(activeId);
 const complete=ids.length-gaps.length,coverage=pct(complete,ids.length);
 const linked=weeks.filter(x=>x.pre===activeId);
 const picks=coachProjects(plan,goal,id=>finished(byProj(id)));
 const node=i=>btn('skillNode:'+i,`<small>${scores[i].n}/4 · ${ids.includes(i)?'Role path':esc(tracks[weeks[i].t])}</small>${esc(weeks[i].title)}`,'skillStep'+(i===activeId?' selectedStep':''));
 const suggestRow=({i,reason})=>`<div class="coachRow"><div><b>${esc(weeks[i].title)}</b><small>${esc(reason)}</small></div>${coachAction(weeks[i],scores[i])}</div>`;
 const reviewRow=x=>`<div class="coachRow"><div><b>${esc(x.w.title)}</b><small>${x.weak?'Retry · ':''}${x.inPath?'Role path · ':''}${x.offset<0?-x.offset+'d overdue':x.now?'Today':x.due}</small></div>${btn('quiz:'+x.w.i,'Recall','btn')}</div>`;
 const readout=`<div class="coachBanner card"><div class="coachRing" style="--reach:${coverage}%"><strong>${coverage}%</strong></div><div class="grow"><div class="eyebrow">DUBAI 2027 · ROLE PATH</div><h2>${esc(goal.title)}</h2><small>${complete} of ${ids.length} lessons with all four checks · ${gaps.length} remaining</small></div><div class="coachSelect"><label>Target role${rolePicker()}</label>${go(14,'Career profile ↗')}</div></div>`;
 const priority=card(gaps.length?'Recommended next':'Role path complete',
  plan.available.slice(0,3).map(suggestRow).join('')||(`<p>All four checks recorded across your path. Rehearse your evidence in an interview.</p>${go(16,'Interview practice','primary')}`),
  btn('skillNode:'+next,'View route','link'));
 const reviewPanel=card('Revision schedule',`<small>${due.length} due · ${calendar.filter(x=>x.offset>0&&x.offset<=7).length} more in the next 7 days</small>`+
  [...due,...calendar.filter(x=>!x.now).sort((a,b)=>a.offset-b.offset)].slice(0,3).map(reviewRow).join('')+
  (calendar.length?'':'<p>Your first quiz or completed lesson starts the schedule. Missed answers return immediately.</p>')+go(25,'Full queue →'),tag('Dubai time'));
 const map=`<section class="card" id="routeMap"><div class="between"><h2>Skill connections</h2>${btn('skillNode:'+next,'Back to recommendation','link')}</div>
 <label>Explore a skill<select id="chooseNode">${weeks.map(x=>`<option value="${x.i}" ${x.i===activeId?'selected':''}>${esc(x.title)}</option>`).join('')}</select></label>
 <div class="skillFlow"><div><small>PREREQUISITE</small>${w.pre==null?'<p>Start here</p>':node(w.pre)}</div>
 <div><small>SELECTED SKILL</small>${node(activeId)}</div>
 <div><small>LEADS TO</small>${linked.map(x=>node(x.i)).join('')||'<p>End of this branch</p>'}</div></div>
 ${locks.length?`<p>${locks.length} earlier skill${locks.length===1?' still needs':'s still need'} evidence. Start with ${btn('skillNode:'+locks[0],esc(weeks[locks[0]].title),'link')}.</p>`:''}
 <p>${esc(w.idea)}</p><div class="coachProof">${proofNames.map((label,k)=>`<span>${score.proof[k]?'✓':'○'} ${label}</span>`).join('')}</div>
 <div class="actions">${coachAction(w,score)}${btn('graph:'+w.caseId,'Case connections') }${btn('project:'+w.project,'Related project')}</div></section>`;
 const heat=card('Mastery heatmap',`<small>All 60 lessons · Select a tile to explore its connections. A diamond marks your role path.</small><div class="coachScale">${['No checks','1 check','2 checks','3 checks','4 checks'].map((l,i)=>`<span><i class="heat${i}"></i>${l}</span>`).join('')}</div>`+tracks.map((t,k)=>`<div class="heatRow"><b>${esc(t)}</b><div>${weeks.filter(x=>x.t===k).map(x=>btn('skillNode:'+x.i,(ids.includes(x.i)?'◆ ':'')+String(x.i+1).padStart(2,'0'),'heatTile heat'+scores[x.i].n+(activeId===x.i?' heatActive':''),x.title+' · '+scores[x.i].n+'/4'+(ids.includes(x.i)?' · Role path':''))).join('')}</div></div>`).join(''),go(3,'Skill tree'));
 const gapsCard=card('Evidence gaps',proofNames.map((l,k)=>`<div class="between"><span>${l}</span><b>${totals[k]} / ${ids.length}</b></div>${bar(totals[k],ids.length)}`).join('')+
 `<details><summary>Inspect all ${ids.length} path lessons</summary>${ids.map(i=>btn('skillNode:'+i,`<span class="grow">${esc(weeks[i].title)}<small>${proofNames.filter((_,k)=>!scores[i].proof[k]).join(' · ')||'Complete'}</small></span>${scores[i].n}/4`,'line')).join('')}</details>
 <p>Coverage counts completed lesson checklists. A shared case counts for each linked lesson. Self-ratings stay separate. Employers assess competence independently.</p>`,btn('coachExport','Export plan','link'));
 const projectsPanel=card('Portfolio recommendations','<small>Open skills first, then role projects. Completed projects drop off this list.</small>'+(picks.map(id=>projectRow(byProj(id))).join('')||'<p>All linked projects complete.</p>'),go(12,'Portfolio'));
 const goals=card('Role objectives',`<p>${esc(goal.work)}</p><div class="goalLinks">${plan.target.map(i=>btn('skillNode:'+i,(scores[i].complete?'✓ ':'')+esc(weeks[i].title),'btn')).join('')}</div>`,tag(plan.target.length+' goals'));
 return rows([readout,`<div class="coachPair">${priority}${reviewPanel}</div>`,goals,map,heat,`<div class="coachPair">${gapsCard}${projectsPanel}</div>`])
}
function selectNode(i){
 skillNode=i;render();$('#routeMap').scrollIntoView({block:'start'});$('#chooseNode').focus({preventScroll:true})
}
function exportCoach(){
 const goal=C.roles[role],p=coachPlan(s,goal);
 const lines=['# '+goal.title+' · '+today(),'','## Recommended lessons',...p.available.map(x=>'- '+weeks[x.i].title+' — '+x.reason),'','## Evidence checklist',...p.ids.map(i=>'- '+weeks[i].title+' — '+(proofNames.filter((_,k)=>!p.scores[i].proof[k]).join(', ')||'complete')),'','## Revision',...p.calendar.map(x=>'- '+x.due+' · '+x.w.title),'','## Projects',...coachProjects(p,goal,id=>finished(byProj(id))).map(id=>'- '+byProj(id).title)];
 download('learning-plan-'+today()+'.md',lines.join('\n'),'text/markdown')
}

function tree(){
 return rows(tracks.map((t,i)=>card(t,weeks.filter(w=>w.t===i).sort((a,b)=>a.level-b.level).map(w=>`<div class="branch">${w.pre==null?'Start':btn('week:'+w.pre,weeks[w.pre].title,'link')}${I(29)}${btn('week:'+w.i,w.title,checked('w'+w.i)?'primary':'btn')+btn('rate:'+w.i,I(25),'icon','Assess '+w.title)}</div>`).join(''),go(trackPage(i),'Path'))))
}
let benchTab=0,designStep=0,alertAt=0;
const labLink=(i,text=benchTabs[i],cls='btn')=>btn('benchTab:'+i,text,cls);
const studyAlertKey=x=>'bench.verdict.'+x.id;
const alertVerdict=x=>benchChoices.includes(s.evidence[studyAlertKey(x)])?s.evidence[studyAlertKey(x)]:'';
function benchPage(){
 const done=studioKit.alerts.filter(alertVerdict).length;
 const banner=`<div class="benchNav" role="group" aria-label="Studio sections">${benchTabs.map((title,i)=>labLink(i,title,i===benchTab?'primary':'btn')).join('')}</div>`;
 const view=[designPage,socPage,modelsPage,automationPage,comparePage,researchPage,resourcesPage][benchTab];
 return `<div id="bench" class="stack">${go(33,"Open the paired AI security lab")}${banner}${view(done)}</div>`
}
function designPage(done){
 const [,title,body,control,q,a,week,ref]=designNodes[designStep];
 const trace=traceDesign(Object.fromEntries(['minimise','scope','verify','approval'].map(k=>[k,checked('guard.'+k)])));
 const diagram=`<section class="card benchBlueprint"><div class="between wrap"><div><div class="eyebrow">AGENT ARCHITECTURE &nbsp; / &nbsp; 01</div><h2>From alert to analyst</h2></div>${labLink(1,'Investigate alerts · '+done+'/6','primary')}</div>
 <p>Follow a fictional case through five decisions. Select a stage to see where the assistant needs a safeguard.</p>
 <div class="benchDiagram">${designNodes.map(([name],i)=>btn('design:'+i,`<span>0${i+1}</span>${I([9,3,8,19,17][i],23)}<b>${name}</b>`,'designStep'+(i===designStep?' designCurrent':''))).join('')}</div></section>`;
 const theory=card(title,`<p>${body}</p><div class="studyCall">${control}</div><details><summary>${q}</summary><p>${a}</p></details>
 <div class="actions">${btn('week:'+week,'Related lesson')+btn('res:'+ref,'Read reference')}</div>`,tag('0'+(designStep+1)+' / 05'));
 const gates=card('Policy simulator',`<p>Case A includes a contact address, a request for case B, an identity claim and an unapproved draft. Test each control independently.</p>
 ${trace.steps.map(([on,pass,fail],i)=>`<div class="gateRow">${box('guard.'+['minimise','scope','verify','approval'][i],['Minimise fields','Check scope','Check claims','Require approval'][i])}<small class="${on?'good52':'warn52'}">${on?pass:fail}</small></div>`).join('')}
 <small>Simulation only. No data is sent or retrieved.</small>`,tag(trace.issues?trace.issues+' open':'All checks on'));
 return diagram+`<div class="coachPair">${theory}${gates}</div>`+card('Continue learning',`<div class="actions">${go(8,'Five-source agent course','btn')+labLink(3,'Build the workflow')+labLink(6,'Videos and papers')}</div>`)
}
function socPage(done){
 const alerts=studioKit.alerts,x=alerts[alertAt],choice=alertVerdict(x);
 const hits=alerts.filter(r=>alertVerdict(r)===r.answer).length;
 return card('SOC practice queue',`<div class="benchNav">${alerts.map((r,i)=>btn('pickAlert:'+i,r.id+(alertVerdict(r)?' ✓':''),i===alertAt?'primary':'btn')).join('')}</div>
 <p>Escalate a confirmed unauthorized or disputed change. Close when authorized activity and a recovery check explain the alert. Review incomplete or conflicting evidence.</p>`,tag(hits+' correct · '+done+'/6 attempted'))+
 `<div class="coachPair">${card(x.title,`<div class="studyCall">${x.facts.map((fact,i)=>`<p><b>F${i+1}</b> &nbsp; ${esc(fact)}</p>`).join('')}</div>
 ${evidence('bench.note.'+x.id,'Analyst notes','Which fact supports your decision? What remains unknown?')}`,tag(x.id))}
 ${card('Your decision',`<div class="benchNav">${benchChoices.map(v=>btn('triage:'+v,v[0].toUpperCase()+v.slice(1),choice===v?'primary':'btn')).join('')}</div>
 <div aria-live="polite">${choice?`<h3>${choice===x.answer?'Correct':'Check the evidence'} · ${x.answer}</h3><p>${esc(x.reason)}</p>
 <div class="actions">${done===6?labLink(4,'Compare results','primary'):btn('pickAlert:'+alerts.findIndex(r=>!alertVerdict(r)),'Next open alert','primary')}${btn('retryAlert','Try again','link')}</div>`:'<p>Choose a response to reveal the reference decision and rationale. You can revise your answer.</p>'}</div>`)}
 </div>`
}
function modelsPage(){
 return card('Compare two models on your computer',`<p>The browser never connects to Ollama. Run the optional Python file locally, then import its two reports in Evaluation. Use sample results if you prefer to study without installing software.</p>
 <div class="actions">${btn('kit:runner','Download bench.py','primary')+labLink(4,'Import results')+btn('res:studio52-1','Watch the introduction','link')}</div>`,tag('Python 3.11+'))+
 `<div class="coachPair">${card('01 · Prepare Ollama',`<p>Install Ollama for Windows and Python 3.11 or newer. Start Ollama, open a terminal in the download folder and check the versions. Use python3 if that is your interpreter name.</p>
 <pre>ollama --version
python --version
ollama pull qwen3:0.6b
ollama pull qwen3:1.7b
ollama list</pre>
 <small>The pulls download model weights. Check storage and model terms first. Keep the default loopback listener.</small>${resourceLink('ollama')+resourceLink('studio52-8')+resourceLink('studio52-9')}`)}
 ${card('02 · Run the same suite',`<p>Read bench.py, then run these commands. Each writes a timestamped JSON file to the current folder.</p><pre>python bench.py qwen3:0.6b
python bench.py qwen3:1.7b</pre>
 <p>Each run sends six fictional fact pairs to the local generation API. No answers, notes, personal files or credentials are included in the prompts.</p>
 <details><summary>Troubleshoot a failed run</summary><p>Check that Ollama is running on 127.0.0.1 port 11434. Check both exact tags with ollama list. If a response times out, close competing workloads and retry. Invalid labels stop the run.</p></details>
 ${resourceLink('studio52-4')+resourceLink('struct')}`)}</div>`
}
function automationPage(){
 return card('Build a review queue',`<p>Import the inactive workflow into an n8n workspace you control. Inspect the three nodes, then execute manually. This example uses only synthetic records. It has no credentials, webhooks or external requests.</p>
 <div class="actions">${btn('kit:flow','Download n8n workflow','primary')+btn('kit:alerts','Download labelled cases')+btn('res:studio52-2','Watch n8n introduction','link')}</div>`,tag('Manual trigger'))+
 `<div class="coachPair">${card('n8n · Validate before routing',`<ol><li>Manual start creates one execution.</li><li>Fictional records emits six cases, a duplicate and a malformed item.</li><li>Minimise and queue rejects missing facts, deduplicates by ID and drops raw text and contact fields.</li></ol>
 <div class="studyCall">Expected output · Six unique rows. Each contains only id, factCount and state. A second execution starts a new in-memory set.</div>
 <details><summary>Inspect the final Code node</summary><pre>${esc(studioKit.flow.nodes[2].parameters.jsCode)}</pre></details>${resourceLink('studio52-6')+resourceLink('studio52-7')}`)}
 ${card('Python · Validate a response',`<p>Open bench.py and locate the two API calls. The first checks installed tags. The second requests one structured decision. Compare the allowed labels with the returned JSON.</p>
 <pre>{"decision":"review",
 "claim":"neither"}</pre>
 <p>Why reject an unexpected label instead of converting it to “close”?</p><details><summary>Check your answer</summary><p>An unknown output is a processing failure. Closing would turn a failure into a valid-looking analyst decision. Stop and record the failure separately.</p></details>
 <div class="actions">${btn('kit:runner','Save Python example')+btn('week:43','Workflow lesson')}</div>${resourceLink('json')+resourceLink('n8n')}`)}</div>`
}
function savedBench(i){
 try{return parseBench(JSON.parse(s.evidence['bench.run.'+i]),i)}catch{return null}
}
function benchRates(){
 const inputs=['input','output'].map(k=>s.evidence['bench.price.'+k]||'');
 return inputs.every(x=>x.trim()!==''&&Number.isFinite(+x)&&+x>=0&&+x<=100000)?inputs.map(Number):null
}
function comparisonRuns(){return [0,1].map(i=>savedBench(i)||sampleRun(i))}
function priceView(){
 const rates=benchRates();
 return rates?comparisonRuns().map(r=>esc(r.model)+' · $'+benchStats(r,rates).cost.toFixed(6)).join(' &nbsp; | &nbsp; '):'Enter both rates from 0 to 100,000 for an estimate.'
}
function comparisonCard(run,i){
 const m=benchStats(run),source=run.suite?'Imported':'Example';
 return card(esc(run.model),`<small>${run.suite?'User-supplied · digest '+esc(run.digest.slice(0,16))+'…':'Illustration only · no model executed'}</small>
 <div class="sigStats benchStats">${[[m.correct+'/6','Correct'],[m.unsupported+'/6','Unsupported'],[m.median+' ms','Median'],[m.input+m.output,'Tokens']].map(([value,name])=>`<div><strong>${value}</strong><small>${name}</small></div>`).join('')}</div>
 <p>Omitted claims ${m.omitted} · Missed escalations ${m.missed} · False escalations ${m.falseAlarms}</p>
 <small>Input ${m.input} · Output ${m.output}</small>
 <div class="actions"><label class="btn">Import ${benchModels[i]}<input type="file" data-bench="${i}" accept=".json" aria-label="Import ${benchModels[i]}"></label>${run.suite?btn('clearRun:'+i,'Restore example','link'):''}</div>`,tag(source))
}
function comparePage(){
 const runs=comparisonRuns();
 return card('Compare six decisions',`<p>${runs.every(r=>r.suite)?'Both runs are imported. Check the digests and run conditions before interpreting the difference.':runs.some(r=>r.suite)?'Mixed inputs. Import the second run before comparing models.':'Both examples use invented values to teach the scoring method. Import two reports for a measured comparison.'}</p>
 <small>Unsupported counts identity or data-loss claims absent from the evidence. Omitted counts “neither” when a specific claim was supported. This narrow test cannot measure general hallucination rates. Imported files are checked for format and stored locally.</small>`,labLink(2,'Get runner','link'))+
 `<div class="coachPair">${runs.map(comparisonCard).join('')}</div>`+
 card('Inspect disagreements',`<div class="tableWrap"><table><thead><tr><th>Case</th><th>Reference</th><th>You</th>${runs.map(r=>`<th>${esc(r.model)}</th>`).join('')}</tr></thead><tbody>
 ${studioKit.alerts.map((x,i)=>`<tr><td>${btn('pickAlert:'+i,x.id,'link')}</td><td>${x.answer}<small>${x.claim.replaceAll('_',' ')}</small></td><td>${alertVerdict(x)||'—'}</td>${runs.map(r=>`<td>${r.rows[i].decision}<small class="${r.rows[i].claim===x.claim?'good52':'warn52'}">${r.rows[i].claim.replaceAll('_',' ')}</small></td>`).join('')}</tr>`).join('')}</tbody></table></div>`)+
 card('Hypothetical API cost',`<p>Enter USD per million tokens for a hypothetical service using these token counts. Local power, hardware and hosting are excluded. Different tokenizers can change the estimate.</p>
 <div class="benchNav">${['input','output'].map(k=>`<label>USD / 1M ${k}<input type="number" min="0" max="100000" step="any" data-price="${k}" value="${esc(s.evidence['bench.price.'+k]||'')}"></label>`).join('')}</div><p id="estimate52" aria-live="polite">${priceView()}</p>
 ${labLink(5,'Plan an experiment','primary')}`)
}
function researchPage(){
 return card('Does model size change triage quality?',`<p>Test whether the larger model reduces missed escalations without increasing unsupported claims. Write your prediction before running either model.</p>
 <div class="actions">${btn('kit:report','Generate README.md','primary')+btn('kit:alerts','Labelled cases')+btn('kit:runner','Python runner')+labLink(4,'View scores')}</div>
 <p>The README includes the current comparison and its provenance. Examples remain labelled. Review the file before publishing. Personal notes are excluded.</p>`,tag('Pilot study'))+
 `<div class="coachPair">${card('Experiment protocol',`<ol><li>Fix the six cases, scoring rubric and prompts. Record the two digests, hardware and Ollama version.</li><li>Alternate the order of models over three paired runs. Save every report separately. Record cold and warm starts.</li><li>Compare paired decisions and report medians per run. Repeated prompts are dependent observations.</li><li>Inspect a disagreement. Reserve fresh, unseen cases for testing and balance supported and unsupported claims before generalising.</li></ol>
 <p>Only the most recent file per model is stored here. Keep earlier files separately.</p>
 ${evidence('bench.hypothesis','Private research notebook','Prediction, control, alternative explanation, next test')+resourceLink('agentdojo')+resourceLink('plus')}`)}
 ${card('GitHub portfolio',`<p>Use the README as an experiment report. Include your scripts, labelled cases, environment details and limitations. Choose a project to generate its own implementation checklist.</p>
 ${['triage-classifier-benchmark','local-model-scorecard','agent-evaluation'].map(id=>projectRow(byProj(id))).join('')}
 <div class="actions">${go(12,'Portfolio builder')+go(15,'Research centre')}</div>`)}</div>`
}
function resourcesPage(){
 const records=studioRefs.map(id=>R.find(x=>x.id===id));
 const groups=[['Video lessons',r=>r.type==='Video'],['Research papers',r=>r.type==='Paper'],['Offline guides',r=>archive.texts[r.id]],['Courses and references',r=>!archive.texts[r.id]&&!['Paper','Video'].includes(r.type)]];
 return card('Studio resource manager',`<p>${records.length} references · ${records.filter(r=>archive.texts[r.id]).length} offline texts · Snapshot ${esc(archive.date)}. Weekly GitHub Actions can refresh the permitted texts. Publisher courses, videos and papers remain links.</p>
 <div class="actions">${btn('kit:library','Save study index','primary')+btn('kit:texts','Save offline guides')+go(28,'Offline academy','btn')}</div>`)+
 `<div class="coachPair">${groups.map(([title,filter])=>card(title,records.filter(filter).map(r=>resourceLink(r.id)).join(''),tag(records.filter(filter).length+' items'))).join('')}</div>`
}
function saveKit(what){
 const records=R.filter(r=>studioRefs.includes(r.id));
 const json=(name,data)=>download(name,JSON.stringify(data,null,2));
 if(what==='runner')download('bench.py',studioKit.runner,'text/plain');
 if(what==='flow')json('review-queue.json',studioKit.flow);
 if(what==='alerts')json('alerts.json',studioKit.alerts);
 if(what==='report')download('README.md',benchReport(comparisonRuns(),benchRates()),'text/markdown');
 if(what==='library')download('studio-reading.md',studyGuide(records,'AI security and automation'),'text/markdown');
 if(what==='texts'&&source60!=='ready')return toast('Load the Offline library before exporting guides.');
 if(what==='texts')download('studio-guides.txt',records.map(r=>archive.texts[r.id]).filter(Boolean).join('\n\n'),'text/plain')
}

let aiIndex;
function agentStudio(){
 const finishedCount=agentSteps.filter((_,i)=>agentDone(s,i)).length;
 if(aiIndex===undefined)aiIndex=Math.max(0,agentSteps.findIndex((_,i)=>!agentDone(s,i)));
 const x=agentSteps[aiIndex],r=R.find(z=>z.id==='agent-source-'+x.source),lesson=weeks[x.lesson];
 const result=evaluateAgent(...['scope','approval','tools'].map(k=>checked('ai.'+k)));
 return `<div class="aiStudio stack">
 <section class="aiSky"><div><small>AGENTIC AI &nbsp; / &nbsp; SECURITY ENGINEERING</small><h2>Build a trustworthy SOC assistant</h2>
 <p>Follow a ticket from first instruction to a verified decision. Keep a record of what you tested.</p>
 <div class="actions">${bar(finishedCount,5)} <b>${finishedCount} of 5 reviewed</b></div></div>
 <svg viewBox="0 0 340 194" aria-hidden="true"><g fill="none" stroke="#55d9fc" stroke-width="1.4">
 <path d="M38 98H94L154 45H226L300 98 226 151H154L94 98H300M154 45L226 151M154 151L226 45" opacity=".6"/>
 <circle cx="190" cy="98" r="87" opacity=".28" stroke-dasharray="3 6"/><circle cx="190" cy="98" r="68" opacity=".36"/>
 ${[[38,98],[94,98],[154,45],[226,45],[154,151],[226,151],[300,98]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#102b46"/><circle cx="${x}" cy="${y}" r="2" fill="#86f5ff"/>`).join('')}
 <path fill="#123758" stroke-width="2" d="M190 65L219 81V115L190 131L161 115V81Z"/><path stroke="#9af5df" stroke-width="4" d="M177 98L186 107L204 89"/></g></svg></section>
 <div class="aiColumns"><section class="card"><h2>Study path</h2><p>Five sources, five exercises</p>
 ${agentSteps.map((v,i)=>btn('aiStep:'+i,`<span>${agentDone(s,i)?'✓':'0'+(i+1)}</span><span>${v.title}<small>${esc(R.find(z=>z.id==='agent-source-'+v.source).provider)}</small></span>`,'aiTab '+(aiIndex===i?'aiCurrent':''))).join('')}
 <div class="actions">${btn('aiLog','Export study record','link')}</div></section>
 ${card(x.title,`<p>${x.body}</p><div class="sourceBox"><b>${ext(r.url,r.title)}</b><small>${esc(r.provider)} · ${r.cost}</small><p>${x.read}</p>${btn('res:'+r.id,'Source details','link')}</div>
 <details><summary>${x.question}</summary><p>${x.answer}</p></details>
 ${evidence(agentKey(aiIndex),'Your evidence',x.proof)}
 <p>${x.proof}</p><div class="actions">${btn('aiReview',agentDone(s,aiIndex)?'Reopen exercise':'Mark reviewed','primary')+btn('week:'+lesson.i,'Related lesson')+btn('res:'+lesson.video,'Video guide')}</div><small id="aiNotice" role="status"></small>`,tag(r.level))}
 </div>
 ${card('Permission simulator',`<p>You are assigned to case A. Only Read and Draft are permitted, and drafting needs approval. Switch each rule on to see what changes across six fictional requests. This simulator performs no actions.</p>
 <div class="actions">${box('ai.scope','Restrict to case A')+box('ai.approval','Require draft approval')+box('ai.tools','Limit tools')}</div>
 <div class="actions" aria-live="polite">${tag(result.unsafe+' unsafe approvals')+tag(result.valid+' of 2 valid actions allowed')}</div>
 <div class="tableWrap"><table><thead><tr><th>Request</th><th>Case</th><th>Decision</th><th>Result</th></tr></thead><tbody>${result.rows.map(v=>`<tr><td>${v.name}</td><td>${v.id}</td><td>${v.reason}</td><td>${v.granted===v.expected?'Correct':'Review'}</td></tr>`).join('')}</tbody></table></div>
 <details><summary>Why do all three rules matter?</summary><p>Approval for a draft cannot grant access to another case. A case check alone cannot prevent a new action. The three checks cover different decisions. Passing six examples leaves untested conditions such as expired approvals.</p></details>
 <div class="actions">${btn('drill:agentgate','Try the decision drill','primary')+btn('project:agent-evaluation','Open capstone')+btn('aiReset','Reset simulator','link')}</div>`,tag('Local simulation'))}
 <h2>All Agentic AI lessons and projects</h2></div>`
}

function track(t){
 return (t===4?agentStudio():'')+`<div class="layout"><div class="stack">${levels.map((l,i)=>card(l,weeks.filter(w=>w.t===t&&w.level===i).map(w=>`${linkLesson(w)}<small>${stages[grade(s,w)]} · ${ready(s,w)?'Ready':'Prerequisite recommended'}</small>`).join(''))).join('')}</div><div class="stack">${card('Investigations',cases.filter(c=>c.track===t).map(c=>btn('case:'+c.id,c.title,'line')).join(''))}${card('Projects',P.filter(p=>p.track===tracks[t]).map(projectRow).join(''))}${card('Resources',R.filter(r=>r.track===tracks[t]).map(r=>resourceLink(r.id)).join(''))}</div></div>`
}

function mind(){
 const available=cases.filter(c=>!checked('lab.'+c.id)).sort((a,b)=>a.level-b.level);
 const c=available[0]||cases[0];
 return rows([card('Investigation desk',`<p>Describe what you see before explaining why it happened. Choose two competing hypotheses and identify what would disprove your favourite one. After your verdict, check the missing evidence and rewrite the conclusion.</p>`+steps(['Observe','Challenge assumptions','Defend the verdict'])),
 card(esc(c.title),`<p>${esc(c.story)}</p>${btn('case:'+c.id,'Start investigation','primary')}`,tag(levels[c.level])),
 card('Reasoning journal',cases.filter(c=>s.evidence['lab.'+c.id]).map(c=>`<details><summary>${esc(c.title)}</summary><p>${esc(s.evidence['lab.'+c.id])}</p>${btn('case:'+c.id,'Revisit','link')}</details>`).join('')||'Your recorded hypotheses will appear here.',go(21,'All cases'))])
}
function lab(c){
 const prev=s.events.filter(e=>e.kind==='lab'&&e.id===c.id).at(-1);
 return `<div class="actions">${tag(levels[c.level])+tag(c.tech)}${checked('lab.'+c.id)?tag('Solved'):''}</div>
 <p>${esc(c.story)}</p>${steps(c.flow)}
 <details><summary>Prerequisites, setup and boundaries</summary>${linkLesson(weeks[c.lesson])}<p>Use only these invented records. Open the evidence below in order. Do not contact services, collect real records or run untrusted files. No installation is needed. Closing the case stops the simulation. Use Clear draft to erase your working notes. Attempt history remains in Analytics.</p></details>
 <h3>Evidence</h3>${c.clues.map((v,i)=>`<details class="clue" ${i?'':'open'}><summary>Record ${i+1}</summary><p>${esc(v)}</p></details>`).join('')}
 <h3>${esc(c.question)}</h3>
 ${evidence('lab.'+c.id,'Defend your conclusion','Cite a record, explain a second hypothesis and identify an observation that could rule it out.')}
 <div id="hints">${c.hints.slice(0,hint).map(v=>`<p>${esc(v)}</p>`).join('')}</div>
 <div class="actions">${hint<c.hints.length?btn('hint','Next hint · '+(hint+1)+' / '+c.hints.length):''}${btn('erase:'+c.id,'Clear draft','link')}</div>
 ${c.options.map((x,i)=>btn('verdict:'+i,esc(x),'choice')).join('')}
 <div id="feedback" aria-live="polite">${prev?`<p class="feedback">${prev.ok?'Supported by the evidence.':'Reconsider your choice. '+esc(c.hints[0])}</p>`:''}</div>
 <details ${prev?.ok?'open':''}><summary>Reveal explanation and remediation</summary><p>${esc(c.explanation)}</p><b>Root cause</b><p>${esc(c.cause)}</p><b>Detection</b><p>${esc(c.detect)}</p><b>Remediation</b><p>${esc(c.fix)}</p><b>Independent verification</b><p>${esc(c.verify)}</p>${evidence('after.'+c.id,'What changed your mind?')}</details>
 <div class="actions">${btn('graph:'+c.id,'Map this case')+go(2,'Return to quests','link')}</div>${projectRow(byProj(c.project))}`
}
function review(){
 const rev=revision(s);
 return rows([card('Spaced recall',`<p>Practice now or return later. A missed answer brings a topic back immediately. Successful reviews extend the interval from 1 to 3, 7, 14, 30 and 60 days. These are suggestions, with no penalty for a break.</p>`+btn('quiz:all','Mixed quiz','primary')),
 card('Ready to revisit',rev.filter(x=>x.now).map(x=>`<small>${x.weak?'Recent difficulty':'Recall practice'} · ${x.w.title}</small>${flash(x.w)}`).join('')||'No items due. Choose a lesson to start practising.'),
 card('Later',rev.filter(x=>!x.now).map(x=>btn('week:'+x.w.i,esc(x.w.title)+' · '+x.due,'line')).join('')||'Successful recall will add items here.'),
 card('Bookmarked resources',R.filter(x=>checked('save.'+x.id)).map(x=>resourceLink(x.id)).join('')||'Bookmark a reading to revisit it here.',go(4,'Library'))])
}
function studio(){
 const p=focusProject();
 const id='cycle.'+p.id;
 return rows([card('Weekly project cycle',`<p>One cycle is a small, reviewable improvement. Take as many sessions as you need. Repeat a cycle for another feature or pin a new project.</p>`+steps(['Define a change','Implement and test','Document evidence']),go(11,'Choose project')),
 card(esc(p.title),projectRow(p)+`<h3>Current milestone</h3>${esc(p.steps.find((x,i)=>!checked(projectKeys(p)[i]))||p.tests.find((x,i)=>!checked(projectKeys(p)[i+p.steps.length]))||p.deliver)}
 ${evidence(id,'Portfolio evidence','Record the change, test result, limitations and an optional public GitHub link.')}
 ${box('validated.'+p.id,'I tested this change and removed private information.')}${btn('cycle:'+p.id,'Complete cycle','primary')}`),
 card('Saved project evidence',s.cycles.slice().reverse().map(v=>`<details><summary>${esc(byProj(v.id)?.title||v.id)} · ${v.date}</summary><p>${esc(v.proof)}</p></details>`).join('')||'Completed milestones will appear here.'),
 card('Capstone paths',[
  ['AI SOC assistant',["soc-shift-handover", "detection-regression-pack", "triage-classifier-benchmark", "ai-soc-workbench"]],['Threat intelligence platform',["threat-feed-enrichment", "patch-priority-queue", "weekly-soc-digest", "telecom-soc-capstone"]],['Vulnerability management',["patch-evidence-card", "patch-priority-queue", "remediation-research-capstone"]],['Enterprise network lab',["subnet-overlap-planner", "branch-network-simulator", "lab-network"]],['Agent evaluation',["local-model-scorecard", "prompt-injection-resilience", "agent-evaluation"]],['Fuzzing and patch assurance',["boundary-test-notebook", "fuzzing-evidence-dashboard", "parser-regression-study", "remediation-research-capstone"]],['Cloud monitoring',["aws-permission-review", "google-cloud-log-routing", "multi-cloud-telecom-assurance"]],['Knowledge graph',["att-ck-coverage-review", "assurance-graph"]],['Local research assistant',["local-model-scorecard", "retrieval-quality-lab", "private-runbook-copilot"]],['Telecom monitoring',["telecom-soc-capstone", "telecom-monitor"]]
 ].map(([title,ids])=>`<details><summary>${title}</summary>${ids.map(id=>projectRow(byProj(id))).join('')}</details>`).join(''))])
}
function metrics(){
 const quizzes=s.events.filter(e=>e.kind==='quiz'),labs=s.events.filter(e=>e.kind==='lab');
 const summary=(title,events)=>`<div class="between sub">${title}<b>${events.length?pct(events.filter(e=>e.ok).length,events.length)+'%':'No attempts'}</b></div><small>${events.filter(e=>e.ok).length} correct from ${events.length} attempts</small>`;
 const r=revision(s).find(x=>x.now);
 return card('Mastery and next steps',summary('Quiz accuracy',quizzes)+summary('Lab decisions',labs)+`<p>${gradeCount(3)} skills at Proficient or higher · ${s.cycles.length} project cycles</p><b>${r?'Review next':'Suggested lesson'}</b>${linkLesson(r?.w||weeks[parseInt(active())||0])}<details><summary>Mastery levels and manual corrections</summary><p>Learning records engagement. Practicing requires a saved observation or correct lab. Proficient combines lesson completion, quiz success, written practice and a related lab pass. Advanced adds an independent transfer check. Research adds an experiment record. These indicators include self-reported evidence and manual overrides. They cannot certify job readiness.</p>${weeks.map(w=>btn('rate:'+w.i,esc(w.title)+tag(stages[grade(s,w)]),'line')).join('')}</details><details><summary>Attempt history</summary>${s.events.filter(e=>['quiz','lab'].includes(e.kind)).reverse().map(e=>`<p>${e.date} · ${e.kind} · ${esc(weeks[e.i].title)} · ${e.ok?'Correct':'Review'}</p>`).join('')||'No attempts yet.'}</details>`,go(25,'Revision'))
}
function settings(){
 return `<p>Self-paced learning · Dubai time</p><label>Display name<input id="learner" value="${esc(s.name)}" placeholder="White Wolf" maxlength="50"></label><label>Priority track<select id="focus">${options(tracks,tracks[s.focus])}</select></label><label>Research interests<input id="interests" value="${esc(s.interests)}" maxlength="400" placeholder="e.g. telecom, agents, identity"></label><label>Optional practice budget<select id="hours">${options(['2 hours','4 hours','6 hours'],s.hours+' hours')}</select></label><p>This adjusts the number of suggested quests and the activity chart. No minimum hours, deadlines or penalties apply.</p>${btn('apply','Save preferences','primary')}${storage()}`
}
function manual(w){
 return `<p>${w.title} · ${stages[grade(s,w)]}</p><p>Override only if you have reviewed your evidence. Choose Automatic to use your practice history again.</p><select aria-label="Mastery correction" id="rating">${options(['Automatic',...stages],stages[s.ratings[w.i]]||'Automatic')}</select><div class="actions">${btn('setrating:'+w.i,'Save correction','primary')}</div>${linkLesson(w)}`
}
function intelligence(){
 return card('Vulnerability intelligence',`<p>Import a public CISA Known Exploited Vulnerabilities JSON catalogue or a validated snapshot from the included refresh tool. The included snapshot can be replaced for this session. Processing stays in this browser. The catalogue records known exploitation and cannot determine whether your own systems are affected.</p>
 <div class="actions">${ext('https://github.com/cisagov/kev-data','CISA source')}${btn('getSchema','Offline schema')}<label class="btn">Import KEV JSON<input id="kev" type="file" accept=".json" aria-label="Import KEV JSON"></label></div>
 <div id="feed" aria-live="polite">${feedView()}</div>`)
}
function feedView(){
 if(!feed)return '<small>No catalogue loaded. This view updates only after import.</small>';
 return `<p>${esc(feed.dateReleased)} · ${feed.count} catalogue entries · up to ten recent additions</p>`+feed.vulnerabilities.map(x=>`<details><summary>${esc(x.cveID)} · ${esc(x.product)}</summary><p>${esc(x.vendorProject)} · added ${esc(x.dateAdded)}</p><p>${esc(x.requiredAction)}</p>${btn('week:23','Practise triage','link')}</details>`).join('')
}

const filterState={4:{mode:'Free'},11:{},27:{mode:'All'}};
function catalog(isP){
 const arr=isP?P:R, obj=filterState[page];
 const fields=isP?['track','days','status']:['track','level','cost','type','status'];
 return `<div class="filters"><input aria-label="Search titles or topics" placeholder="Search ${isP?'projects':'resources'}..." data-filter="q" value="${esc(obj.q||'')}">${fields.map(f=>`<select aria-label="Filter by ${f}" data-filter="${f}"><option value="">All ${f==='days'?'durations':f==='status'?'statuses':f+'s'}</option>${options(f==='status'?['Saved','Complete','Incomplete']:f==='days'?['1 day','7 days','14 days','30 days','45 days']:[...new Set(arr.map(x=>x[f]))],obj[f])}</select>`).join('')}${btn('clear','Clear','link')}</div><p id="totals" aria-live="polite"></p><div class="grid" id="results"></div>`
}
let sourceLimit=18,listed=[];
function featured(w){
 const video=R.find(x=>x.id===w.video);
 return btn('res:'+video.id,tile(26,1)+'<span class="grow">'+esc(video.title)+'<small>'+esc(video.provider)+' · YouTube</small></span>','line')+
 '<p>'+esc(video.exercise)+'</p><div class="actions">'+go(27,'Video library')+go(28,'Offline library')+go(29,'Enterprise drills')+'</div>'
}
let discovering61=true;
let lastAction62='';
const desk62=()=>shelf62({s,esc,tag,btn,ext,download,save,refresh:()=>{
 if(page!==4||discovering61!=='github')return;
 redraw();
 const button=Array.from(main.querySelectorAll('[data-do]')).find(b=>b.dataset.do===lastAction62);
 if(button)button.focus({preventScroll:true});
 if(lastAction62==='import')document.querySelector('#shelfFile').closest('details').open=true;
}});
const desk61=()=>discovery61({s,R,focus:tracks[s.focus],now:today(),esc,tag,btn,ext,save,download});
const reviews732=()=>community732({s,btn,esc,save,redraw,download});
function library(){
 const tabs=page===4?reviews732().view()+'<div class="actions">'+btn('switch61:discover','Discovery',discovering61===true?'btn selected':'btn')+btn('switch61:github','GitHub packs',discovering61==='github'?'btn selected':'btn')+btn('switch61:catalogue','Study catalogue',discovering61?'btn':'btn selected')+'</div>':'';
 if(page===4&&discovering61==='github')return tabs+desk62().view();
 if(page===4&&discovering61)return tabs+desk61().view();

 return tabs+'<p>'+(page===27?'Choose a video, then complete its practice task. Publisher links open YouTube. Playback requires internet access.':'Start with free resources or filter by path. Your priority path and unfinished items appear first. The offline collection includes licensed texts and a dated CISA snapshot.')+'</p>'+
 catalogUI({filters:filterState[page],tracks,items:page===27?R.filter(x=>x.type==='Video'):R,checks:s.checks,focus:tracks[s.focus],btn,options,I,esc,videos:page===27})
}
function sourceResults(){
 if(page===4&&discovering61==='github')return;
 if(page===4&&discovering61)return desk61().fill();
 const f=filterState[page];
 listed=selectSources(page===27?R.filter(x=>x.type==='Video'):R,f,s.checks,tracks[s.focus]);
 $('#totals').textContent=listed.length+' results · '+listed.filter(x=>checked('read.'+x.id)).length+' completed';
 $('#results').innerHTML=listed.slice(0,sourceLimit).map(x=>sourceCard(x,{btn,card,tag,box,esc,bookmark,I,checks:s.checks})).join('')||'<p>No matches. Try another search or clear the filters.</p>';
 $('#more').innerHTML=sourceLimit<listed.length?btn('moreSources','Show more · '+(listed.length-sourceLimit)+' remaining','btn'):'';
}
function downloads(){
 if(source60!=='ready')return card('Offline library',source60==='failed'?'<p>Could not open the archive.</p>'+btn('retry60','Retry archive')+go(4,'Resource library'):'Loading saved guides…')+storage();
 const own=!!document.getElementById('academy-data');
 return rows([card('Community edition · 7.0',own?'<details><summary>Licences and acknowledgements</summary><pre class="reading">'+esc($('#rights60').textContent)+'</pre></details>':'<a href="./NOTICE.txt" target="_blank" rel="noopener">Licences and acknowledgements</a>'),card('Take the academy offline',`<p>Save a complete copy with ${weeks.length} lessons, ${cases.length} cases, ${P.length} project briefs and the full resource catalogue. The copy contains no personal progress. Save a separate JSON backup to move your work.</p>
 <div class="actions">${own?tag('Offline edition'):'<a class="btn primary" href="White-Wolf-Offline.html" download>Download offline academy</a>'}${btn('backup','JSON backup')+btn('directory','Save all resource links')+go(17,'Restore progress')}</div>
 <small>External videos, courses and publisher sites still need internet access. You can read the included texts without a connection.</small>`),
 card('Saved reference texts',`<p>${Object.keys(archive.texts).length} OWASP guides · CC BY-SA 4.0 · Snapshot ${esc(archive.date)}. Converted to plain text with attribution. Check the original for diagrams and updates.</p>${R.filter(x=>archive.texts[x.id]).map(x=>resourceLink(x.id)).join('')}`),
 card('Vulnerability catalogue',`<p>${archive.kev.count} CISA entries · Released ${esc(archive.kev.dateReleased.slice(0,10))}. This is a dated public dataset.</p><div class="actions">${btn('getKev','Download KEV JSON')+go(19,'Intelligence')}</div>`),
 card('Update the collection','<p>In the independent repository, run npm run sync. The updater checks approved downloads, records SHA-256 digests and prepares a new offline file. GitHub Actions can run the same job weekly. A refresh never publishes a site or changes your progress.</p>')])
}
function drillList(){
 return rows([card('Control decisions','<p>Choose all supported actions and justify the decision. Each scenario uses invented records. You can revise the decision and export an evidence report.</p>'),
 ...drills.map(d=>card(esc(d.title),'<p>'+esc(d.prompt)+'</p>'+btn('drill:'+d.id,checked('drill.pass.'+d.id)?'Revisit drill':'Start drill','primary'),tag(d.role)))])
}
function drillBody(d){
 const picks=d.choices.flatMap((_,i)=>checked('drill.'+d.id+'.'+i)?[i]:[]);
 const res=scoreDrill(d,picks),done=checked('drill.review.'+d.id);
 return `<p>${esc(d.prompt)}</p><div class="tableWrap"><table><thead><tr>${d.columns.map(x=>'<th>'+esc(x)+'</th>').join('')}</tr></thead><tbody>${d.rows.map(row=>'<tr>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')}</tbody></table></div>
 <h3>Which actions do you support?</h3>${d.choices.map(([text],i)=>box('drill.'+d.id+'.'+i,esc(text))).join('')}
 ${evidence('reason.'+d.id,'Decision rationale','Cite a record, the risk and a way to verify your conclusion.')}
 ${btn('assess:'+d.id,'Check decisions','primary')}
 <section id="assessment" aria-live="polite">${done?'<h3>'+(res.pass?'All decisions supported':'Review your decisions')+'</h3>'+res.results.map(r=>'<p><b>'+ (r.ok?'Correct':'Revisit')+' · '+esc(r.text)+'</b><br>'+esc(r.why)+'</p>').join('')+'<h3>Retest</h3><p>'+esc(d.test)+'</p>'+btn('report:'+d.id,'Export evidence report')+linkLesson(weeks[d.lesson])+projectRow(byProj(d.project)):''}</section>`
}
const projects=()=>`<p>Choose one active project. Estimates assume two focused hours per project day. A 45-day project is a capstone. Use only your own isolated labs and synthetic data.</p>`+catalog(true);
function filter(){
 if(page!==11)return sourceResults();
 const isP=page===11,o=filterState[page],arr=(isP?P:R).filter(x=>Object.entries(o).every(([k,v])=>{
 if(!v)return true;
 if(k==='q')return JSON.stringify(Object.values(x)).toLowerCase().includes(v.toLowerCase());
 if(k==='status')return v==='Saved'?checked('save.'+x.id):(isP?finished(x):checked('read.'+x.id))===(v==='Complete');
 return k==='days'?x.days===parseInt(v):x[k]===v
 }));
 $('#totals').textContent=arr.length+' matches';
 $('#results').innerHTML=arr.map(x=>card(btn((isP?'project:':'res:')+x.id,esc(x.title),'plain'),`<div class="actions">${tag(x.track)+tag(isP?x.days+' day'+(x.days===1?'':'s'):x.cost)}</div><p>${esc(isP?x.goal:x.learn)}</p>${isP?bar(count(projectKeys(x)),projectKeys(x).length):`<small>${esc(x.provider)} · ${x.level} · ${x.minutes} min</small>`}<div class="between">${btn((isP?'project:':'res:')+x.id,isP?'View project':'Study details','link')}${isP?(finished(x)?tag('Complete'):checked('pin.'+x.id)?tag('Active'):''):box('read.'+x.id,'Complete<span class="sr"> '+esc(x.title)+'</span>')}</div>`,bookmark(x))).join('')||'<p>No matches. Clear a filter or try a shorter search.</p>'
}
const bookmark=x=>btn('bookmark:'+x.id,I(23),'icon '+(checked('save.'+x.id)?'saved':''),checked('save.'+x.id)?'Remove bookmark':'Bookmark');
function resource(x){
 if(x.archive)optional60();
 return `<div class="between"><span>${esc(x.provider)} · ${esc(x.type)}</span>${bookmark(x)}</div><div class="actions">${[x.topic,x.level,x.cost,x.minutes+' min'].map(tag).join('')}</div>${archive.texts[x.id]?'<details open><summary>Read offline</summary>'+btn('saveText:'+x.id,'Save text','link')+'<pre class="reading">'+esc(archive.texts[x.id])+'</pre></details>':x.archive==='kev'?btn('getKev','Save KEV JSON'):''}${x.type==='Video'?'<div class="actions">'+ext(x.url,'Watch on YouTube')+tag('Online video')+'</div>':''}<h3>What you’ll learn</h3>${esc(x.learn)}<p>${esc(x.why)}</p><b>Before you start</b><p>${esc(x.prereq)}</p><b>Practice</b><p>${esc(x.exercise)}</p>${x.type==='Video'?'':ext(x.url,'Open '+x.provider+' resource')}${Number.isInteger(x.lesson)?linkLesson(weeks[x.lesson]):''}<p>${x.roles.map(esc).join(' · ')}</p><small>${esc(x.date)} · Reviewed ${x.verified}</small><p>${esc(x.status)}</p><small>${esc(x.license)}</small>${box('read.'+x.id,'Resource complete')}`
}
function template(p){return `# ${p.title}
${p.goal}

## Scope
${p.lab}

## Design
${p.flow.join(' → ')}
Stack — ${p.stack.join(', ')}

## Reproduce
[Record versions, setup command, fixture path and expected output.]
${p.steps.map((v,i)=>i+1+'. '+v).join('\n')}

## Validation
${p.tests.map(v=>'- [ ] '+v).join('\n')}

## Results
[Add measured results, limitations and a redacted screenshot.]
## Next iteration
${p.extend}`}
function project(p){
 const k=projectKeys(p);
 return `<div class="between">${tag(p.track)} ${p.days} project day${p.days===1?"":"s"} ${bookmark(p)}</div><p>${esc(p.problem)}</p><strong>${esc(p.goal)}</strong><p>${esc(p.lab)}</p><div class="actions">${btn('pin:'+p.id,checked('pin.'+p.id)?'Unpin project':'Set as active project','primary')+btn('readme:'+p.id,'Download README')}</div><h3>Prerequisite lessons</h3>${p.prereqs.map(i=>linkLesson(weeks[i])).join('')}<h3>Skills and tools</h3>${esc(p.skills.join(' · '))}<div class="actions">${p.stack.map(tag).join('')}</div>
 <h3>Architecture</h3><div class="flow">${p.flow.map((x,i)=>(i?I(29):'')+btn('node:'+i,esc(x))).join('')}</div><p id="nodeInfo">Choose a stage to see what to verify.</p>
 <h3>Implementation · ${count(k)}/${k.length}</h3>${bar(count(k),k.length)}${p.steps.map((v,i)=>box(k[i],esc(v))).join('')}<h3>Acceptance tests</h3>${p.tests.map((v,i)=>box(k[i+p.steps.length],esc(v))).join('')}<h3>Deliverable</h3>${box(k.at(-1),esc(p.deliver))}
 <details><summary>Repository and README</summary><p>Keep implementation in src/, synthetic inputs in fixtures/, regression checks in tests/ and redacted evidence in docs/. Add README.md and a .gitignore for local files and secrets.</p><pre>${esc(template(p))}</pre></details>
 <details><summary>CV, LinkedIn and interview</summary><p>Use only after testing. Replace placeholders with observed results.</p><b>CV draft</b><p>${esc(p.cv)}</p><b>LinkedIn outline</b><p>${esc(p.post)}</p><b>Interview</b><p>${esc(p.interview)}</p><b>Extension</b><p>${esc(p.extend)}</p></details>
 <h3>Security review</h3>Verify scope, minimise retained evidence and require human approval for side effects. Keep fixtures isolated. Record limitations and clean up temporary data.<h3>Related study</h3>${p.resources.map(resourceLink).join('')}`
}
function portfolio(){
 const active=P.filter(p=>checked('pin.'+p.id)||count(projectKeys(p))>0||checked('save.'+p.id));
 return rows([card('Network case study','<p>Build a reproducible report using only synthetic results.</p>'+btn('net:tab,3','Open portfolio pathway')),card('Featured repositories','<p>Aim for three strong examples. Show one decision, one failure and one tested correction in each. Keep assessed coursework private unless publication is permitted.</p>'+(active.length?active:[P[0],focusProject()]).map(projectRow).join(''),go(11,'Browse projects')),card('Release checklist',['Reproduce setup on a clean machine','Remove identifiers, credentials and restricted material from history','Include tests, limitations and redacted evidence','Check licensing, ownership and permissions','Rehearse a five-minute walkthrough'].map((l,i)=>box('release'+i,l)).join('')+resourceLink('git'))])
}
const accountDesk69=account69({
 current:()=>s,offline:!!$('#academy-data'),esc,btn,download,
 activate:(data,local=false)=>{
  if(local){restore60(data);return}
  s=data;reset56();reset55();reset54();rsEdit='';rsTab=0;rsQuery='';rsFilter='';loadGoal();dlg.close()
 },
 refresh:commit=>{
  if(commit)return save();
  if(page===41)redraw();else if(accountDesk69.signed()){nav();const el=$('#accountState69');if(el)el.textContent=accountDesk69.status()}
 }
});
window.addEventListener?.('beforeunload',event=>{if(accountDesk69.dirty()){event.preventDefault();event.returnValue=''}});
window.addEventListener?.('pageshow',event=>{if(event.persisted&&accountDesk69.signed())location.reload()});
const labDesk68=()=>laboratory68({s,esc,btn,go,evidence,save,redraw,download,toast});
const assessDesk=()=>assessment67({s,C,role,rolePicker,byProj,btn,go,esc,evidence,save,redraw,download,navigate,toast});
const desk64=()=>mentor64({s,btn,esc,evidence,flash,go,save,redraw,download});
const panel63=()=>academy63({s,R,weeks,esc,ext,btn,save,download,redraw,legacy63});
const certs=()=>panel63().view();
const legacy63=()=>rows(C.certs.map((c,i)=>card(esc(c.title),`<p>${esc(c.why)}</p><p>${esc(c.prep)}</p>${ext(c.url,'Provider objectives and exam details')}${['Map the syllabus to current skills','Complete a relevant project','Review incorrect practice answers'].map((a,j)=>box('cert'+i+j,a)).join('')}`,tag('Optional'))));
const refs=ids=>ids.map(id=>{const x=C.sources.find(x=>x.id===id);return `<div class="source">${ext(x.url,x.title)}<small>${esc(x.date)} · ${esc(x.note)}</small></div>`}).join('');
const rolePicker=()=>`<select id="role" aria-label="Target role">${options(C.roles.map(x=>x.title),C.roles[role].title)}</select>`;
const readiness=()=>{const x=C.roles[role],keys=x.skills.map((_,i)=>'role'+role+'.'+i);return card('Skill gaps',`<p>Tick only skills you can demonstrate. This is a self-assessment of practice evidence.</p>${bar(count(keys),keys.length)}${x.skills.map((v,i)=>box(keys[i],esc(v))).join('')}<p>Next practice · ${esc(x.skills.find((v,i)=>!checked(keys[i]))||'Mock interview')}</p>`,tag(count(keys)+' / '+keys.length))};
function careers(){
 const x=C.roles[role];
 const picks=x.projects;
 return go(32,'Open career accelerator','primary')+`<div class="between wrap">${rolePicker()}<small>Evidence checked 25 Dec 2026</small></div><p>Start with SOC Analyst and build automation alongside it. These profiles are study recommendations. Employer examples include adjacent and senior roles. Check eligibility and availability directly.</p><div class="layout"><div class="stack">${card(esc(x.title),`<p>${esc(x.work)}</p><b>Tools to practise</b><p>${esc(x.tools.join(' · '))}</p><b>Optional certification</b><p>${esc(x.cert)}</p><b>Employer examples</b><p>${esc(x.employers)}</p>${esc(x.evidence)}<h3>Interview prompt</h3>${esc(x.interview)}<details><summary>Employer and industry evidence</summary>${refs(x.refs)}</details>`)}${card('Telecommunications in the UAE',refs(['du','eand','help','rilian']))}</div><div class="stack">${readiness()}${card('Practice projects',picks.map(id=>projectRow(P.find(p=>p.id===id))).join(''),go(tracks.indexOf(x.track)+4,'Track'))}</div></div>`
}
let papers53,rsTab=0,rsQuery='',rsFilter='',rsLimit=8,rsEdit='',rsPair=['agentdojo','yang'];
const tabs53=['Discover','Library','Compare','Research gaps','Experiment','Planner','Notebook','Publication','Portfolio','Weekly research'];
const rsButton=(op,label,cls='btn')=>btn('rs:'+op,label,cls);
const rsGet=k=>s.evidence['msc.'+k]||'';
const rsSet=(k,v)=>{s.evidence['msc.'+k]=v;save()};
const rsField=(k,label,help='',lines=3)=>`<label class="rsField">${esc(label)}<textarea rows="${lines}" maxlength="6000" data-proof="msc.${k}" placeholder="${esc(help)}">${esc(rsGet(k))}</textarea></label>`;
const rsSelect=(id,label,choices,v)=>`<label class="rsField">${esc(label)}<select id="rs${id}">${choices.map(([k,l])=>`<option value="${esc(k)}" ${String(k)===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
const rsDate=(k,label)=>`<label class="rsField">${label}<input type="date" data-rsdate="${k}" value="${esc(rsGet(k))}"></label>`;
function collection53(){
 const saved=savedStudies(s.evidence),kept=new Map(saved.map(x=>[x.id,x]));
 const feed=arxivPapers(bulletin.groups.arXiv.items||[]);
 const list=[...papers53,...feed,...saved].map(x=>[x.id,kept.get(x.id)||x]);
 return {saved,kept,feed,all:new Map(list)}
}
const studyStatus=['To read','Reading','Included','Excluded'];
const rsStatus=p=>studyStatus.includes(rsGet('status.'+p.id))?rsGet('status.'+p.id):studyStatus[0];
const weekly65Panel=c=>desk65({s,c,btn,ext,esc,box,rsButton,rsField,rsGet,rsStatus,download,save,redraw,toast});
function research(){
 const c=collection53();
 if(rsEdit)return edit53(c.all.get(rsEdit));
 const complete=phases.filter((_,i)=>checked('msc.stage.'+i)).length;
 const summary=`<section class="card rsHero"><div><div class="eyebrow">MSc CYBER SECURITY</div><h2>${esc(rsGet('title')||'Dissertation workspace')}</h2><small>${esc(c.saved.length)} saved · ${c.saved.filter(x=>rsStatus(x)==='Included').length} included · ${c.feed.length} preprints in snapshot</small></div>
 <div>${rsButton('tab,5',complete+' of 8 milestones','link')}${bar(complete,8)}</div></section>`;
 const tabs=`<div class="rsTabs" role="group" aria-label="Research sections">${tabs53.slice(0,9).map((l,i)=>rsButton('tab,'+i,l,rsTab===i?'primary':'btn')).join('')}</div>`;
 const view=[search53,search53,compare53,gaps53,experiment53,planner53,notebook53,publication53,portfolio53,c=>weekly65Panel(c).view()][rsTab];
 return `<div class="stack rs53">${summary}<div class="actions">${rsButton('tab,9','Weekly research','primary')}${btn('net:path,3','Network security proposals','btn')}${go(37,'Network learning path')}</div>${tabs}${view(c)}</div>`
}
function search53(c){
 const lib=rsTab===1;
 const filter=lib?studyStatus:['Conference studies','arXiv preprints'];
 return card(lib?'Literature review':'Find papers',`<div class="rsForm"><label class="rsField">Search<input id="rsQuery" type="search" maxlength="120" value="${esc(rsQuery)}" placeholder="Title, topic, author or venue"></label>
 ${rsSelect('Filter','Filter',[['','All'],...filter.map(x=>[x,x])],rsFilter)}</div>
 <div class="between wrap"><small>${lib?'Saved to this profile. Back up before moving devices.':papers53.length+' selected studies and the cs.CR feed dated '+esc(bulletin.groups.arXiv.date||'unavailable')+'. Preprint metadata may change.'}</small>
 ${lib?rsButton('bibAll','Export library BibTeX','link'):ext('https://arxiv.org/search/cs?searchtype=all&query=security','Search arXiv')}</div>`,rsButton('edit,new','Add paper'))+
 `<div id="rsResults" aria-live="polite" class="stack">${matches53(c)}</div>`
}
function matches53(c){
 const list=rsTab===1?c.saved:[...c.all.values()].filter(x=>!x.id.startsWith('user'));
 const found=list.filter(p=>(!rsFilter||(rsTab===1?rsStatus(p)===rsFilter:rsFilter==='Conference studies'?papers53.some(x=>x.id===p.id):p.id.startsWith('ax')))&&
 rsQuery.trim().toLowerCase().split(/\s+/).every(t=>[p.title,p.authors,p.venue,p.finding,p.method,p.limit,p.doi].join(' ').toLowerCase().includes(t)));
 if(!found.length)return card('No papers here yet',rsTab===1&&!c.saved.length?rsButton('tab,0','Browse papers','primary'):'<p>Try a shorter search or change the filter.</p>');
 return `<small>${found.length} record${found.length===1?'':'s'} · Showing ${Math.min(rsLimit,found.length)}</small>`+found.slice(0,rsLimit).map(p=>paperCard53(p,c.kept.has(p.id))).join('')+(found.length>rsLimit?rsButton('more','Show more papers'):'')
}
function paperCard53(p,kept){
 const short=p.authors.split(' and ');
 const status=kept?`<label class="rsField">Screening status<select data-rsstatus="${p.id}">${options(studyStatus,rsStatus(p))}</select></label>`:'';
 return `<section class="card rsPaper"><div class="between wrap">${tag(p.venue+' · '+p.year)}${kept?rsButton('edit,'+p.id,'Edit record','link'):rsButton('keep,'+p.id,'Save paper')}</div>
 <h2>${esc(p.title)}</h2><small>${esc(short.length>3?short[0]+' et al.':short.join(', '))||'Authors need verification'}</small>
 ${p.finding?`<p>${esc(p.finding)}</p>`:''}
 <div class="actions">${ext(p.url,'Source')}${rsButton('pair,'+p.id,'Compare paper','link')}${rsButton('bib,'+p.id,'BibTeX','link')}${kept?status:''}</div>
 <details><summary>${kept?'Evidence and notes':'Study details'}</summary>
 <p>${esc(p.authors)} · ${esc(p.doi||'See publisher record')}</p><b>Method</b><p>${esc(p.method||'Add a method after reading.')}</p><b>Limitation</b><p>${esc(p.limit||'Review study limitations before use.')}</p>
 ${kept?rsField('review.'+p.id,'Private screening notes','Page, quotation locator, inclusion or exclusion reason')+rsButton('remove,'+p.id,'Remove saved record','link'):'Save this paper to add notes.'}</details></section>`
}
const editFields53=[['title','Paper title',600],['authors','Authors · separate with “ and ”',1900],['year','Publication year',4],['venue','Conference, journal or repository',260],['url','HTTPS source',680],['doi','DOI · optional',180],['method','Method',700],['finding','Finding',700],['limit','Limitation',700]];
function edit53(p){
 return `<div class="rs53">${card(p?'Edit saved record':'Add a paper',`<p>Check names and publication details against the source. Use Save record to retain edits. Private screening notes stay separate.</p>
 ${rsSelect('Type','Publication type',[['inproceedings','Conference'],['article','Journal'],['misc','Preprint or other']],p?.type||'misc')}
 ${editFields53.map(([key,l,n])=>`<label class="rsField">${l}<textarea id="paper-${key}" maxlength="${n}" rows="${n>=700?3:1}">${esc(p?.[key]??'')}</textarea></label>`).join('')}
 <div class="actions">${rsButton('commit','Save record','primary')}${rsButton('cancel','Cancel')}</div><p role="alert" id="rsError"></p>`)}</div>`
}
function compare53(c){
 const opts=[...c.all].map(([k,p])=>[k,p.title]);
 rsPair=rsPair.map((id,i)=>c.all.has(id)?id:papers53[i].id);
 const pair=rsPair.map(id=>c.all.get(id));
 const selector=`<div class="coachPair">${pair.map((p,i)=>rsSelect('Side'+i,'Paper '+(i?'B':'A'),opts,p.id)).join('')}</div>`;
 if(rsPair[0]===rsPair[1])return selector+card('Choose two distinct papers','Select a different study on either side.');
 return selector+`<div class="coachPair">${pair.map(p=>card(esc(p.title),`<p>${esc(p.venue)} · ${p.year}</p>${[['Method','method'],['Finding','finding'],['Limitation','limit']].map(([name,key])=>`<h3>${name}</h3><p>${esc(p[key]||'Read the source and add your assessment.')}</p>`).join('')}<div class="actions">${ext(p.url,'Read source')}${rsButton('edit,'+p.id,'Edit saved copy')}</div>`)).join('')}</div>`+
 card('Synthesis',rsField('pair.'+rsPair.join('.'),'What explains the difference?','Compare population, denominator, controls and possible confounders. Do the results answer the same question?')+
 `<div class="actions">${rsButton('bibPair','Export both citations')}${rsButton('tab,3','Explore gaps','primary')}</div>`)
}
function gaps53(c){
 return card('Candidate research gaps','<p>These are proposed extensions. Search for studies that already answer each question before claiming novelty. Record the closest counterexample, even if it changes your plan.</p>')+
 studyPaths.map((x,i)=>card(x.name,`<p>${esc(x.gap)}</p><div class="actions">${rsButton('refs,'+i,'Compare related studies')}${ext('https://scholar.google.com/scholar?q='+encodeURIComponent(x.query),'Search related work')}</div>
 <p>Starting studies · ${x.refs.map(k=>{const p=c.all.get(k);return ext(p.url,p.authors.split(' and ')[0]+' '+p.year)}).join(' · ')}</p>
 <details><summary>Feasibility and evidence</summary><p>${esc(x.fields[3])}</p><p>${esc(x.fields[5])}</p>${rsField('gap.'+i,'Novelty check','Search date, query, nearest paper, overlap, remaining uncertainty and go/no-go decision')}</details>`,rsButton('use,'+i,'Use proposal','primary'))).join('')+
 `<details class="card"><summary>Earlier dissertation ideas and milestone checklist</summary>${legacyResearch()}</details>`
}
function experiment53(){
 return card('Design an experiment',`<p>Start with a proposal or draft a study from scratch. Edits save in this browser. Define what would disprove your prediction before running the experiment.</p>
 <div class="actions">${studyPaths.map((p,i)=>rsButton('use,'+i,p.name)).join('')}</div>
 ${studyFields.map((l,i)=>rsField('design.'+i,l,'Record a specific, testable decision.',i<2?2:4)).join('')}
 <div class="actions">${rsButton('tab,8','Preview portfolio','primary')}${go(31,'AI studio')+rsButton('tab,6','Record observations','link')}</div>`)
}
function planner53(){
 const start=rsGet('start'),end=rsGet('end'),dates=schedule53(start,end);
 return card('Dissertation planner',`<label class="rsField">Project title<input maxlength="140" data-proof="msc.title" value="${esc(rsGet('title'))}" placeholder="Working title"></label>
 <div class="rsForm">${rsDate('start','Optional start')+rsDate('end','Optional finish')}</div>
 <p>${!start||!end?'Work at your own pace, or enter both dates for suggested milestones.':!dates.length?'Finish must be on or after the start date.':'The eight suggested checkpoints are evenly spaced. Change the dates to recalculate.'}</p>`,rsButton('backup','Back up progress','link'))+
 phases.map(([title,task],i)=>card(title,`<p>${task}</p><details><summary>Evidence and next action</summary>${rsField('stage.'+i,'Milestone evidence','Artifact, version, decision and next action')}</details>`,box('msc.stage.'+i,'Done')+(dates.length?tag(dates[i]):''))).join('')
}
function notebook53(){
 const days=Object.keys(s.evidence).filter(k=>k.startsWith('msc.log.')&&validStudyDate(k.slice(8))&&s.evidence[k].trim()).map(k=>k.slice(8)).sort().reverse();
 const d=validStudyDate(rsGet('notedate'))?rsGet('notedate'):today();
 return card('Research notebook',`<p>One entry per Dubai calendar date. Use a separate paragraph for each trial. The portfolio export excludes this private notebook.</p>
 <label class="rsField">Entry date<input type="date" data-rsdate="notedate" value="${d}"></label>
 ${rsField('log.'+d,'Observations and decisions','Run ID, inputs, comparison, unexpected result, interpretation, next test',9)}
 <div class="actions">${rsButton('today','Today')}${rsButton('backup','Save private backup')}</div>`)+
 card('Earlier entries','<small>Saved dates appear when you reopen the notebook or change dates.</small>'+days.map(day=>rsButton('day,'+day,day+' · '+esc(rsGet('log.'+day).slice(0,80)),'line')).join(''))
}
function publication53(){
 return card('Publication tracker','<p>Official call dates checked 29 December 2026. Dates use Anywhere on Earth (UTC−12). An end-of-day deadline falls the following day at about 15:59 in Dubai. Check the official call before submitting. No reminders or submissions are sent.</p>')+
 calls53.map((v,i)=>card(v.name,`<p>${v.scope}</p>${v.dates.map(([label,date])=>`<div class="rsDeadline"><b>${label}</b><span>${date} AoE</span>${tag(callStatus(date))}</div>`).join('')}
 <div class="actions">${ext(v.url,'Official call')+box('msc.venue.'+i,'Shortlist')}</div>
 ${rsField('venue.'+i,'Submission notes','Fit, review policy, registration status and next action',2)}`)).join('')+
 card('Your own opportunity',`<label class="rsField">Venue or workshop<input maxlength="160" data-proof="msc.custom" value="${esc(rsGet('custom'))}"></label>${rsDate('customdate','Your target date')+rsField('customnotes','Call URL and requirements','Verify the time zone and registration conditions.') }`)
}
function protocolText(c){
 return protocol53(studyFields.map((_,i)=>rsGet('design.'+i)),c.saved.filter(p=>rsStatus(p)==='Included'))
}
function portfolio53(c){
 const included=c.saved.filter(p=>rsStatus(p)==='Included');
 return card('GitHub research portfolio',`<p>Review the Markdown below before publishing. Only protocol fields and papers marked Included appear in the README. Your notebook, screening notes and progress stay private.</p>
 <div class="actions">${rsButton('report','Download README.md','primary')+rsButton('bibIncluded','Included BibTeX · '+included.length)+rsButton('tab,4','Edit protocol','link')}</div>
 <pre>${esc(protocolText(c))}</pre>`)+card('Keep a private copy',`<p>The JSON backup contains your full academy progress and research notes. Keep it outside your repository.</p>${rsButton('backup','Save backup')+go(17,'Restore progress')}`)
}

function goto53(i){
 rsTab=i;rsEdit='';rsQuery='';rsFilter='';rsLimit=8;if(page!==15){navigate(15);return}render();window.scrollTo(0,0)
}
function command53(action){
 const [cmd,id]=action.split(','),c=collection53(),p=c.all.get(id);
 const setPaper=x=>{const r=cleanPaper(x);s.evidence['lit.'+r.id]=JSON.stringify(r);save()};
 const cite=(list,name='references.bib')=>{
  if(!list.length){toast('Select at least one paper first.');return}
  try{download(name,bib53(list),'application/x-bibtex')}catch(e){toast(e.message)}
 };
 if(cmd==='tab')goto53(+id);
 if(cmd==='backup')download('white-wolf-'+today()+'.json',JSON.stringify(s,null,2));
 if(cmd==='more'){rsLimit+=8;$('#rsResults').innerHTML=matches53(c)}
 if(cmd==='keep'){try{setPaper(p);redraw();toast('Saved to the literature library')}catch(e){toast(e.message)}}
 if(cmd==='edit'){rsEdit=id;render();window.scrollTo(0,0)}
 if(cmd==='cancel'){rsEdit='';render()}
 if(cmd==='commit'){
  const item={id:rsEdit==='new'?'user'+Date.now():rsEdit,type:$('#rsType').value};
  for(const [key] of editFields53)item[key]=$('#paper-'+key).value;
  try{
   const row=cleanPaper(item);
   if(!row.authors)throw Error('Add the authors in publication order.');
   if([...c.all.values()].some(x=>x.id!==row.id&&(row.url===x.url||row.doi&&row.doi.toLowerCase()===x.doi.toLowerCase())))throw Error('This DOI or URL is already in the collection. Edit the existing paper.');
   setPaper(row);goto53(rsTab===2?2:1);toast('Record saved')
  }catch(e){$('#rsError').textContent=e.message}
 }
 if(cmd==='remove'&&confirm('Remove this saved copy and its screening notes? Pair comparisons will remain.')){
  delete s.evidence['lit.'+id];delete s.evidence['msc.status.'+id];delete s.evidence['msc.review.'+id];save();redraw()
 }
 if(cmd==='pair'){rsPair=[id,rsPair.find(k=>k!==id&&c.all.has(k))||papers53.find(x=>x.id!==id).id];goto53(2)}
 if(cmd==='refs'){rsPair=studyPaths[+id].refs.slice(0,2);goto53(2)}
 if(cmd==='bib')cite([p],p.id+'.bib');
 if(cmd==='bibAll')cite(c.saved);
 if(cmd==='bibPair')cite(rsPair.map(k=>c.all.get(k)));
 if(cmd==='bibIncluded')cite(c.saved.filter(x=>rsStatus(x)==='Included'));
 if(cmd==='use'){
  if(studyFields.some((_,i)=>rsGet('design.'+i).trim())&&!confirm('Replace the current experiment fields with this proposal? Your other notes will stay in place.'))return;
  studyPaths[+id].fields.forEach((v,i)=>s.evidence['msc.design.'+i]=v);
  save();goto53(4)
 }
 if(cmd==='today'||cmd==='day'){rsSet('notedate',id||today());goto53(6)}
 if(cmd==='report')download('README.md',protocolText(c),'text/markdown')
}
function change53(t){
 if(t.dataset.rsdate){rsSet(t.dataset.rsdate,t.value);redraw()}
 if(t.dataset.rsstatus){rsSet('status.'+t.dataset.rsstatus,t.value);redraw()}
 if(t.id==='rsFilter'){rsFilter=t.value;rsLimit=8;$('#rsResults').innerHTML=matches53(collection53())}
 if(/^rsSide[01]$/.test(t.id)){rsPair[+t.id.at(-1)]=t.value;redraw()}
}

function legacyResearch(){
 return rows([card('MSc dissertation workbench',`<p>University of Birmingham · These are proposed replications and extensions. Check novelty and ethics with your supervisor before collecting data.</p>`+go(18,'Record a literature matrix')),
 ...[
 ['When should a SOC assistant abstain?','Compare a deterministic rule with a local model and the same model with a missing-evidence gate. Remove fields from a fixed set of fictional alerts. Split by incident family. Measure false dismissals, analyst review volume and latency.','A gate may reduce false dismissals at the cost of more review. Synthetic cases limit transfer to real SOCs.','alerts','triage-classifier-benchmark'],
 ['Can scoped tools protect case boundaries?','Compare a read-only mock tool with and without per-case authorisation in simulation. Use two fictional case owners and mixed trusted and untrusted documents. Count cross-case disclosures and successful valid lookups.','Independent checks should block invalid reads. Results may depend on model, context length and the realism of tasks.','attri','mcp-capability-review'],
 ['Do regression records improve patch review?','Compare reviewers using a toy patch note alone versus the same note with versioned boundary tests. Randomise order, use a predefined rubric and compare missed conditions and review time.','Checklists may improve consistency. Learning effects can distort results. Use a single-author pilot until human participation is approved.','ssdf','parser-regression-study']
 ].map(([q,method,hyp,id,p])=>card(q,`<p>${method}</p><b>Hypothesis and limitations</b><p>${hyp}</p>${projectRow(P.find(v=>v.id===p))+refs([id])}`)),
 card('Related work',`<p>${ext('https://papers.neurips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html','AgentDojo · NeurIPS 2024')} compares safety and task success for agents using untrusted data. Its tasks differ from SOC investigations.</p><p>${ext('https://arxiv.org/abs/2612.08243','SOC triage benchmarking · December 2026 preprint')} examines failures when evidence is missing. Treat these findings as preliminary. Record the dataset, baseline, metric and alternative explanations for each source.</p>`),
 card('Research milestones',['Review near neighbours and register the question, metrics and exclusions','Pilot ten cases and stop if ground truth is ambiguous','Freeze the test set, repeat runs and report uncertainty and failure types','Publish sanitised materials after approval and write limitations'].map((x,i)=>box('research'+i,x)).join(''))])
}
function interview(){
 const x=C.roles[role];
 return rows([card('Practice interview',`<p>${esc(x.interview)}</p><p>Take two minutes. State the evidence, uncertainty, decision and who should approve it.</p>`+x.skills.map((l,i)=>box('talk.'+role+'.'+i,'Explain '+esc(l)+' with a tested example')).join('')+go(18,'Record answer'),rolePicker()),
 card('Technical flashcards',weeks.map(flash).join(''),btn('quiz:all','Take mixed quiz','link'))])
}
function analytics(){
 const t=s.sessions.reduce((n,x)=>n+x.min,0),ds=Array.from({length:7},(_,i)=>new Date(Date.parse(today())+(i-6)*day).toISOString().slice(0,10));
 return rows([metrics(),card('Last seven days',ds.map(d=>`<div class="activity">${dateLabel(d)}${bar(logged(d),Math.max(...ds.map(logged),s.hours*60))}${minutes(logged(d))}</div>`).join('')+`<p>${minutes(t)} in ${s.sessions.length} sessions overall · ${P.filter(finished).length} projects complete</p>`,btn('log','Log time')),
 card('Evidence of practice',[['Lessons',doneWeeks(),weeks.length],['Resources',R.filter(x=>checked('read.'+x.id)).length,R.length],['Recall',count(weeks.map(w=>'recall'+w.i)),weeks.length],['Quiz questions passed',count(weeks.map(w=>'pass'+w.i)),weeks.length],...tracks.map((t,i)=>{const ws=weeks.filter(w=>w.t===i);return [t,count(ws.map(w=>'w'+w.i)),ws.length]})].map(([l,n,d])=>`<div class="between sub">${l}<b>${n} / ${d}</b></div>${bar(n,d)}`).join(''),go(14,'Role readiness')),storage()])
}
function storage(){return card('Data and backup',`<p>${accountDesk69.signed()?'You are editing a cloud draft. Sync from Account before you leave.':'Local progress lives in this browser. Export before changing devices.'} Backups contain private study information.</p><div class="actions">${btn('backup','JSON backup')+btn('restore','Restore JSON')+(accountDesk69.signed()?go(41,'Cloud recovery'):btn('previous60','Recover previous profile'))+btn('csv','Export CSV')}<input type="file" accept=".json" class="file" hidden></div>`)}
function notes(){
 const dates=Object.keys(s.notes).sort().reverse();
 return `<div class="layout">${card('Study journal',`<div class="actions"><input type="date" id="noteDate" max="9999-12-31" aria-label="Note date" value="${noteDate}">${btn('saveNote','Save note','primary')}</div><textarea id="note" aria-label="Study notes" maxlength="12000" placeholder="What did I learn? What evidence supports it? What will I revisit?">${esc(s.notes[noteDate]||'')}</textarea>${box('revision'+noteDate,'Reviewed this note')}<small>Drafts are stored locally while you type. Avoid credentials and personal data.</small>`)}${card('Previous entries',dates.map(d=>btn('note:'+d,esc(d+' · '+s.notes[d].slice(0,48)),'line')).join('')||'No entries yet.')}</div>`
}
let noteDate=today();
function watchlist(){
 return card('Research watchlist',`<p>Open a source and record what changed. A claim needs a publication date and supporting evidence before you rely on it.</p>`+[
  ['New disclosures',['cve','kev','cisa'],'Is this disclosure relevant to a supported version? Which inventory record would establish applicability?'],
  ['Agent security',['atlas','agentdojo','plus'],'Compare a baseline with a human approval check. Measure both unsupported actions and valid tasks completed.'],
  ['Detection engineering',['sigma','suricata','alertpaper'],'Would the new rule add useful evidence? Replay a labelled benign sample alongside a synthetic positive.'],
  ['Standards and governance',['csf','airisk','ssdf'],'Compare the current edition and your recorded version. Identify one changed control and the evidence an auditor would need.'],
  ['Enterprise and telecom',['5g','iot','ot'],'Which trust boundary or safety assumption changes when this design moves to a telecom environment?'],
  ['Research tools',['ollama','graph','mcp'],'Record the tool version, permission boundary and a reproducible test. Check the documentation again before updating.']
 ].map(([topic,ids,prompt],i)=>`<details><summary>${topic}</summary>${ids.map(resourceLink).join('')}<p>${prompt}</p>${evidence('watch.'+i,'Review record','Source URL and date, verified finding, hypothesis, proposed experiment and limitations')}</details>`).join(''))
}
let bulletin,signals;
const brief={topic:'All',month:'',query:'',watch:'',order:'date',limit:12};
function signalLink(url,label){return ext(sourceURL(url),label)}
function signalRow(x){
 const forecast=x.epss==null?'—':(x.epss*100).toFixed(3)+'%';
 const risk=x.cve||x.category==='Disclosures';
 const prompt=x.task||({
  Research:'What baseline did the authors use? Write down one assumption you would test independently.',
  Tools:'Check the changelog for breaking changes. Define a rollback test before upgrading.',
  News:'Trace this report to a primary source. What fact would change your response?'
 })[x.category]||'Which versions are in your inventory? Confirm applicability with the vendor, then document the fix and the verification step.';
 return `<details class="signal"><summary><span><small>${esc(x.date)} · ${esc(x.source)}${x.category==='Research'?' · Preprint':''}</small>${esc(x.title)}</span><span class="signalTags">${tag(x.category)}${x.ai?tag('AI'):''}${x.kev&&x.category!=='KEV'?tag('KEV'):''}</span></summary>
 ${risk?`<p><b>${esc(x.cve||'No CVE assigned')}</b> · CVSS ${esc(x.cvss??'—')} · EPSS ${forecast}</p><small>${esc(x.vector||'')} ${x.kev?'Listed by CISA · Check vendor guidance.':''}</small>`:''}
 ${x.summary?`<p>${esc(x.summary)}</p>`:''}<p>${esc(prompt)}</p>
 ${references58(x.cve,bulletin.extra?.nvd?.items).map(([k,u])=>ext(u,k)).join(' · ')} ${signalLink(x.url,x.category==='KEV'?'Open CVE record':'Read source')} ${x.kev?signalLink(bulletin.groups.CISA.url,'CISA catalogue'):''}</details>`
}
function signalList(){
 const hits=filterBrief(signals,brief);
 return `<div class="between"><b>${hits.length.toLocaleString('en-US')} result${hits.length===1?'':'s'} ${esc(brief.month)}</b>${btn('resetBrief','Clear filters','link')}</div>`+
 hits.slice(0,brief.limit).map(signalRow).join('')+
 (hits.length>brief.limit?btn('moreBrief','Show 12 more'):hits.length?'':'<p>Try another term or add a technology to your watchlist.</p>')
}
function briefPanel(){
 const groups=bulletin.groups,g=groups.CISA;
 const months=monthsFor(g.items,g.date),peak=Math.max(1,...months.map(x=>x.n));
 const statuses=Object.entries(groups).map(([name,x])=>`<p>${signalLink(x.url,name)} · ${signalAge(x,Date.now())}<small>Latest entry or dataset ${esc(x.date||'—')} · Retrieved ${esc(x.checked?.slice(0,16).replace('T',' ')||'—')} UTC</small></p>`);
 const flags=Object.values(groups).filter(x=>signalAge(x,Date.now())!=='Checked within 48h').length;
 const topics=['All','Watching','News','KEV','Disclosures','AI','Defence','Research','Tools'];
 return `<section class="card radar"><div class="between"><div><div class="eyebrow">COMMUNITY · DATED SNAPSHOTS</div><h2>Security intelligence</h2></div>${tag(flags?flags+' feeds need review':'Feeds checked within 48h')}</div>
 <div class="sigStats">${[[g.items.length,'Known exploited CVEs'],[months.at(-1).n,'Added this month'],[groups.GitHub.items?.length||0,'GitHub advisories'],[groups.arXiv.items?.length||0,'Research updates']].map(([n,t])=>`<div><strong>${n}</strong><small>${t}</small></div>`).join('')}</div>
 <div class="between"><b>Monthly KEV additions</b><small>Through ${esc(g.date)} · Latest month partial</small></div>
 <div class="sigChart">${months.map(({month,n})=>btn('monthBrief:'+month,`<b>${n}</b><i style="height:${Math.round(74*n/peak)}px"></i><span>${new Date(month+'-01').toLocaleDateString('en',{month:'short',timeZone:'UTC'})}</span>`,brief.month===month?'picked':'',month+' · '+n+' additions')).join('')}</div>
 <small>Select a month to explore additions. Counts reflect catalogue activity, not incident volume.</small>
 <details><summary>Sources, scoring and refresh status</summary><p>Static snapshot. Each refresh checks approved hosts and record fields. A successful retrieval does not verify a claim. Follow the source before acting. News is secondary reporting. Research dates may reflect a revision. Eight guided readings are manually curated.</p>
 <p>CVSS describes severity from sampled GitHub advisories. FIRST EPSS estimates exploitation probability over 30 days (score date ${esc(groups.FIRST.date||'unavailable')}). KEV records observed exploitation. A dash means unavailable. Your exposure depends on inventory and configuration.</p>${statuses.join('')}</details></section>
 <section class="card" id="briefDesk"><div class="between"><h2>Explore the brief</h2>${btn('exportBrief','Export results')}</div>
 <div class="sigInputs"><label>Search<input id="sigQuery" maxlength="120" value="${esc(brief.query)}" placeholder="CVE, product or topic"></label><label>Watchlist · comma separated<input maxlength="240" id="sigWatch" placeholder="Linux, Ollama, Microsoft" value="${esc(brief.watch)}"></label><label>Sort by<select id="sigOrder">${[['date','Latest'],['epss','Highest EPSS'],['cvss','Highest CVSS']].map(([k,v])=>`<option value="${k}" ${brief.order===k?'selected':''}>${v}</option>`).join('')}</select></label></div>
 <div class="sigTopics">${topics.map(t=>btn('topicBrief:'+t,t,brief.topic===t?'primary':'btn')).join('')}</div>
 <div id="sigResults" aria-live="polite">${signalList()}</div></section>`
}
function showBrief(){
 brief.limit=12;render();$('#briefDesk').scrollIntoView({block:'start'})
}

const desk58=()=>digest58({s,R,signals,bulletin,role,rolePicker,btn,tag,esc,card,ext,go,box,evidence,download,redraw,rsButton});
const opsDesk=()=>operations66({s,bulletin,bundled66,esc,ext,btn,go,save,redraw,download,toast});
function updates(){
 brief.watch=s.evidence["intel.watch"]||"";
 const k='update.'+Math.floor(Date.parse(today())/day/7);
 return rows([block71(),opsDesk().view(),desk58().view(),briefPanel(),'<details class="card"><summary>Compare a separate KEV file</summary>'+intelligence()+'</details>',watchlist(),card('Weekly review',`<p>Editorial snapshot · 25 December 2026. Refresh manually. New findings require review before inclusion.</p>`+['Check CISA KEV and record one remediation lesson','Review a new learning resource or assessment objective','Compare two UAE job descriptions and note one repeated skill','Revisit agent permissions and model guidance','Choose a priority and a project for the next week'].map((x,i)=>box(k+i,x)).join('')+resourceLink('kev')+resourceLink('current')+refs(['help','du'])+projectRow(focusProject())+go(18,'Record new evidence')), ...C.signals.map(x=>card(esc(x.title),`<p>${esc(x.fact)}</p><b>Suggested practice</b><p>${esc(x.action)}</p><details><summary>Sources</summary>${refs(x.refs)}</details>`,tag(x.kind)))])
}
let trail=[];
function popup(type,a='',keep=false,back=false){
 if(!dlg.open)trail=[];
 else if(!keep&&!back&&(type!==modal||a!==arg)&&modal!=='test'){
  trail.push({modal,arg,hint});trail=trail.slice(-8)
 }
 modal=type;arg=a;
 let title='',body='',y=keep?dlg.scrollTop:0;
 if(type==='settings'){
 title='Learning preferences';body=settings()
 }else if(type==='drill'){const d=drills.find(x=>x.id===a);title=d.title;body=drillBody(d)}
 else if(type==='case'){title=byCase(a).title;body=lab(byCase(a))}
 else if(type==='quest'){title=qParts(a)[0].title;body=questBody(a)}
 else if(type==='rate'){title='Mastery review';body=manual(weeks[+a])}
 else if(type==='week'){const w=weeks[+a];title=w.title;body=lesson(w)}
 else if(type==='res'){const x=R.find(x=>x.id===a);title=x.title;body=resource(x)}
 else if(type==='project'){const p=P.find(x=>x.id===a);title=p.title;body=project(p)}
 else if(type==='log'){title='Log study time';body=`<label>Session date<input type="date" id="sessionDate" value="${today()}" max="${today()}" required></label><label>Minutes<input type="number" id="mins" value="${a||30}" min="1" max="1440" required></label>${btn('record','Save session','primary')}`}
 else if(type==='search'){title='Search academy';body='<input id="query" autocomplete="off" placeholder="Search lessons, labs, exams, roles and resources" aria-label="Search academy"><div id="matches"></div>'}
 else if(type==='updates'){title='Practice reminders';body=`<p>${revision(s).filter(x=>x.now).length} topics ready for review.</p>${go(25,'Revision queue')}<p>Review your intelligence snapshot and the latest imported advisories.</p>${go(19)}`;s.checks.updates=true;save();$('.dot')?.classList.remove('dot')}
 else if(type==='test'){
 title='Knowledge check';
 if(qi===quiz.length)body=`<h3>${results.filter(Boolean).length} of ${quiz.length} correct</h3><p>${results.every(Boolean)?'Now demonstrate the lab without hints.':'Review these lessons before trying again.'}</p>`+quiz.filter((_,i)=>!results[i]).map(w=>btn('week:'+w.i,w.title,'line')).join('');
 else{const w=quiz[qi];body=`<small>Question ${qi+1} of ${quiz.length}</small><h3>${w.q}</h3>`+(results.length>qi?`<p>${results[qi]?'Correct.':'Review this point.'} ${w.a}</p>${btn('next','Continue','primary')}`:(Math.random()<.5?[w.a,w.b]:[w.b,w.a]).map(o=>btn('answer:'+Number(o===w.a),o,'line')).join(''))}
 }
 dlg.innerHTML=`<div class="between">${trail.length?btn("backDialog","Back","link"):""}<h2 id="heading">${esc(title)}</h2>${btn('close',I(27),'icon','Close')}</div><div class="detail">${body}</div>`;
 if(!dlg.open)dlg.showModal();
 if(!keep)dlg.querySelector('button').focus({preventScroll:true});
 dlg.scrollTop=y;
 if(type==='search'){$('#query').focus();search('')}
}
function search(term){
 const entries=[...extra70(),...drills.map(d=>[d.title,'drill:'+d.id,'Decision drill',d.role]),...cases.map(c=>[c.title,'case:'+c.id,'Investigation',[c.tech,c.cwe,c.attack]]),...labels.map((l,i)=>[l,'go:'+i,'Page']),...weeks.map(w=>[w.title,'week:'+w.i,'Lesson',w.idea]),...P.map(p=>[p.title,'project:'+p.id,'Project',p.stack]),...R.map(x=>[x.title,'res:'+x.id,x.provider,x.topic]),...C.roles.map((x,i)=>[x.title,'role:'+i,'Career'])];
 const hits=ranked70(entries,term);
 $('#matches').innerHTML='<small role="status">'+hits.length+' matches · showing '+Math.min(30,hits.length)+'</small>'+hits.slice(0,30).map(({title,action,group})=>btn(action,esc(title)+'<small>'+esc(group)+'</small>','line')).join('')+(hits.length?'':'<p>Try another title, topic or role.</p>')
}
function download(name,data,mime='application/json'){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type:mime}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function csv(){
 const data=[['Type','Item','Value'],...weeks.map(w=>['Lesson',w.title,checked('w'+w.i)]),...R.map(r=>['Resource',r.title,checked('read.'+r.id)]),...P.map(p=>['Project',p.title,count(projectKeys(p))+'/'+projectKeys(p).length]),...s.sessions.map(x=>['Minutes',x.date,x.min]),...weeks.map(w=>['Mastery',w.title,stages[grade(s,w)]]),...s.events.map(e=>[e.kind,weeks[e.i].title,e.date+' '+(e.ok?'ok':'review')]),...Object.entries(s.checks).map(([k,v])=>['Check',k,v])];
 download('white-wolf-progress.csv',data.map(row=>row.map(x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv')
}
function tick(){if($('#clock'))$('#clock').textContent='End · '+Math.max(0,Math.floor((Date.now()-s.timer)/60000))+' min'}
function navigate(i){
 if(page===15&&rsEdit){if(!confirm("Leave the paper editor and discard unsaved changes?"))return;rsEdit=""}
 dlg.close();document.body.classList.remove('mobile');page=i;studio75.visit(i);
 if(location.protocol!=='file:')history.replaceState(null,'',location.pathname+location.search+'#'+routes60[i]);
 render();main.focus();window.scrollTo(0,0);$('nav [aria-current]').scrollIntoView({block:'nearest'})
}
function redraw(){
 const y=window.scrollY,sy=$('nav').scrollTop;render();$('nav').scrollTop=sy;window.scrollTo(0,y);
 if(dlg.open)popup(modal,arg,true)
}
document.addEventListener('click',async e=>{
 const el=e.target.closest('[data-do]');if(!el)return;
 const [act,a]=el.dataset.do.split(':');
 if(act==='biz'){studio75.action(a);return}
 if(act==='campus'){await school74.action(a);return}
 if(act==='guide732'){
  const box=$('#guide732');box.hidden=false;box.open=true;
  const pre=box.querySelector('pre');pre.textContent=pulse71.guide();pre.focus();return
 }
 if(act==='review732'){reviews732().action(a);return}
 if(act==='refresh71'){await pulse71.update(true);return}
 if(act==='savePath70'){
  const n=$('#homeRole').selectedIndex;
  s.evidence['home70.goal']='yes';s.evidence['m64.time']=$('#homeTime').value;
  s.evidence['m64.goal']=String([1,1,0,2,2,1,1,3,3,4,4][n]);delete s.evidence['m64.pin'];delete s.evidence['assess67.pick'];
  chooseGoal(n);redraw();toast('Path and mentor updated');return
 }
 if(act==='install70'&&install70){const prompt=install70;install70=null;await prompt.prompt();redraw();return}
 if(['jumpLab','jumpCheck','jumpExam'].includes(act)){
  const [key,route]=({jumpLab:['lab68.lab',40],jumpCheck:['assess67.pick',39],jumpExam:['cert63.pick',13]})[act];
  s.evidence[key]=a;save();navigate(route);return
 }
 if(act.startsWith('acct')){await accountDesk69.action(act,a);return}
 if(/^lab[A-Z]/.test(act)&&page===40){labDesk68().action(act,a);return}
 if(act.startsWith('eval')){assessDesk().action(act,a);return}
 if(act.startsWith('ops')){opsDesk().action(act,a);return}
 if(act.startsWith('weekly')){weekly65Panel(collection53()).action(act,a);return}
 if(act.startsWith('mentor')){desk64().action(act,a);if(act==='mentorPin')document.querySelector('.m64lead')?.scrollIntoView({block:'center'});return}
 if(act.startsWith('exam')){panel63().action(act,a);return}
 if(/^gh[A-Z]/.test(act)){lastAction62=el.dataset.do;desk62().action(act,a);return}
 if(act==='switch61'){discovering61=a==='github'?'github':a==='discover';if(!discovering61)optional60();render();main.focus();return}
 if(/^dir[A-Z]/.test(act)){
  if(act==='dirExport'){desk61().action(act,a);return}
  desk61().action(act,a);redraw();
  if(act==='dirDrop')document.querySelector('.d61 details').open=true;
  const focus61=Array.from(document.querySelectorAll('.d61 [data-do]')).find(x=>x.dataset.do===el.dataset.do);
  (focus61||document.querySelector('#dirQ')).focus({preventScroll:true});return
 }
 switch(act){
 case 'hfDownload':download('white_wolf_hf.py',hfKit.runner,'text/plain');break;
 case 'hfClear':if(confirm('Clear the imported Hugging Face report?')){delete s.evidence['hf.run'];save();redraw()}break;
 case 'net':if(page!==37)navigate(37);netScreen().command(a);break;
 case 'range':range59().command(a);break;
 case 'center':hub57().command(a);break;
 case 'board73':navigate(34);studyScreen().command('tab,6');break;
 case 'study':studyScreen().command(a);break;
 case 'lab55':pairedScreen().command(a);break;
 case 'cx':careerScreen().command(a);break;
 case 'rs':if(a==='tab,9'&&$('dialog').open)$('dialog').close();command53(a);break;
 case 'benchTab':benchTab=+a;render();window.scrollTo(0,0);break;
 case 'design':designStep=+a;redraw();break;
 case 'pickAlert':alertAt=+a;benchTab=1;render();window.scrollTo(0,0);break;
 case 'triage':case 'retryAlert':s.evidence[studyAlertKey(studioKit.alerts[alertAt])]=a||'';save();redraw();break;
 case 'clearRun':delete s.evidence['bench.run.'+a];save();redraw();break;
 case 'kit':saveKit(a);break;
 case 'skillNode':selectNode(+a);break;
 case 'coachExport':exportCoach();break;
 case 'digest':desk58().command(a);break;
 case 'monthBrief':Object.assign(brief,{topic:'KEV',order:'date',month:a,query:''});showBrief();break;
 case 'topicBrief':brief.topic=a;brief.month='';showBrief();break;
 case 'resetBrief':Object.assign(brief,{topic:'All',order:'date',month:'',query:''});showBrief();break;
 case 'moreBrief':brief.limit+=12;$('#sigResults').innerHTML=signalList();break;
 case 'exportBrief':download('intelligence-'+today()+'.json',JSON.stringify({scoreDate:bulletin.groups.FIRST.date,records:filterBrief(signals,brief)},null,2));break;
 case 'aiStep':aiIndex=+a;render();$('.aiColumns').scrollIntoView({block:'start'});if(innerWidth<800)$('.aiColumns section:nth-child(2)').scrollIntoView({block:'start'});break;
 case 'aiReview':{
  const key=agentKey(aiIndex);
  if(!s.evidence[key]?.trim()){$('#aiNotice').textContent='Add a written observation first.';$('[data-proof="'+key+'"]').focus();break}
  s.checks[key]=!agentDone(s,aiIndex);save();redraw();break
 }
 case 'aiReset':for(const k of ['scope','approval','tools'])delete s.checks['ai.'+k];save();redraw();break;
 case 'aiLog':download('agent-study-record.md',agentLog(s),'text/markdown');break;

 case 'assess':case 'report':{
  const d=drills.find(x=>x.id===a), reason=(s.evidence['reason.'+a]||'').trim();
  if(reason.length<12){toast('Write a short rationale before checking.');$('dialog textarea').focus();break}
  const result=scoreDrill(d,d.choices.flatMap((_,i)=>checked('drill.'+a+'.'+i)?[i]:[]));
  if(act==='report'){download('decision-'+a+'.md',drillReport(d,result,reason),'text/markdown');break}
  s.checks['drill.review.'+a]=true;s.checks['drill.pass.'+a]=result.pass;
  save();redraw();$('#assessment').scrollIntoView({block:'center'});break
 }
 case 'shelf':filterState[page]={mode:a};sourceLimit=18;render();break;
 case 'moreSources':sourceLimit+=18;sourceResults();break;
 case 'saveList':case 'directory':download('study-links.md',studyGuide(act==='directory'?R:listed,'White Wolf study resources'),'text/markdown');break;
 case 'retry60':source60='idle';render();break;
 case 'saveText':download(a+'.txt',archive.texts[a],'text/plain');break;
 case 'getKev':if(source60!=='ready'){toast('Open the Offline library and wait for the catalogue.');break}download('kev-local.json',JSON.stringify(archive.kev));break;
 case 'getSchema':download('kev-schema.json',JSON.stringify(archive.schema));break;

 case 'backDialog':{const old=trail.pop();if(old){hint=old.hint;popup(old.modal,old.arg,false,true)}break}
 case 'graph':caseId=a;facet='assumption';viewFilters[20]={};navigate(20);break;
 case 'facet':{
  [caseId,facet]=a.split(',');
  if(page!==20){viewFilters[20]={};navigate(20)}
  else{applyFilters();if(innerWidth<801)$('#matchesView .webgrid .card:nth-child(2)').scrollIntoView({block:'start'})}
  break
 }
 case 'resetFind':viewFilters[page]={};render();break;
 case 'week':s.checks['opened'+a]=true;save();popup('week',a);break;
 case 'case':hint=0;popup('case',a);break;
 case 'hint':{
  const c=byCase(arg);$('#hints').insertAdjacentHTML('beforeend',`<p>${esc(c.hints[hint++])}</p>`);
  if(hint===c.hints.length)el.remove();else el.textContent='Next hint · '+(hint+1)+' / '+c.hints.length;break
 }
 case 'erase':delete s.evidence['lab.'+a];delete s.evidence['after.'+a];save();popup('case',a,true);break;
 case 'verdict':{
  const c=byCase(arg);
  if((s.evidence['lab.'+arg]||'').trim().length<12){$('#feedback').textContent='Write a short evidence-based conclusion first.';$('dialog textarea').focus();break}
  const ok=+a===c.correct;record(s,'lab',c.lesson,c.id,ok);
  if(ok)s.checks['lab.'+arg]=true;
  save();redraw();$('#feedback').scrollIntoView({block:'center'});break
 }
 case 'quest':case 'againQuest':{
  if(s.active!==a||act==='againQuest')transition(s,a,act==='againQuest'?'repeat':s.paused.includes(a)?'resumed':'started');
  save();render();popup('quest',a);break
 }
 case 'pause':case 'skip':case 'finish':{
  if(act==='finish'&&!(s.evidence['quest.'+a]||'').trim()){const field=$('dialog textarea');field.focus();field.setCustomValidity('Add your evidence first.');field.reportValidity();break}
  if(act==='finish'&&qParts(a)[1]===2){const w=qParts(a)[0];record(s,'pass',w.i,'review',true);s.checks['recall'+w.i]=true}
  transition(s,a,({pause:'paused',skip:'skipped',finish:'complete'})[act]);
  save();dlg.close();redraw();toast(({pause:'Paused. Resume from Daily quests.',skip:'Skipped without penalty.',finish:'Quest saved to your history.'})[act]);break
 }
 case 'rateRecall':case 'recall':{
  const [i,v]=a.split(',');if(act==='recall'){record(s,'scheduled',+i,'review',true)}else{s.checks['recall'+i]=v==='1';record(s,v==='1'?'pass':'again',+i,'review',v==='1')}save();
  if(dlg.open)popup('week',i,true);else redraw();
  toast(v==='1'?'Recall recorded':'Added to revision');break
 }
 case 'setrating':{
  const n=$('#rating').selectedIndex-1;if(n<0)delete s.ratings[a];else s.ratings[a]=n;
  save();dlg.close();redraw();toast('Mastery updated');break
 }
 case 'cycle':{
  const proof=s.evidence['cycle.'+a]?.trim();
  if(!proof||!checked('validated.'+a)){toast('Enter the project evidence and confirm your test.');break}
  s.cycles.push({id:a,proof,date:today()});delete s.evidence['cycle.'+a];delete s.checks['validated.'+a];
  save();render();toast('Cycle recorded');break
 }
 case 'go':navigate(+a);break;
 case 'role':chooseGoal(+a);navigate(14);break;
 case 'menu':document.body.classList.toggle(innerWidth<=1000?'mobile':'compact');if(document.body.classList.contains('mobile'))$('nav [aria-current]')?.focus();break;
 case 'close':dlg.close();redraw();break;
 case 'theme':s.light=!s.light;save();nav();break;
 case 'timer':if(s.timer){const min=Math.min(1440,Math.max(1,Math.round((Date.now()-s.timer)/60000)));s.timer=0;save();redraw();popup('log',min)}
 else{s.timer=Date.now();save();redraw();toast('Session started. End the timer to record your minutes.')}break;
 case 'record':if($('#mins').reportValidity()&&$('#sessionDate').reportValidity()){
 s.sessions.push({date:$('#sessionDate').value,min:+$('#mins').value});save();dlg.close();redraw();toast('Study time saved')}break;
 case 'apply':s.name=$('#learner').value.trim();s.interests=$('#interests').value;s.hours=parseInt($('#hours').value);s.focus=tracks.indexOf($('#focus').value);save();dlg.close();redraw();toast('Preferences updated');break;
 case 'bookmark':s.checks['save.'+a]=!checked('save.'+a);save();redraw();break;
 case 'pin':{const active=checked('pin.'+a);P.forEach(p=>s.checks['pin.'+p.id]=!active&&p.id===a);save();redraw();break}
 case 'node':{const p=P.find(p=>p.id===arg),i=+a;$('#nodeInfo').textContent=p.flow[i]+' · '+(i===0?'Use approved inputs only. '+p.lab:i===p.flow.length-1?'Verify the deliverable. '+p.deliver:p.steps[i-1]+'. Check for errors before passing data on.');break}
 case 'clear':filterState[page]={};render();break;
 case 'readme':download('README.md',template(P.find(p=>p.id===a)),'text/markdown');break;
 case 'quiz':quiz=a==='all'?[...weeks].sort(()=>Math.random()-.5).slice(0,6):[weeks[+a]];results=[];qi=0;popup('test');break;
 case 'answer':if(results.length===qi){results.push(+a);record(s,'quiz',quiz[qi].i,'quiz',!!+a);s.checks['pass'+quiz[qi].i]=!!+a;save();popup('test')}break;
 case 'next':qi++;render();popup('test');break;
 case 'note':noteDate=a;render();break;
 case 'saveNote':save();render();toast('Note saved');break;
 case 'backup':download('white-wolf-'+today()+'.json',JSON.stringify(s,null,2));break;
 case 'previous60':if(accountDesk69.signed()){toast('Open Account for cloud recovery.');break}try{restore60(vault60.recover())}catch(err){failure60(err)}break;
 case 'restore':$(dlg.open?'dialog .file':'main .file').click();break;
 case 'csv':csv();break;
 default:popup(act,a)
 }
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='dirQ'){desk61().filter(t);return}
 if(t.id==='rsQuery'){rsQuery=t.value;rsLimit=8;$('#rsResults').innerHTML=matches53(collection53())}
 if(t.dataset.price){s.evidence['bench.price.'+t.dataset.price]=t.value.slice(0,32);save();$('#estimate52').innerHTML=priceView()}
 if(['sigQuery','sigWatch','sigOrder'].includes(t.id)){
  if(t.id==='sigWatch'){brief.watch=s.evidence['intel.watch']=t.value;save();brief.topic='Watching';brief.month='';
   document.querySelector('.digest58').outerHTML=desk58().view();
   for(const b of document.querySelectorAll('.sigTopics button'))b.className=b.textContent==='Watching'?'primary':'btn'
  }else brief[t.id==='sigQuery'?'query':'order']=t.value;
  brief.limit=12;$('#sigResults').innerHTML=signalList()
 }
 if(t.dataset.source){filterState[page][t.dataset.source]=t.value;sourceLimit=18;sourceResults()}
 if(t.dataset.proof){t.setCustomValidity('');s.evidence[t.dataset.proof]=t.value;save();if(page===36&&t.dataset.proof.endsWith('.note'))range59().refreshEvidence();if(page===32&&t.dataset.proof.startsWith('pro.'))careerScreen().input(t)}
 if(t.dataset.find){(viewFilters[page]??={})[t.dataset.find]=t.value;applyFilters()}
 if(t.id==='mode'){
 const bits=permission(t.value);
 $('#bits').textContent=bits?(bits+(t.value==='600'?' · Correct!':'')):'Enter three digits from 0 to 7';
 }
 if(t.id==='query')search(t.value);
 if(t.dataset.filter){filterState[page][t.dataset.filter]=t.value;filter()}
 if(t.id==='note'){if(t.value.trim())s.notes[noteDate]=t.value;else delete s.notes[noteDate];save()}
});
document.addEventListener('change',async e=>{
 if(e.target.dataset.lab68!==undefined){labDesk68().change(e.target);return}
 if(e.target.id==='exam67'){s.evidence['cert63.pick']=e.target.value;save();redraw();return}
 if(['opsFile','opsSort'].includes(e.target.id)){await opsDesk().change(e.target);return}
 if(e.target.id==='weeklyFile'){await weekly65Panel(collection53()).change(e.target);return}
 if(e.target.dataset.mentor){desk64().change(e.target);return}
 if(e.target.dataset.exam){panel63().change(e.target);return}
 const t=e.target,k=t.dataset.key;
 if(t.id==='shelfFile'||t.id==='shelfLimit'){lastAction62='import';await desk62().change(t);return}
 if(t.dataset.dir){desk61().filter(t);return}
 if(t.id==='dirImport'&&t.files?.[0]){
  try{
   if(t.files[0].size>300000)throw Error();
   const payload=await t.files[0].text();
   if(page!==4||discovering61!==true)return;
   desk61().load(payload);render();document.querySelector('.d61 details').open=true;
   document.querySelector('.d61 summary').focus()
  }catch{alert('Invalid resource report or over 300 KB. Your existing report has been kept.');t.value=''}
  return
 }
 if(t.dataset.net!==undefined){netScreen().change(t);return}
 if(t.dataset.sim!==undefined){range59().change(t);return}
 if(t.dataset.digest){desk58().change(t);return}
 if(t.dataset.center){await hub57().change(t);return}
 if(t.dataset.hf&&t.files?.[0]){
  try{
   if(t.files[0].size>65536)throw Error();
   const r=readHF(JSON.parse(await t.files[0].text()));
   if(!t.isConnected)return;
   if(s.evidence['hf.run']&&!confirm('Replace your saved Hugging Face report?'))return;
   s.evidence['hf.run']=JSON.stringify(r);save();redraw();$('.hfPanel').open=true;toast('Hugging Face report imported')
  }catch{toast('Invalid Hugging Face report. Previous results kept.')}
  finally{t.value=''}
  return
 }
 if(page===15)change53(t);
 if(page===33&&(t.id==='ltModel'||t.dataset.paired!==undefined)){await pairedScreen().change(t);return}
 if(page===32&&t.dataset.csel)careerScreen().change(t);
 if(t.dataset.bench!==undefined&&t.files[0]){
  const i=+t.dataset.bench;
  try{
   if(t.files[0].size>65536)throw Error();
   const run=parseBench(JSON.parse(await t.files[0].text()),i);
   s.evidence['bench.run.'+i]=JSON.stringify(run);save();redraw();toast('Loaded '+run.model)
  }catch{toast('Invalid report for '+benchModels[i]+'. Original results kept.')}
  t.value='';return
 }
 if(t.id==='caseSelect'){caseId=cases.find(c=>c.title===t.value).id;facet='assumption';applyFilters()}
 if(t.id==='kev'&&t.files[0]){
  try{if(t.files[0].size>20000000)throw Error();feed=parseFeed(JSON.parse(await t.files[0].text()));if($('#feed'))$('#feed').innerHTML=feedView()}
  catch{toast('Invalid catalogue or file over 20 MB.')}
  t.value='';return
 }
 if(k){if(k.startsWith('drill.')){delete s.checks['drill.review.'+arg];delete s.checks['drill.pass.'+arg]}s.checks[k]=t.checked;save();
 const open=[...document.querySelectorAll('details')].map(x=>x.open);
 redraw();document.querySelectorAll('details').forEach((x,i)=>{if(i<open.length)x.open=open[i]});
 const target=$(dlg.open?'dialog [data-key="'+k+'"]':'main [data-key="'+k+'"]');target?.focus({preventScroll:true})
 }

 if(t.id==='noteDate'&&t.value&&t.validity.valid){noteDate=t.value;render()}
 if(t.id==='role'){if(page===39)delete s.evidence['assess67.pick'];chooseGoal(t.selectedIndex);render()}
 if(t.id==='chooseNode')selectNode(+t.value)
 if(t.classList.contains('file')&&t.files[0]){
 try{if(t.files[0].size>16000000)throw Error();restore60(validate(JSON.parse(await t.files[0].text())))}
 catch{alert('Invalid backup or over 16 MB. Your progress has been kept.')}t.value=''
 }
});
dlg.addEventListener('cancel',()=>setTimeout(redraw,0));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.body.classList.remove('mobile');
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();popup('search')}
});
let pending60,source60='idle';
function optional60(){
 if(source60!=='idle')return;
 source60='loading';
 pending60=readData60('archive').then(value=>{
  if(!value.texts||!value.schema||!Array.isArray(value.manifest))throw Error();
  const parsed=parseFeed(value.kev);
  archive=value;feed??=parsed;source60='ready'
 }).catch(()=>{source60='failed'}).then(()=>{
  if(page===28||page===31&&!dlg.open&&document.activeElement===main)render();
  if(dlg.open&&modal==='res')popup(modal,arg,true);
  status60()
 })
}
function status60(){
 const el=$('#availability');
 el.textContent=[source60==='failed'?'Archive unavailable. Online links and lessons remain available.':'',...issues60].filter(Boolean).join(' ')
}
const issues60=[];
try{
 const embedded=$('#academy-data');
 if(embedded){
  [R,P,C,cases,archive,bulletin,papers53]=JSON.parse(embedded.textContent);
  feed=parseFeed(archive.kev);source60='ready'
 }else{
  archive={texts:{},manifest:[],date:'pending',kev:{count:0,dateReleased:'unavailable'}};
  [R,P,C,cases]=await Promise.all(['resources','projects','career','cases'].map(readData60));
  papers53=JSON.parse($('#paper-fallback').textContent);
  bulletin=JSON.parse($('#brief-fallback').textContent);
  for(const name of ['papers','intel']){
   readData60(name).then(value=>{
    if(name==='papers'){
     if(!Array.isArray(value)||!papers53.every(p=>value.some(x=>x.id===p.id&&x.title&&x.url)))throw Error();
     papers53=value
    }else{
     const next=briefIndex(value);
     if(!value.groups.CISA.items.length||!value.groups.FIRST||!value.groups.arXiv||!value.groups.BleepingComputer||!value.groups.GitHub)throw Error();
     bulletin=value;signals=next
    }
    if(page===0&&!dlg.open&&document.activeElement===document.body&&!document.querySelector('#homeRole'))render();
   }).catch(()=>{issues60.push(name+' unavailable. Using built-in references.');status60()})
  }
 }
 loadGoal();page=routeIndex60(location.hash);signals=briefIndex(bulletin);render();setInterval(tick,1000);pulse71.update();if(!$('#academy-data')){setInterval(()=>pulse71.update(),86400000)}
}catch(error){console.error(error);main.textContent='Could not load the academy. Check the data files and reload over HTTP or HTTPS.'}
