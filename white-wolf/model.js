import {weeks,today,day} from './plan.js';
export const stages=['Unexplored','Learning','Practicing','Proficient','Advanced','Research'];
export const levels=['Foundation','Intermediate','Advanced','Research'];
export const actions=['Learn','Investigate','Recall','Build','Research','Interview'];
export const dep=i=>weeks[i].pre;
export const empty=()=>({version:2,hours:2,focus:1,light:false,checks:{},notes:{},sessions:[],timer:0,
  evidence:{},events:[],ratings:{},active:'',paused:[],skip:[],interests:'',name:'',cycles:[]});
export const fresh=empty;
const plain=x=>x&&Object.getPrototypeOf(x)===Object.prototype;
const date=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&Number.isFinite(Date.parse(x))&&new Date(x).toISOString().slice(0,10)===x;
const str=(v,n=6000)=>typeof v==='string'&&v.length<=n;
const code=k=>str(k,120)&&/^[A-Za-z0-9][\w.-]*$/.test(k)&&!(k in Object.prototype);
const index=i=>Number.isInteger(i)&&weeks[i]!==undefined;
const quest=q=>str(q,12)&&/^\d+\.[0-5]$/.test(q)&&index(+q.split('.')[0]);
const kinds=['quiz','lab','pass','again','scheduled','complete','paused','skipped','resumed','started','repeat'];
function check(ok){if(!ok)throw Error('Unrecognised progress data')}
export function validate(input){
 check(plain(input)&&[1,2].includes(input.version));
 const s=Object.fromEntries(Object.keys(empty()).map(k=>[k,input.version===1&&!(k in input)?empty()[k]:input[k]]));
 s.version=2;
 check([2,4,6].includes(s.hours)&&Number.isInteger(s.focus)&&s.focus>=0&&s.focus<8&&typeof s.light==='boolean'&&Number.isSafeInteger(s.timer)&&s.timer>=0&&s.timer<=Date.now()+60000);
 for(const k of ['checks','notes','evidence','ratings'])check(plain(s[k]));
 for(const k of ['sessions','events','paused','skip','cycles'])check(Array.isArray(s[k]));
 check(str(s.interests,400)&&str(s.name,50));
 for(const [k,v] of Object.entries(s.checks))check(code(k)&&typeof v==='boolean');
 for(const [k,v] of Object.entries(s.notes))check(date(k)&&str(v,12000));
 for(const [k,v] of Object.entries(s.ratings))check(index(+k)&&Number.isInteger(v)&&v>=0&&v<=5);
 for(const [k,v] of Object.entries(s.evidence))check(code(k)&&str(v));
 for(const x of s.sessions)check(plain(x)&&date(x.date)&&Number.isInteger(x.min)&&x.min>0&&x.min<=1440);
 check((s.active===''||quest(s.active))&&s.paused.every(quest)&&s.skip.every(quest));
 for(const e of s.events)check(plain(e)&&date(e.date)&&index(e.i)&&kinds.includes(e.kind)&&code(e.id)&&(kinds.indexOf(e.kind)<5||(quest(e.id)&&parseInt(e.id)===e.i))&&typeof e.ok==='boolean');
 for(const x of s.cycles)check(plain(x)&&date(x.date)&&code(x.id)&&str(x.proof));
 return s
}
export function permission(mode){
 if(!/^[0-7]{3}$/.test(mode))return null;
 return Array.from(mode,n=>[4,2,1].map((bit,i)=>Number(n)&bit?'rwx'[i]:'-').join('')).join('');
}
export function record(s,kind,i,id,ok=true){
 s.events.push({kind,i,id,ok,date:today()})
}
export function grade(s,w){
 const i=w.i;
 if(Object.hasOwn(s.ratings,i))return s.ratings[i];
 const tested=s.checks['pass'+i], practiced=!!s.evidence['lesson.'+i]?.trim();
 const passed=s.events.some(e=>e.kind==="lab"&&e.id===w.caseId&&e.ok);
 const learned=s.checks['w'+i];
 if(tested&&practiced&&passed&&learned){
  if(s.evidence['experiment.'+i]?.trim()&&s.checks['transfer'+i])return 5;
  return s.checks['transfer'+i]?4:3
 }
 return practiced||passed?2:learned||tested||s.checks['opened'+i]?1:0
}
export const ready=(s,w)=>w.pre==null||s.checks['w'+w.pre]||s.events.some(e=>e.kind==='complete'&&e.id===w.pre+'.0')||grade(s,weeks[w.pre])>=2;
export function revision(s,asOf=today()){
 const interval=[1,3,7,14,30,60];
 return weeks.flatMap(w=>{
  const events=s.events.filter(e=>e.i===w.i&&['quiz','again','pass','lab','scheduled'].includes(e.kind));
  let step=-1;
  for(const e of events)if(e.kind!=='scheduled')step=e.ok?Math.min(5,step+1):-1;
  const last=events.at(-1);
  if(!last&&!s.checks['w'+w.i]&&!s.checks['pass'+w.i])return [];
  const due=last?.kind==='scheduled'?asOf:last?new Date(Date.parse(last.date)+(step<0?0:interval[step])*day).toISOString().slice(0,10):asOf;
  return [{w,due,weak:last?!last.ok:false,now:due<=asOf}]
 }).sort((a,b)=>Number(b.weak)-Number(a.weak)||a.due.localeCompare(b.due))
}
export function suggest(s){
 const candidates=new Set();
 const terms=s.interests.toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>2);
 const score=w=>(w.t===s.focus?6:0)+(w.i===0&&!s.checks.w0?11:0)+
 terms.filter(t=>(w.title+' '+w.idea).toLowerCase().includes(t)).length*4-w.level*2;
 const prior=revision(s).filter(x=>x.now);
 prior.forEach(x=>candidates.add(x.w.i+'.2'));
 const pool=weeks.filter(w=>ready(s,w)).sort((a,b)=>score(b)-score(a));
 for(const w of pool){
  const done=s.events.filter(e=>e.i===w.i&&e.kind==='complete').map(e=>e.id);
  const tasks=[0,1,2,3,5,4].filter(k=>!(k===0&&s.checks['w'+w.i]));
  const next=tasks.find(k=>!done.includes(w.i+'.'+k));
  if(next!==undefined)candidates.add(w.i+'.'+next)
 }
 for(const w of pool)for(let k=0;k<6;k++)candidates.add(w.i+'.'+k);
 const free=[...candidates].filter(q=>!s.paused.includes(q));
 return [...free.filter(q=>!s.skip.includes(q)),...free.filter(q=>s.skip.includes(q))]
}
export function transition(s,q,kind){
 check(quest(q));const i=+q.split('.')[0];
 if(['started','resumed','repeat'].includes(kind)){
  if(s.active&&s.active!==q)transition(s,s.active,'paused');
  s.active=q;s.paused=s.paused.filter(x=>x!==q);s.skip=s.skip.filter(x=>x!==q)
 }else{
  if(kind==='paused'&&!s.paused.includes(q))s.paused.push(q);
  if(kind==='skipped')s.skip=[...s.skip.filter(x=>x!==q),q].slice(-100);
  if(s.active===q)s.active=''
 }
 record(s,kind,i,q)
}
