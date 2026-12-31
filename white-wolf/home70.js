import {weeks,today,day} from './plan.js';
import {coachPlan} from './coach.js';
import {labs68} from './engine68.js';
import {readRun68} from './laboratory.js';
import {exams63} from './certifications.js';
import {areas67} from './assessment.js';
import {read66} from './operations.js';
import {bundled66} from './snapshot66.js';
import {load65,digest65} from './research65.js';
import {seed65} from './weekly65.js';

const synonyms70={soc:'security operations',iam:'identity access',ai:'agentic machine learning',llm:'language model',kev:'known exploited vulnerabilities',msc:'dissertation research',dns:'name resolution',k8s:'kubernetes',ir:'incident response'};
const words70=s=>String(s).normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu,' ').trim();
export function ranked70(items,query){
 const phrase=words70(String(query).slice(0,200)),parts=phrase.split(' ').filter(Boolean).slice(0,8);
 return items.map(([title,action,group,context=''],index)=>{
  const name=words70(title),kind=words70(group),text=name+' '+kind+' '+words70(context);
  let score=phrase?(name===phrase?120:name.startsWith(phrase)?65:name.includes(phrase)?36:0):0;
  for(const part of parts){
   if(name.includes(part))score+=16;
   else if(kind.includes(part))score+=8;
   else if(text.includes(part))score+=4;
   else if(Object.hasOwn(synonyms70,part)&&synonyms70[part]?.split(' ').every(x=>text.includes(x)))score+=2;
   else return null;
  }
  return {title,action,group,score,index};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.index-b.index);
}
export function extra70(){
 return [...labs68.map(([n],i)=>[n,'jumpLab:'+i,'Interactive lab','simulation practice']),
 ...exams63.map(([n,provider],i)=>[n,'jumpExam:'+i,'Certification',provider]),
 ...areas67.map(([n],i)=>[n,'jumpCheck:'+i,'Assessment','competency']),
 ['Dissertation pilot','go:15','Research','MSc literature papers scholarship'],
 ['Weekly research','rs:tab,9','Research','network agentic AI papers'],
 ['Restore progress','go:41','Account','backup recovery cloud sync']];
}
export function home70({s,C,role,esc,go,btn,I,displayName,doneWeeks,logged,minutes,timer,bulletin,byProj,finished,canInstall}){
 const e=s.evidence,profile=C.roles[role],plan=coachPlan(s,profile);
 const selected=e['home70.goal']==='yes';
 const next=plan.due[0]?.w||weeks[plan.next];
 const completed=plan.ids.length-plan.gaps.length;
 const todayMinutes=logged(today());
 const papers=load65(e)||digest65(seed65),brief=read66(e)||bundled66;
 const alerts=brief?.entries.filter(x=>x.kev)||bulletin.groups.CISA.items;
 const latest=alerts.slice().sort((a,b)=>b.date.localeCompare(a.date))[0];
 const activity=Array.from({length:7},(_,i)=>{
  const date=new Date(Date.parse(today())-(6-i)*day);
  return [date.toLocaleDateString('en',{weekday:'short',timeZone:'UTC'}),logged(date.toISOString().slice(0,10))];
 });
 const top=Math.max(1,...activity.map(a=>a[1]));
 const labs=labs68.reduce((n,_,i)=>n+[0,1].filter(v=>{const r=readRun68(e,i,v)?.result;return r&&r.passed===r.tests.length}).length,0);
 const shortcuts=[[40,21,'Interactive labs','Run a simulation'],[39,17,'Assessments','Check your skills'],[38,6,'Personal mentor','Plan a session'],[15,15,'Research centre','Review the literature']];
 const project=profile.projects.map(byProj).find(p=>!finished(p))||byProj(profile.projects[0]);
 const onboarding=`<details class="card onboard70" ${selected?'':'open'}><summary>${selected?'Change your study path':'Personalize your study path'}</summary>
 <div class="form70"><label>Target role<select id="homeRole">${C.roles.map((p,i)=>`<option value="${i}" ${role===i?'selected':''}>${esc(p.title)}</option>`).join('')}</select></label>
 <label>Study session<select id="homeTime">${[20,45,60,90,120].map(n=>`<option value="${n}" ${String(n)===(e['m64.time']||'60')?'selected':''}>${n} minutes</option>`).join('')}</select></label>
 ${btn('savePath70',selected?'Save path':'Set my path','primary')}</div></details>`;
 const name=displayName();
 return `<div class="stack home70">
 <div class="between welcome70"><div><div class="eyebrow">Learning dashboard</div><h1>${name==='White Wolf'?'Your study space':esc('Welcome, '+name.split(' ')[0])}</h1></div><div class="actions">${canInstall?btn('install70','Install app'):''}${timer()}</div></div>
 <div class="hero70"><div class="eyebrow">${esc(profile.title)} &nbsp; / &nbsp; ${plan.due.length?'Review due':'Next lesson'}</div>
 <h2>${esc(next.title)}</h2><p>${esc(next.idea)}</p>
 <div class="actions">${btn('week:'+next.i,'Open lesson '+I(29,16),'primary')}${go(30,'View pathway','glass')}</div>
 <div class="trail70"><progress aria-label="Path evidence" max="${plan.ids.length}" value="${completed}"></progress><span>${completed} / ${plan.ids.length} skills evidenced</span></div></div>
 ${onboarding}
 <div class="stats70">${[[1,'Lessons completed',doneWeeks()+' / '+weeks.length],[40,'Lab cases passed',labs+' / 12'],[25,'Reviews due',plan.due.length],[17,'Study time today',minutes(todayMinutes)]].map(([p,label,n])=>btn('go:'+p,'<small>'+label+'</small><strong>'+n+'</strong>','card')).join('')}</div>
 <div class="layout"><div class="stack">
 <section class="card"><div class="between"><h2>Continue learning</h2>${go(2,'Daily quests')}</div>
 <div class="shortcuts70">${shortcuts.map(([p,icon,title,caption])=>btn('go:'+p,I(icon,22)+'<span>'+title+'<small>'+caption+'</small></span>','jump70')).join('')}</div></section>
 <section class="card"><div class="between"><h2>Portfolio project</h2>${go(11,'All projects')}</div><p>${esc(project.title)}</p><small>${esc(project.deliver)}</small><div class="actions">${btn('project:'+project.id,'Open project')}${go(12,'Portfolio')}</div></section>
 <section class="card"><div class="between"><h2>Reading list</h2>${go(4,'All resources')}</div>${btn('rs:tab,9',papers.items.length+' research candidates · '+papers.end,'line')}${go(27,'Browse video lessons')}</section></div>
 <div class="stack"><section class="card"><div class="between"><h2>Last 7 days</h2>${go(17,'Progress')}</div>
 <p>${minutes(activity.reduce((n,x)=>n+x[1],0))} of recorded study</p>
 <div class="activity70">${activity.map(([d,n])=>`<div><small>${n}m</small><div><i style="height:${Math.max(3,Math.round(n*100/top))}%"></i></div><small>${d}</small></div>`).join('')}</div>
 ${btn('log','Log time','link')}</section>
 <section class="card"><div class="between"><h2>Intelligence</h2>${go(19,'Review')}</div>
 <p>${latest?esc(latest.title):'Check the current feed status.'}</p><small>${latest?esc(latest.cve)+' · KEV addition '+esc(latest.date):'Snapshot unavailable'}</small>
 <div class="actions">${go(19,'Open intelligence','btn')}</div></section>
 <section class="card"><h2>Study tools</h2><div class="actions">${go(37,'Network security')+go(8,'Agentic AI')+go(13,'Certifications')+go(41,'Backup & sync')}</div></section></div></div>
 </div>`;
}
