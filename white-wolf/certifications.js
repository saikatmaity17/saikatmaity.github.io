export const urls63=["https://assets.ctfassets.net/82ripq7fjls2/6TYWUym0Nudqa8nGEnegjG/efe4d00ab0b7980a594b83edf67db802/CompTIA_Security__SY0-801_Exam_Objectives__2.0_.pdf","https://comptiacdn.azureedge.net/webcontent/docs/default-source/exam-objectives/comptia-network-n10-009-exam-objectives-%284-0%29-%281%29.pdf","https://assets.ctfassets.net/82ripq7fjls2/7Jv57l5txHwf8jLAOsJLJy/fbd613435dca8013df644cc765d8f212/CompTIA_CySA__CS0-004_Exam_Objectives_2.0.pdf","https://comptiacdn.azureedge.net/webcontent/docs/default-source/exam-objectives/comptia-pentest-pt0-003-exam-objectives-%283-0%29.pdf","https://learningnetwork.cisco.com/s/ccna-exam-topics","https://www.cisco.com/site/us/en/learn/training-certifications/exams/ccnacbr.html","https://www.isc2.org/certifications/cc/cc-certification-exam-outline","https://www.isc2.org/certifications/sscp/sscp-certification-exam-outline","https://www.isc2.org/certifications/cissp/cissp-certification-exam-outline","https://www.isc2.org/certifications/csslp/csslp-certification-exam-outline","https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900","https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-200","https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-500","https://docs.aws.amazon.com/pdfs/aws-certification/latest/security-specialty-03/security-specialty-03.pdf","https://academy.hackthebox.com/preview/certifications/htb-certified-defensive-security-analyst/","https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist","https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-specialist","https://ine.com/security/certifications/ejpt-certification","https://certifications.tcm-sec.com/pnpt/","https://help.offsec.com/hc/en-us/articles/54589877508884-OSCP-Equated-Scaled-Scoring-FAQ","https://www.giac.org/certifications/certified-web-application-defender-gweb","https://training.linuxfoundation.org/certification/certified-kubernetes-security-specialist/","https://www.isc2.org/Register-for-Exam/ISC2-Exam-Pricing","https://aws.amazon.com/certification/certified-security-specialty/","https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-500","https://blogs.cisco.com/learning/stay-on-track-get-certified-before-the-ccna-refresh"];

const lines63=text=>text.trim().split('\n').map(row=>row.split('|'));
export const exams63=lines63(`
Security+|CompTIA · SY0-801 outline| |Compare SY0-701 and SY0-801 availability before choosing materials. Map five controls to a Dubai branch office.|2 6 11|messer|controls access segment incident risk
Network+|CompTIA · N10-009||Draw an office network and document a DNS outage.|2 8 40|guide-f6|dns route segment capture
CySA+|CompTIA · CS0-004||Write an analyst handover with a ranked remediation list.|6 10 23|video1|triage tune risk incident
PenTest+|CompTIA · PT0-003||Prepare a signed engagement plan and sample findings register.|13 17 45|guide-v0|scope privacy report retest
CCNA|Cisco · 200-301|300|Document routing and VLAN boundaries for two branches. Check the February 2027 syllabus transition.|2 40 8|guide-f7|route segment dns capture
CCNA Cybersecurity|Cisco · 200-201 CCNACBR|300|Produce an incident timeline for a simulated telecom SOC shift.|6 8 11|video3|capture triage time incident
CC|ISC2 · September 2026 outline|199|Explain basic controls to a new hire and run a recovery tabletop.|2 11 16|messer|controls risk access segment recovery
SSCP|ISC2|249|Design an operator access review and restore drill.|0 16 11|video0|access time recovery incident
CISSP|ISC2|749|Present a risk decision for a regional service migration.|13 18 25|guide-v0|risk privacy access recovery design
CSSLP|ISC2|599|Trace a security requirement from design through release.|20 32 34|guide-v14|design supply testing retest
SC-900|Microsoft · Fundamentals||Map identity, monitoring and data protection services to business needs.|16 7 18|guide-v12|access conditional sentinel privacy
SC-200|Microsoft · Security Operations Analyst||Write a Sentinel incident handover. Match the guide to your seat date around 19 January 2027.|7 10 11|guide-v1|sentinel triage tune incident time
SC-500|Microsoft · Cloud and AI Security||Review cloud roles and model data boundaries. Check the replacement path if you studied AZ-500.|18 27 29|guide-v13|conditional role data agent
Security – Specialty|AWS · SCS-C03|300|Create an AWS audit trail checklist and access review.|18 16 11|guide-v5|role trail data incident
CDSA|Hack The Box||Pair student SOC coursework with a redacted defensive case report.|6 7 11|video4|triage time tune report
CPTS|Hack The Box||Write rules of engagement and a client-ready remediation memo.|13 45 17|guide-v0|scope privacy report retest
CWES|Hack The Box||Review a sample web design and document access requirements.|3 14 15|guide-v14|web session testing report
eJPT|INE||Draw a lab boundary and explain how to record findings safely.|2 13 17|neso|segment scope privacy report
PNPT|TCM Security||Rehearse a five-minute executive debrief with a prioritized action list.|45 25 17|guide-v0|scope risk report retest
OSCP+|OffSec · scoring reference||Prepare a reproducible, sanitized assessment report within a time limit.|0 13 17|guide-v0|scope time privacy report
GWEB|GIAC · Web Application Defender||Build a release checklist for a customer portal.|14 15 34|guide-v14|web session design testing
CKS|Linux Foundation · check CKA prerequisite||Document a Kubernetes workload policy and image approval process.|19 20 18|guide-f10|pod role supply trail
`);
export const bank63=Object.fromEntries(lines63(`
controls|Control types|Which control detects entry after a door opens?|Door sensor alert|Badge reader denying entry|Replacement lock|Detection signals an event. A lock or access decision aims to prevent it.
access|Least privilege|A temporary analyst only needs to view cases. What access fits?|Time-limited case reader|Permanent team administrator|Shared shift account|Constrain permissions, duration and identity independently.
segment|Network segmentation|Guest devices share a switch with payroll. What enforces separation?|Separate VLANs with restrictive routing policy|Different DNS aliases|A second Wi-Fi name alone|An explicit inter-network policy limits flows even when devices share hardware.
incident|Incident response|A production incident is confirmed. What guides containment?|Approved playbook and impact assessment|First search result|Immediate deletion of logs|Containment must balance evidence, service continuity and authority.
risk|Risk prioritization|Two findings have equal technical scores. Which factor helps rank them?|Exposure and business impact|Alphabetical host order|Length of each report|Technical severity alone omits likelihood and the value of affected assets.
dns|Name resolution|A service works by address but its name fails. Which evidence helps first?|Resolver response and record lifetime|Switch model|Disk utilization alone|A stale or missing answer can prevent name-based access despite connectivity.
route|Route selection|Two valid routes cover a destination, /16 and /24. Which normally forwards it?|The /24|The /16|Whichever is older|Longest prefix match selects the most specific installed route.
capture|Network evidence|A flow record shows bytes and endpoints. Which claim needs additional evidence?|The exact text sent|The destination address|The recorded byte count|Flow metadata summarizes communication without proving payload content.
triage|Alert triage|A sign-in alert fires during travel. What helps validate it?|Correlate identity, device and session records|Close it because travel is common|Escalate solely on country|Independent observations reduce reliance on one noisy indicator.
tune|Detection quality|A new alert rule is quieter. What checks for lost coverage?|Replay labeled positive and negative cases|Count alerts only|Measure query length|Compare missed cases and false alarms on the same sample.
scope|Authorization|A client adds a system verbally. What should the team obtain before including it?|Written scope amendment from the owner|A screenshot of its name|An informal team vote|Scope should establish ownership, boundaries and permitted work.
privacy|Evidence handling|A report screenshot contains personal records. What belongs in the shared copy?|Minimum redacted evidence|The full export|A public link to raw data|Redaction reduces disclosure while retaining the facts needed for review.
report|Reporting|What makes remediation actionable?|Owner, impact, fix and acceptance criteria|Severity color alone|A screenshot without context|A named owner and measurable outcome make closure verifiable.
retest|Closure|A developer marks a fix complete. What supports verified closure?|Passing regression check on the released build|A ticket status alone|An estimated release date|Match the requirement to evidence from the relevant version.
time|Timeline integrity|Two event sources use different time zones. How should you compare them?|Normalize to UTC and retain original timestamps|Sort raw strings|Discard offsets|Offsets and clock drift can change event order. Keep originals for audit.
recovery|Continuity|A service can lose up to 15 minutes of data. Which target captures this?|Recovery point objective|Recovery time objective|Annual availability|RPO describes tolerable data loss in time. RTO concerns restoration delay.
design|Threat modeling|Where should a design review examine changes in trust?|Boundaries between components with different privileges|Only UI color changes|Only build duration|Data crossing a boundary may need fresh validation or authorization.
supply|Supply chain|What helps tie a release artifact to its approved build?|Verified signed provenance linked to its digest|A familiar file name|A recent timestamp|Provenance binds the artifact to a builder and process under a trust policy.
testing|Regression testing|Which test best protects an authorization requirement?|Check both allowed and denied roles|Check only successful login|Measure page load time|A positive and a negative case exercise opposite sides of the policy.
conditional|Conditional access|A policy requires a managed device for finance apps. Which signal matters?|Device compliance status|Browser theme|Screen resolution|Policy evaluation needs trustworthy device state alongside user identity.
sentinel|Microsoft Sentinel|Several related alerts need one investigation record. What should an analyst review?|The grouped incident|A dashboard color scheme|A billing tag|An incident brings related alerts and entities into one investigation.
role|Cloud identity|A workload needs short-lived storage access. What should it use?|A scoped workload identity|An embedded administrator key|A personal password|Temporary credentials and limited permissions reduce long-lived secret exposure.
data|Data protection|A model service processes private documents. Which review comes first?|Data classification and permitted destinations|Font selection|Token speed alone|Classification informs processing, retention and access constraints.
agent|Agent permissions|An assistant drafts a change to production. Where should approval be enforced?|In an independent tool permission gate|Only in the prompt|In generated prose|A separate control can block an unauthorized action even when model output is incorrect.
trail|Audit logging|Which AWS source records management API activity?|CloudTrail management events|A monthly invoice|Instance CPU graphs|Management events identify account activity. Check region, retention and collection scope.
web|Object authorization|Where must a portal enforce access to each invoice?|On the server for each request|Only in the menu|In a hidden form field|The server must verify the caller's entitlement to the requested record.
session|Session lifecycle|What should logout do for a server-managed session?|Invalidate the server session and clear the cookie|Hide the account menu|Rename the cookie only|Server invalidation ends acceptance of the session identifier.
pod|Workload isolation|An app needs no host privileges. Which baseline fits?|Non-root with unnecessary capabilities dropped|Privileged container|Host access by default|Limit runtime privileges to those the workload actually needs.
`).map(([k,...fields])=>[k,fields]));


const routes63=[
 ['SOC analyst',1,0,14,11,2,5],
 ['Network defence',1,4,5,7],
 ['Cloud security',10,12,13,21],
 ['Application security',0,16,20,9],
 ['Assessment & reporting',1,17,3,15,18,19],
 ['Risk & governance',6,7,8]
];
export function academy63({s,R,weeks,esc,ext,btn,save,download,redraw,legacy63}){
 const e=s.evidence,c=s.checks,read=(key,n)=>Array.from({length:n},(_,i)=>i).find(i=>String(i)===e['cert63.'+key])??0;
 const i=read('pick',exams63.length),r=read('route',routes63.length);
 const [name,provider,,project,lessons,video,topics]=exams63[i],keys=topics.split(' '),prefix='cert63.'+i+'.';
 const key=k=>prefix+k,done=k=>c[key(k)]===true,ok=k=>e[key(k)]==='yes',weak=k=>e[key(k)]==='no';
 const count=keys.filter(k=>done(k)&&ok(k)).length;
 const quote=j=>/^\d{1,6}(\.\d{1,2})?$/.test(e['cert63.aed.'+j])?e['cert63.aed.'+j]:'';
 function cost(j){
  const usd=Number(exams63[j][2]);
  return quote(j)?'AED '+quote(j)+' · your quote':usd?'≈ AED '+(usd*3.6725).toFixed(2)+' · USD '+usd:'Check local price';
 }
 const chosen=exams63.map((_,j)=>j).filter(j=>c['cert63.include.'+j]);
 const missing=chosen.filter(j=>!quote(j)&&!Number(exams63[j][2]));
 const total=chosen.reduce((sum,j)=>sum+Math.round(100*(quote(j)||Number(exams63[j][2])*3.6725)),0)/100;
 const budget=chosen.length?chosen.length+' selected · AED '+total.toFixed(2)+(missing.length?' subtotal · '+missing.length+' unpriced':' estimated total'):'Select exams below to estimate your budget.';
 const watch=R.find(x=>x.id===video);
 const study=lessons.split(' ').map(n=>weeks[n]);
 const free=[...new Set(study.flatMap(w=>w.ids.map(id=>R.find(x=>x.id===id&&x.cost==='Free'&&x.type!=='Video')).filter(Boolean)))].slice(0,4);
 const plan=()=>['# '+name+' · '+provider,urls63[i],cost(i),project,'## Exam budget',budget,...chosen.map(j=>exams63[j][0]+' · '+cost(j)),'## Focus topics',...keys.map(k=>'- ['+(done(k)&&ok(k)?'x':' ')+'] '+bank63[k][0]+(weak(k)?' — retry':'')),'## Academy lessons',...study.map(w=>w.title),'## Further study',...free.concat(watch||[]).map(x=>x.title+' '+x.url),'Partial coverage. Check the full provider blueprint and eligibility before booking.'].join('\n\n');
 function practice(k,n){
  const [label,q,right,b,d,why]=bank63[k],pos=(i+n*2+k.length)%3;
  const choices=[b,d];choices.splice(pos,0,right);
  return `<article class="card" id="topic63-${k}"><div class="between"><h3>${n+1} · ${label}</h3>
  <label><input type="checkbox" data-exam="${k}" ${done(k)?'checked':''}> Studied</label></div>
  <p>${q}</p><div class="answers63">${choices.map((v,j)=>btn('examAnswer:'+k+'.'+j,esc(v))).join('')}</div>
  <div role="status" tabindex="-1" id="feedback63-${k}">${ok(k)||weak(k)?`<p><strong>${ok(k)?'Correct':'Review'} · ${right}</strong><br>${why}</p>${btn('examRetry:'+k,'Try again','link')}`:''}</div>
  <details><summary>Reveal recall card</summary><p>${right}. ${why}</p></details></article>`;
 }
 function view(){
  const options=(arr,v)=>arr.map(([text],j)=>`<option value="${j}" ${v===j?'selected':''}>${esc(text)}</option>`).join('');
  const extra=({4:25,6:22,7:22,8:22,9:22,12:24,13:23})[i];
  return `<div class="stack cert63">
  <section class="card"><div class="eyebrow">Certification academy / 22 paths</div>
  <div class="controls63"><label>Choose a certification<select data-exam="pick">${options(exams63,i)}</select></label>
  <label>Dubai career goal<select data-exam="route">${options(routes63,r)}</select></label></div>
  <small>Suggested study order · Choose relevant milestones. You can skip exams.</small>
  <div class="actions">${routes63[r].slice(1).map(j=>btn('examPick:'+j,exams63[j][0],j===i?'primary':'btn')).join('')}</div></section>
  <div class="layout"><div class="stack"><section class="card">
  <div class="eyebrow">${provider}</div><h2>${name}</h2><p>${project}</p>
  <div class="actions">${ext(urls63[i],'Provider reference ↗')} ${extra?ext(urls63[extra],({25:'Refresh dates',22:'Regional prices',24:'AZ-500 archive',23:'Exam fee'})[extra]):''}</div>
  <h3>Study progress · ${count}/${keys.length}</h3><progress max="${keys.length}" value="${count}" aria-label="Study progress"></progress>
  <p>Study each topic, tick Studied and answer correctly. This is a sample of the syllabus. It cannot predict an exam result.</p>
  <strong>Review next</strong><p>${keys.filter(weak).map(k=>bank63[k][0]).join(' · ')||keys.filter(k=>!ok(k)||!done(k)).map(k=>bank63[k][0]).join(' · ')||'Check the full blueprint and complete a fresh timed assessment.'}</p>
  ${btn('examPlan','Download study plan','primary')}</section>
  <section class="card"><h3>Study queue</h3>${study.map(w=>btn('week:'+w.i,esc(w.title),'line')).join('')}
  <h4>Free reading</h4>${free.map(x=>`<p>${ext(x.url,x.title)}</p>`).join('')}
  <h4>YouTube companion</h4>${watch?ext(watch.url,watch.title):'See lesson videos'}<p>After watching, write one decision you would change in your project.</p></section></div>
  <div class="stack"><section class="card"><div class="eyebrow">Exam budget</div><h3>${cost(i)}</h3>
  <label>Local quote in AED<input type="number" min="0" max="999999.99" step=".01" placeholder="Enter a quote" value="${quote(i)}" data-exam="price"></label>
  <p>Clear the quote to restore the estimate. USD estimates use 3.6725 AED per dollar. Check taxes, bundles, prerequisites, experience and renewals with the provider.</p>
  <details><summary>Compare 22 exam costs</summary><p>${budget}</p>${exams63.map(([title],j)=>`<div class="between"><label><input type="checkbox" data-exam="include${j}" aria-label="Include ${title} in budget" ${chosen.includes(j)?'checked':''}> </label>${btn('examPick:'+j,title,'link')}<small>${cost(j)}</small></div>`).join('')}</details></section>
  <section class="card"><h3>Before you book</h3><p>Use your existing HTB access and the free lessons first. Compare your project with a target job description before paying.</p>
  <p>Provider review · 31 Dec 2026. Match the exam version to your booking. Assessment paths focus on authorization, defence and reporting.</p>
  <p>Practice questions are original and shared across related tracks. Try answering aloud before revealing the card.</p></section></div></div>
  <div class="between"><h2>Practice & recall</h2><strong>${keys.filter(ok).length} correct · ${keys.filter(weak).length} to retry</strong></div>
  ${keys.map(practice).join('')}<details class="card"><summary>Earlier certification checklists</summary>${legacy63()}</details></div>`;
 }
 function action(act,a=''){
  const [k,j]=a.split('.');
  if(act==='examPlan')return download('white-wolf-study-'+i+'.md',plan(),'text/markdown');
  if(act==='examPick'&&exams63[+a])e['cert63.pick']=a;
  else if(keys.includes(k)&&act==='examAnswer'&&/^[012]$/.test(j))e[key(k)]=+j===(i+keys.indexOf(k)*2+k.length)%3?'yes':'no';
  else if(keys.includes(k)&&act==='examRetry')delete e[key(k)];
  else return;
  save();redraw();
  if(typeof document!=='undefined'){
   const el=act==='examPick'?document.querySelector('[data-exam="pick"]'):document.getElementById('feedback63-'+k);
   (act==='examRetry'?document.querySelector('#topic63-'+k+' button'):el)?.focus();
  }
 }
 function change(t){
  const a=t.dataset.exam;
  if(a==='price'){
   if(!t.checkValidity()||t.validity.badInput){t.reportValidity();return}
   e['cert63.aed.'+i]=t.value===''?'':Number(t.value).toFixed(2);
  }else if(a==='pick'||a==='route')e['cert63.'+a]=t.value;
  else if(/^include(\d|1\d|2[01])$/.test(a))c['cert63.include.'+a.slice(7)]=t.checked;
  else if(keys.includes(a))c[key(a)]=t.checked;
  else return;
  save();redraw();
  if(typeof document!=='undefined'&&a.startsWith('include'))document.querySelector('.cert63 details').open=true;
  if(typeof document!=='undefined')document.querySelector('[data-exam="'+a+'"]')?.focus({preventScroll:true});
 }
 return {view,action,change};
}
