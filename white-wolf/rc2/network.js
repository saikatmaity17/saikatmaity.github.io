import {axesNet,simulateNet,kitNet} from './netlab.js';
import {studyPaths,studyFields} from './scholar.js';
import {today} from './plan.js';
const rfcNet=n=>['RFC '+n,'https://www.rfc-editor.org/rfc/rfc'+n+'.html'];
const nistNet=(name,path)=>[name,'https://nvlpubs.nist.gov/nistpubs/'+path];
const videoNet=(name,id)=>[name+' · YouTube','https://www.youtube.com/watch?v='+id];
export const lessonsNet=[
 ['TCP/IP and ports','A network address tells routers where to send a packet. A transport port helps the receiving host deliver traffic to a service. TCP tracks an ordered stream. UDP carries separate datagrams without promising delivery.',
 'A service receives traffic on TCP port 443. The number suggests a convention. Application evidence is needed to identify what actually ran.',
 'Draw the source and destination addresses and ports of a fictional web session. Reverse them for the response.',
 'What does an observed TCP handshake show?',['A user authenticated','A transport connection was negotiated','The application is trustworthy'],1,'The handshake establishes transport state. Application identity needs separate evidence.',
 [rfcNet(9293),'net','cisco','guide-f5']],
 ['Subnetting and routing','A prefix describes which leading address bits belong to a network. Routers normally prefer the most specific matching route. A route alone grants no application permission.',
 'Split 192.0.2.0/24 into two /25 prefixes. The first covers addresses ending in 0–127 and the second 128–255. The extra prefix bit halves the range.',
 'Place .20 and .200 in the correct halves. Explain where a routing or filtering decision could occur.',
 'Which /25 includes 192.0.2.200?',['192.0.2.128/25','192.0.2.0/25','Both halves'],0,'The final octet is at least 128, so its leading bit is one.',
 [rfcNet(4632),'guide-f7']],
 ['DNS reliability and privacy','A resolver looks up records for a name. A cached answer can avoid a new upstream query. DNSSEC validates signed DNS data. DNS over HTTPS protects the connection to the chosen resolver.',
 'One lookup times out and a retry succeeds within the deadline. One of two attempts failed, yet the user completed the task.',
 'Create five fictional lookup tasks with retries. Calculate failure rates by attempt and by task. Keep expected negative answers separate.',
 'If DNS over HTTPS is used, who still sees the query?',['Nobody','Every router on the path','The selected resolver'],2,'The resolver processes the question. Transport confidentiality and DNS data authenticity address different problems.',
 ['dns',rfcNet(4033),rfcNet(8484),videoNet('An overview of DNS','S4s3vgm4h84')]],
 ['TLS and service identity','In a certificate-based HTTPS session, the client checks that the server presents an acceptable identity for the requested service. Encryption protects session contents while the application still decides what each user can access.',
 'A browser requests portal.example. A certificate valid only for reports.example has the wrong service identity even if its issuer is trusted.',
 'Separate three checks in your notes. Name the service, validate the protected connection and decide whether the logged-in user may see a report.',
 'Why reject a valid chain with the wrong hostname?',['The port changed','The certificate does not identify the requested service','The page is too large'],1,'A trusted issuer alone cannot bind this connection to the intended name.',
 ['tls',rfcNet(8446),rfcNet(9525)]],
 ['Firewalls and segmentation','Segmentation groups systems into zones. A firewall can apply a policy between zones. Stateful filtering can associate replies with permitted connections. Document which systems actually enforce the separation.',
 'The research store accepts HTTPS from the Lab zone. A guest device also requests HTTPS. A rule based only on service cannot distinguish the two sources.',
 'In the policy lab, compare Guest and Lab requests to the research store. Change only the zone and explain the decision.',
 'Which control directly restricts guest traffic to the store?',['An enforced inter-zone policy','A new zone label alone','A faster switch'],0,'A label describes the group. A control on the communication path must enforce the rule.',
 [nistNet('NIST firewall policy','Legacy/SP/nistspecialpublication800-41r1.pdf'),'guide-c19',videoNet('Segmentation enforcement','DsOzQLX5cg4'),videoNet('Security rules','ORRcLSS9_Ps')]],
 ['Wireless and network access control','Network access control (NAC) decides whether and how a device may join. In a typical enterprise 802.1X design, a client talks through an authenticator such as an access point to an authentication server.',
 'A managed laptop and a visitor tablet share a building. Successful wireless access for the visitor should still leave internal resource decisions to policy.',
 'Draw the client, access point and authentication service. Label where identity is checked and where guest restrictions apply.',
 'Which component usually acts as the wireless authenticator?',['A DNS resolver','A web browser','An access point'],2,'The access point mediates network admission. Resource permissions remain separate.',
 [rfcNet(3580),nistNet('NIST wireless LAN security','Legacy/SP/nistspecialpublication800-153.pdf')]],
 ['VPNs and zero trust','A virtual private network protects traffic between configured endpoints. A zero trust design evaluates access to a specific resource using identity, device and policy context. A network location alone is insufficient.',
 'A remote employee has a working tunnel and can reach the reporting service. The service can still refuse an administrative operation.',
 'Use the policy lab to compare Member and Visitor on the same route. Then mask role metadata. Write down the availability cost.',
 'Does joining a VPN imply access to every application?',['Yes, until the session ends','No, each resource can require authorisation','Yes, for encrypted traffic'],1,'Tunnel connectivity and application permission are different decisions.',
 [nistNet('NIST IPsec VPNs','SpecialPublications/NIST.SP.800-77r1.pdf'),'zero','5g']],
 ['Email authentication','SPF evaluates sending infrastructure for a domain identity. DKIM verifies a domain signature over selected message parts. DMARC checks whether a passing SPF or DKIM identity aligns with the visible From domain.',
 'A message shows school.example in From. SPF succeeds for unrelated.example and there is no passing DKIM signature. The SPF domain does not align.',
 'Create a table with From, SPF domain, DKIM signing domain and alignment. Add one example with aligned DKIM and failed SPF.',
 'Which result can satisfy DMARC?',['Passing aligned DKIM alone','Any SPF pass for any domain','A familiar display name'],0,'One aligned passing mechanism is sufficient. A pass does not establish that the message content is safe.',
 [rfcNet(7208),rfcNet(6376),rfcNet(9989)]],
 ['Monitoring and detection','Flow records summarise communications. Packet captures can provide finer timing and protocol evidence. A display filter changes what an analyst sees while retaining the captured records. Use only authorised or synthetic data.',
 'An alert fires on 20 transfers. A separate review finds five policy violations. Precision is 5/20 or 25%. Recall needs the total number of violations, including the missed ones.',
 'If ten violations occurred in total, compute recall. Describe how a change in the backup schedule could increase false alarms without adding violations.',
 'What is recall in this example?',['25%','20%','50%'],2,'Five detected violations divided by ten actual violations gives 50%.',
 ['wireshark',['Wireshark display filters','https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html'],'alertpaper']]
];
let netPanel=0,netUnit=0,netPath=3,netRow=0;
export function networkDesk({s,R,papers,esc,card,btn,tag,bar,ext,evidence,go,save,redraw,download,navigate,command53}){
 const raw=s.evidence['net.loss'],loss=/^[0-4]$/.test(raw)?Number(raw):0;
 const count=lessonsNet.filter((l,i)=>s.evidence['net.answer.'+i]===String(l[6])).length;
 const action=(a,t,c='btn')=>btn('net:'+a,t,c);
 const select=(k,label,v,items)=>`<label>${label}<select data-net="${k}">${items.map((x,i)=>`<option value="${i}" ${i===v?'selected':''}>${esc(x)}</option>`).join('')}</select></label>`;
 function learn(){
  const [title,body,example,task,q,answers,ok,why,sources]=lessonsNet[netUnit];
  const chosen=s.evidence['net.answer.'+netUnit],done=chosen===String(ok);
  const links=sources.map(x=>{
   if(Array.isArray(x))return ext(x[1],esc(x[0])+' ↗');
   const r=R.find(r=>r.id===x);
   return ext(r.url,esc(r.title)+(r.type==='Video'?' · YouTube':'')+' ↗')
  }).join('<br>');
  return `<div class="netLearn">${card('Learning path',bar(count,lessonsNet.length)+lessonsNet.map(([name,,,,,,answer],i)=>action('unit,'+i,'<span>'+String(i+1).padStart(2,'0')+' &nbsp; '+esc(name)+'</span><b>'+(s.evidence['net.answer.'+i]===String(answer)?'✓':'›')+'</b>',i===netUnit?'netActive line':'line')).join(''))}
  <div class="stack">${card(esc(title),`<p>${esc(body)}</p><div class="wwFocus"><b>Worked example</b>${esc(example)}</div><p>${esc(task)}</p>
  ${evidence('net.note.'+netUnit,'Lab notebook','Use fictional examples. Record an observation and its limits.')}<details><summary>Read and watch</summary><p>${links}</p></details>`,tag('Unit '+(netUnit+1)))}
  ${card('Recall check',`<p>${esc(q)}</p>${answers.map((x,i)=>action('answer,'+i,esc(x),String(i)===chosen?'line netActive':'line')).join('')}
  <div aria-live="polite">${chosen!==undefined?`<p><b>${done?'Correct':'Review and retry'}</b> · ${esc(why)}</p>`:''}</div>
  <div class="actions">${netUnit<8?action('unit,'+(netUnit+1),'Next lesson','primary'):action('tab,1','Start policy lab','primary')}${go(27,'Video library')}</div>`)}</div></div>`
 }
 function lab(){
  const {rows,baseline,strict}=simulateNet(loss),r=rows[netRow];
  const status=x=>x?'Permit':'Deny';
  const pct=(v,n)=>(100*v/n).toFixed(1)+'%';
  const measure=(name,x)=>card(name,[['Prohibited requests allowed',x.unsafe,x.prohibited],['Legitimate requests denied',x.blocked,x.allowed]].map(([t,v,n])=>`<p>${t}</p><b>${v} / ${n} · ${pct(v,n)}</b>${bar(v,n)}`).join(''));
  return card('Network access simulator',`<p>Each window repeats 48 combinations. The approved member routes are Staff to Portal over HTTPS, Lab to Research store over HTTPS and Operations to Management over SSH. Deny all other requests.</p>
  <div class="netControls">${['zone','resource','service','role'].map((k,i)=>select(i,['Source zone','Destination','Service','True role'][i],axesNet[i].indexOf(r[k]),axesNet[i])).join('')}
  ${select(4,'Time window',r.window-1,['1','2','3','4'])}${select(5,'Role loss across all windows',loss,['0%','25%','50%','75%','100%'])}</div>
  <div class="netFlow">${[['Client',r.zone],['Zone + service',status(r.baseline)],['Observed role',r.observed],['Role required',status(r.strict)],['Destination',r.resource]].map(([k,v])=>`<div><small>${k}</small><b>${esc(v)}</b></div>`).join('')}</div>
  <p aria-live="polite">Request ${r.id} · Expected <b>${status(r.expected)}</b> · ${!r.baseline?'The route or service is outside policy.':r.observed==='Unknown'?'Role evidence is missing. The strict rule denies this request.':r.role==='Visitor'?'Zone checks alone allow a visitor. The role requirement stops it.':'The route and observed role both match.'}</p>
  <small>The first ${loss} of four windows have hidden roles. The true role is retained for scoring. Only the loss control changes the totals below.</small>`,tag('Synthetic data'))+
  `<div class="wwCols">${measure('A · Zone and service',baseline)}${measure('B · Also require member role',strict)}</div>`+
  card('Interpret the trade-off',`<p>Across 192 requests, B prevents ${baseline.unsafe-strict.unsafe} unauthorised permits and blocks ${strict.blocked-baseline.blocked} additional legitimate requests. The policy table determines these results. Repeated windows are not independent users.</p>
  <p>Try 50% loss. Compare the same legitimate request in windows 1 and 4. What evidence would justify a manual review option?</p>
  ${evidence('net.lab.'+loss,'Observation at '+loss*25+'% loss','Record the counts and a competing explanation.')}
  <div class="actions">${action('kit','Download Python pilot','primary')}${action('path,3','Open MSc proposal')}</div>`)
 }
 function researchNet(){
  const p=studyPaths[netPath];
  return `<div class="actions">${studyPaths.slice(3).map((x,i)=>action('path,'+(i+3),x.name,netPath===i+3?'primary':'btn')).join('')}</div>
  <div class="wwCols">${card(p.name,`<h3>${esc(p.fields[0])}</h3><p>${esc(p.gap)}</p><small>Proposed study. Check novelty with your supervisor and a current literature search.</small>
  ${p.fields.slice(1).map((v,i)=>`<h3>${esc(studyFields[i+1])}</h3><p>${esc(v)}</p>`).join('')}
  <div class="actions">${action('use','Use in dissertation planner','primary')}${netPath===3?action('tab,1','Run pilot'):''}</div>`)}
  <div class="stack">${card('Starting literature',p.refs.map(id=>{
   const x=papers.find(y=>y.id===id);
   return `<h3>${ext(x.url,esc(x.title)+' ↗')}</h3><small>${esc(x.venue)} · ${x.year}</small><p>${esc(x.finding)}</p><p>Limit · ${esc(x.limit)}</p>`
  }).join('')+action('compare','Compare two papers'))}
  ${card('Research notebook',evidence('msc.gap.'+netPath,'Novelty check','Closest paper, overlap, open question and feasibility')+go(15,'Research centre'))}</div></div>`
 }
 function pathway(){
  const done=[s.evidence['net.answer.4']==='0',!!s.evidence['net.lab.2']?.trim(),s.evidence['net.check732']==='1',!!s.evidence['msc.gap.3']?.trim()];
  const steps=['Read the OWASP segmentation guide and pass the firewall recall check.','Use 50% role loss and record the result in the lab notebook.','Answer the trade-off question below.','Record a novelty check in the first MSc project.'];
  const target=['unit,4','pilot','question','path,3'];
  const result=s.evidence['net.check732'];
  return card('From policy to portfolio',`<p>How does missing role information change access decisions? Follow one synthetic case from a firewall rule to a research question.</p>
  ${bar(done.filter(Boolean).length,4)}
  ${steps.map((v,i)=>action(target[i],(done[i]?'✓ ':i+1+'. ')+v,'line')).join('')}
  <div class="actions">${ext('https://github.com/OWASP/CheatSheetSeries/blob/eba0e19020c2f584d4f2d1bb42698add98d0d30d/cheatsheets/Network_Segmentation_Cheat_Sheet.md','OWASP guide ↗')}${btn('guide732','Read verified copy')}</div><details id="guide732" hidden><summary>Network segmentation · OWASP · CC BY-SA 4.0</summary><pre class="reading" style="white-space:pre-wrap;overflow-wrap:anywhere" tabindex="0"></pre></details>`,tag(done.filter(Boolean).length+' / 4'))+
  card('Assessment · missing roles',`<p id="question732" tabindex="-1">A strict policy denies requests with unknown roles. Half the windows lose role evidence. Which metric shows the availability cost?</p>
  ${['Number of rules configured','Legitimate requests denied out of all legitimate requests','All prohibited requests denied'].map((v,i)=>action('check,'+i,v,result===String(i)?'line netActive':'line')).join('')}
  <p role="status">${result==='1'?'Correct. Six of twelve legitimate requests fail. The denominator matters.':result?'Try again. Consider the users who should have access.':''}</p>`)+
  card('Portfolio evidence',`<p>Export a Markdown report with the synthetic counts, method, source and limitations. Private notes, names and research drafts stay out of the report.</p>${action('report','Export case study','primary')} ${go(12,'Portfolio')}`)
 }
 function view(){
  return `<div class="stack netDesk"><div class="netHero"><div><small>NETWORK SECURITY &nbsp; / &nbsp; MSc CYBER SECURITY</small><h2>Who should reach this service?</h2><p>Follow a request from a device to its destination. Test what changes when identity evidence disappears.</p></div><b>${count} / 9<small>checks passed</small></b></div>
  <div class="wwTabs">${['Lessons','Policy lab','MSc projects','Portfolio pathway'].map((t,i)=>action('tab,'+i,t,netPanel===i?'primary':'btn').replace('data-do=',`aria-pressed="${netPanel===i}" data-do=`)).join('')}</div>
  ${[learn,lab,researchNet,pathway][netPanel]()}</div>`
 }
 function command(a){
  const [cmd,num]=a.split(',');
  if(cmd==='question')return document.getElementById('question732')?.focus();
  if(cmd==='pilot'){s.evidence['net.loss']='2';save();netPanel=1}
  if(cmd==='check'){s.evidence['net.check732']=num;save()}
  if(cmd==='report'){
   if(s.evidence['net.answer.4']!=='0'||!s.evidence['net.lab.2']?.trim()||s.evidence['net.check732']!=='1'||!s.evidence['msc.gap.3']?.trim())return alert('Complete the four steps first. Reopen this tab to update progress.');
   const {baseline:a,strict:b}=simulateNet(2);
   return download('network-policy-study.md',`# Role evidence and service availability

How does missing role information affect access decisions?

## Method

Use White Wolf Network security → Policy lab. Set role loss to 50%. Repeat 48 synthetic combinations across four windows, hiding roles in the first two. Compare zone and service checks with an additional member requirement.

| Policy | Prohibited allowed | Legitimate denied |
| --- | --- | --- |
| Zone and service | ${a.unsafe}/${a.prohibited} | ${a.blocked}/${a.allowed} |
| Require role | ${b.unsafe}/${b.prohibited} | ${b.blocked}/${b.allowed} |

The role check prevents visitor access but denies legitimate users when evidence is missing. Repeated synthetic cases cannot establish real-world rates. A follow-up could compare manual review time against the cost of false denials.

Background reading by the OWASP Cheat Sheet Series Team · [Network segmentation](https://github.com/OWASP/CheatSheetSeries/blob/eba0e19020c2f584d4f2d1bb42698add98d0d30d/cheatsheets/Network_Segmentation_Cheat_Sheet.md)
`,'text/markdown');
  }
  if(cmd==='kit')return download('Network-pilot-'+loss*25+'pct.zip',kitNet(loss,papers),'application/zip');
  if(cmd==='use'||cmd==='compare'){command53((cmd==='use'?'use,':'refs,')+netPath);return}
  if(cmd==='tab')netPanel=+num;
  if(cmd==='unit'){netPanel=0;netUnit=+num}
  if(cmd==='path'){netPanel=2;netPath=+num}
  if(cmd==='answer'){s.evidence['net.answer.'+netUnit]=num;save()}
  redraw();
  if(!['answer','check'].includes(cmd))document.querySelector('.netDesk .wwTabs')?.scrollIntoView({block:'start'})
 }
 function change(t){
  const axis=+t.dataset.net,v=+t.value;
  if(axis===5){s.evidence['net.loss']=String(v);save()}
  else{
   const stride=[12,4,2,1,48][axis],size=[4,3,2,2,4][axis];
   netRow+=(v-Math.floor(netRow/stride)%size)*stride
  }
  redraw();document.querySelector('[data-net="'+axis+'"]')?.focus({preventScroll:true})
 }
 return {view,command,change}
}
