import {validStudyDate} from './scholar.js';
import {day} from './plan.js';

export const opportunities54=[
 ['du','https://www.du.ae/about-us/careers'],
 ['Emirates Group','https://www.emiratesgroupcareers.com/search-and-apply/?title=security'],
 ['Dubai Airports','https://careers.dubaiairports.ae/en/search-and-apply/?lang=en'],
 ['Mastercard Dubai','https://careers.mastercard.com/us/en/dubai-united-arab-emirates']
];
export const pathways54=[
 ['Junior Cybersecurity Analyst','junior-cybersecurity-analyst','Finish the sections you have left. Summarise one operating system event and one network event in your own words.'],
 ['SOC Analyst Prerequisites','soc-analyst-prerequisites','Review gaps only. Explain a DNS lookup and the difference between a Windows sign-in and a Linux session event.'],
 ['SOC Analyst','soc-analyst','Build a timeline from fictional events. Record why you would close, refer or escalate each alert and what is missing.'],
 ['Independent handover','','Write a short shift report with synthetic evidence and a named decision owner. Rehearse a two-minute handover without your notes.']
];
export const answers54={
 'SOC Analyst':'Check the timestamps and whether both events succeeded. Compare the device, session and MFA evidence. A VPN can change the apparent city. Escalate an unfamiliar device with new account activity under the incident policy.',
 'Cyber Defence Analyst':'Confirm which endpoint and service are affected, corroborate the signal and check failover. Preserve the timeline. Ask the incident lead and service owner to approve the least disruptive containment allowed by the playbook.',
 'Security Engineer':'Pause the rollout and compare a failing host with a healthy one. Restore the last approved configuration, test service health and record the exposure left by rollback. Add a canary and automatic stop criteria.',
 'AI Security Engineer':'Require a separate policy check on identity, case and action before the tool can run. In a synthetic trial, block release on any unauthorised approval. Report permitted actions completed as well, so denying every request cannot pass.',
 'Security Automation Engineer':'Use the source event ID as an idempotency key and enforce uniqueness when writing the ticket. Reconcile uncertain outcomes before retrying. Route failed lookups for review and test duplicate delivery and timeouts.',
 'Detection Engineer':'Compare distinct incident IDs, raw event volume and field distributions across versions. Replay a frozen labelled sample. Escalate corroborated events separately from ingestion errors and document the rule change.',
 'Threat Hunter':'Define the expected observation, period and population first. Confirm the required logs arrived using a positive control. With missing telemetry the result stays inconclusive. Otherwise report what the search can rule out within those limits.',
 'Vulnerability Researcher':'Explain the violated invariant and the correction. Run the same authorised regression test against both versions under the same instrumentation. Include boundary and ordinary cases and report the limits of the test.',
 'Penetration Tester':'Pause at the boundary and retain only the minimum permitted record. Refer the integration to the engagement lead for written scope confirmation. Resume that part only with explicit authorisation from the correct owner.',
 'Cloud Security Engineer':'Reconstruct yesterday’s group memberships, role sessions, bucket policy and explicit denies from version history. Compare effective access with object audit events. A grant alone does not establish that a read occurred.',
 'DevSecOps Engineer':'Check the resolved dependency, exposure and available fixed release. Prefer a tested upgrade. If policy permits an exception, record mitigating controls, owner, approver, expiry and a retest. Otherwise block the release.'
};
export const repoRules54=[
 'A clean checkout reproduces the documented result',
 'A failing test demonstrates a meaningful boundary',
 'The correction and a passing retest are recorded',
 'The README states scope, assumptions and limitations',
 'History, screenshots and data are cleared for sharing'
];
export const stages54=['Saved','Preparing','Applied','Interview','Offer','Closed'];
export function week54(date){
 if(!validStudyDate(date))throw Error('Invalid date');
 const d=new Date(date);
 return new Date(+d-((d.getUTCDay()+6)%7)*day).toISOString().slice(0,10)
}
export function money54(raw){
 const value=String(raw??'').trim();
 if(!/^\d{1,7}(?:\.\d{1,2})?$/.test(value))return null;
 const [a,b='']=value.split('.');
 return Number(a)*100+Number(b.padEnd(2,'0'))
}
export function budget54(cap,items){
 const limit=money54(cap),costs=items.map(money54),known=costs.reduce((n,c)=>n+(c??0),0);
 const missing=costs.filter(c=>c===null).length;
 return {limit,known,missing,balance:limit===null||missing?null:limit-known}
}
export function link54(value,repo=false){
 try{
  const u=new URL(value);
  if(!/^https:\/\//i.test(value)||u.protocol!=='https:'||u.username||u.password)return '';
  if(repo&&(u.host!=='github.com'||!/^\/[a-z0-9-]+\/[\w.-]+\/?$/i.test(u.pathname)||u.search||u.hash))return '';
  return u.href
 }catch{return ''}
}
export function job54(obj){
 const {id,employer,title,url,deadline,requirements,stage,notes,roleName}=obj;
 if(typeof id!=='string'||!/^j\d{1,16}$/.test(id)||!stages54.includes(stage))throw Error('Invalid job record.');
 for(const [val,size] of [[employer,100],[title,150],[roleName,80],[url,500],[requirements,2200],[notes,900],[deadline,10]])
  if(typeof val!=='string'||val.length>size)throw Error('Check the length of each field.');
 if(!employer.trim()||!title.trim()||!roleName.trim())throw Error('Enter an employer and job title.');
 if(url&&!link54(url))throw Error('Enter a full HTTPS link without login details.');
 if(deadline&&!validStudyDate(deadline))throw Error('Check the closing date.');
 const item={id,employer:employer.trim(),title:title.trim(),url,deadline,requirements,stage,notes,roleName};
 if(JSON.stringify(item).length>6000)throw Error('Shorten the description or notes.');
 return item
}
export function jobs54(data){
 const out=[];
 for(const [key,text] of Object.entries(data))if(key.startsWith('pro.job.')){
  try{const item=job54(JSON.parse(text));if(key==='pro.job.'+item.id)out.push(item)}catch{}
 }
 return out.sort((a,b)=>(a.deadline||'9999').localeCompare(b.deadline||'9999')||b.id.localeCompare(a.id))
}
export function terms54(text,profile){
 const normalize=x=>' '+x.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()+' ';
 const corpus=normalize(text);
 return [...new Set([...profile.skills,...profile.tools])].filter(x=>corpus.includes(normalize(x)))
}
export function scores54(profile,role,checks,proof,plan){
 const skills=profile.skills.map((_,i)=>!!checks['role'+role+'.'+i]&&!!proof['pro.skill.'+role+'.'+i]?.trim());
 const interviews=[0,1,2].map(i=>!!proof['pro.reply.'+role+'.'+i]?.trim()&&[0,1,2].every(j=>checks['pro.mark.'+role+'.'+i+'.'+j]));
 const repos=profile.projects.map(id=>repoRules54.every((_,j)=>checks['pro.repo.'+id+'.'+j])&&!!proof['pro.demo.'+id]?.trim());
 const lessons=plan.target.map(i=>plan.scores[i].complete);
 const counts=[skills,lessons,repos,interviews].map(a=>[a.filter(Boolean).length,a.length]);
 const percent=Math.round(25*counts.reduce((n,[a,b])=>n+a/b,0));
 return {skills,interviews,repos,counts,percent}
}
export function profile54(title,values){
 const [action,method,result,limit,repo]=values.map(x=>x.trim());
 const bullet=(action||'[What you built]')+' using '+(method||'[method]')+'. '+(result||'[Observed result]')+'.';
 return ['CV · Independent project',bullet,'','LinkedIn headline','Target role · '+title+' | '+(method||'[Demonstrated method]'),'','LinkedIn project post',bullet,'One limitation I found was '+(limit||'[limitation]')+'.',...(link54(repo,true)?[repo]:[])].join('\n')
}
export function questions54(date,target){
 const k=Math.floor(Date.parse(week54(date))/(day*7));
 return [0,1,2].map(i=>({lesson:target[(k+i)%target.length],right:((k*7+i*3+(k>>2)*i*i)%11)%2}))
}
export function grade54(questions,answers){
 if(questions.length!==3||answers.length!==3||answers.some(a=>!['0','1'].includes(a)))return null;
 return questions.reduce((n,q,i)=>n+Number(q.right===Number(answers[i])),0)
}
