import {weeks,today,day} from './plan.js';
import {revision} from './model.js';

// Editorial learning goals. Titles preserve the mapping if the career list is reordered.
export const objectives=new Map([
 ['SOC Analyst',[6,8,7,11,10,37,38,39]],
 ['Cyber Defence Analyst',[8,9,11,12,23,58]],
 ['Security Engineer',[18,19,20,21,23,32,49]],
 ['AI Security Engineer',[53,27,28,29,30,31,56,57]],
 ['Security Automation Engineer',[22,25,43,12,28,56]],
 ['Detection Engineer',[7,8,10,58,46,25]],
 ['Threat Hunter',[8,9,10,11,58,55]],
 ['Vulnerability Researcher',[41,32,33,34,35,54,59,17]],
 ['Penetration Tester',[13,14,15,16,17,52,51]],
 ['Cloud Security Engineer',[18,19,20,21,49,23]],
 ['DevSecOps Engineer',[19,20,22,23,32,59]]
]);
export function lineage(i){
 const path=[];
 while(i!=null){
  if(!weeks[i]||path.includes(i))throw Error('Broken lesson dependency');
  path.unshift(i);i=weeks[i].pre
 }
 return path
}
export function proofFor(s,w){
 const i=w.i;
 const latest=s.events.findLast(e=>e.kind==='lab'&&e.id===w.caseId);
 const proof=[!!s.checks['w'+i],!!s.evidence['lesson.'+i]?.trim(),!!s.checks['pass'+i],!!latest?.ok];
 const missing=proof.indexOf(false);
 return {proof,n:proof.filter(Boolean).length,missing,complete:missing===-1}
}
export function coachPlan(s,profile,asOf=today()){
 const target=objectives.get(profile.title);
 if(!target)throw Error('Unknown study profile');
 const ids=[...new Set(target.flatMap(lineage))];
 const scores=weeks.map(w=>proofFor(s,w));
 const blockers=i=>lineage(i).slice(0,-1).filter(j=>!scores[j].complete);
 const gaps=ids.filter(i=>!scores[i].complete);
 const calendar=revision(s,asOf).map(x=>({...x,inPath:ids.includes(x.w.i),offset:Math.round((Date.parse(x.due)-Date.parse(asOf))/day)}));
 const due=calendar.filter(x=>x.now).sort((a,b)=>Number(b.weak)-Number(a.weak)||Number(b.inPath)-Number(a.inPath)||a.offset-b.offset);
 const terms=s.interests.toLowerCase().split(/[^a-z0-9]+/).filter(t=>t.length>2);
 const available=gaps.filter(i=>!blockers(i).length).map(i=>{
  const w=weeks[i],unlocks=gaps.filter(j=>weeks[j].pre===i).length;
  const match=terms.some(t=>(w.title+' '+w.idea).toLowerCase().includes(t));
  const focus=w.t===s.focus;
  const retry=s.events.findLast(e=>e.i===i&&e.kind==='quiz')?.ok===false;
  const reasons=[retry?'Retry a missed quiz':'',scores[i].n?'Continue saved work':'',match?'Matches your interests':'',focus?'Matches your focus':'',unlocks?'Supports '+unlocks+' next step'+(unlocks===1?'':'s'):''].filter(Boolean);
  return {i,unlocks,reason:reasons.join(' · ')||'Ready for your role path',priority:8*Number(retry)+3*scores[i].n+2*Number(match)+Number(focus)+unlocks}
 }).sort((a,b)=>b.priority-a.priority);
 const next=available[0]?.i??target.at(-1);
 const totals=[0,1,2,3].map(k=>ids.filter(i=>scores[i].proof[k]).length);
 return {target,ids,gaps,scores,blockers,calendar,due,available,next,totals}
}
export function coachProjects(plan,profile,done){
 const list=[...plan.available.map(x=>weeks[x.i].project),...profile.projects,...plan.ids.map(i=>weeks[i].project)];
 return [...new Set(list)].filter(id=>!done(id)).slice(0,3)
}
