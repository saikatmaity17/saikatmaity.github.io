import {today} from './plan.js';


const roots66={
 CISA:'www.cve.org/CVERecord?id=',GitHub:'github.com/advisories/GHSA-',
 Microsoft:'msrc.microsoft.com/update-guide/vulnerability/',Kubernetes:'github.com/kubernetes/kubernetes/issues/',
 arXiv:'arxiv.org/abs/',BleepingComputer:'www.bleepingcomputer.com/news/security/',
 Ollama:'github.com/ollama/ollama/releases/tag/',LangGraph:'github.com/langchain-ai/langgraph/releases/tag/',
 Trivy:'github.com/aquasecurity/trivy/releases/tag/'
};
const sections66=['All','Alerts','KEV','Vendors','News','AI','Cloud','Research'];
function assert66(ok){if(!ok)throw Error('Invalid intelligence snapshot')}
const date66=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&new Date(v).toISOString().startsWith(v);
export function validate66(raw){
 const {created,kevDate,epssDate,missing,entries}=raw;
 assert66(raw.schema===66&&date66(created)&&date66(kevDate)&&(!epssDate?epssDate==='':date66(epssDate)));
 assert66(Array.isArray(missing)&&missing.length<=12&&missing.every(v=>Object.hasOwn(roots66,v)||v==='FIRST'||v==='NVD'));
 assert66(Array.isArray(entries)&&entries.length>0&&entries.length<=140);
 const score=(x,n)=>x===null||Number.isFinite(x)&&x>=0&&x<=n;
 return {schema:66,created,kevDate,epssDate,missing,entries:entries.map(x=>{
  const {source,title,url,date,cve,kev,cvss,epss,version}=x;
  assert66(typeof source==='string'&&Object.hasOwn(roots66,source)&&typeof url==='string'&&url.length<=600);
  const u=new URL(url);
  assert66(u.href.startsWith('https://'+roots66[source])&&!u.username&&!u.password&&date66(date));
  assert66(typeof title==='string'&&title.trim()&&title.length<=400&&typeof cve==='string'&&(!cve||/^CVE-\d{4}-\d{4,19}$/.test(cve)));
  assert66(typeof kev==='boolean'&&(!kev||cve)&&score(cvss,10)&&score(epss,1)&&['','2.0','3.0','3.1','4.0'].includes(version));
  if(source==='CISA'||source==='Microsoft')assert66(cve&&u.href==='https://'+roots66[source]+cve);
  if(source==='CISA')assert66(kev);
  return {source,title,url:u.href,date,cve,kev,cvss,epss,version};
 })};
}
export function pack66(e,data){
 const copy={...e};
 for(const k of Object.keys(copy))if(k.startsWith('ops66.data.'))delete copy[k];
 if(data){
  const text=JSON.stringify(validate66(data));
  assert66(text.length<=180000);
  for(let i=0;i<text.length;i+=5000)copy['ops66.data.'+i/5000]=text.slice(i,i+5000);
 }
 return copy;
}
export function read66(e){
 try{return validate66(JSON.parse(Array.from({length:36},(_,i)=>e['ops66.data.'+i]||'').join('')))}catch{return null}
}
const matches66=(r,re)=>re.test(r.source+' '+r.title);
const ai66=r=>matches66(r,/\b(agentic|agents?|ollama|langgraph|AI|LLMs?|MCP|language models?|copilot)\b/i);
const cloud66=r=>matches66(r,/\b(aws|azure|cloud|kubernetes|containers?|trivy|gcp|iam|s3|docker)\b/i);
export function lesson66(r){
 if(matches66(r,/phish|malicious email/i))return [11,'T1566','Review email filtering and user reporting evidence.'];
 if(matches66(r,/identity|account|credential|sign.in|authentication/i))return [16,'T1078','Check authentication logs and least-privilege reviews.'];
 if(matches66(r,/web server|public.facing|web application/i))return [14,'T1190','Compare patch records with application error telemetry.'];
 if(ai66(r))return [57,'','Measure unsafe approvals using synthetic requests.'];
 if(cloud66(r))return [18,'','Verify workload roles and review cloud audit coverage.'];
 if(r.source==='arXiv')return [36,'','Write a replication question and identify the baseline.'];
 return [23,'','Check product applicability, assign an owner and verify recovery.'];
}
export function select66(list,terms,section,order,reviewed){
 const watch=terms.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean).slice(0,20);
 const hit=r=>watch.some(x=>[r.cve,r.title,r.source].join(' ').toLowerCase().includes(x));
 const alert=r=>hit(r)&&!reviewed(r);
 const filters=[()=>true,alert,r=>r.kev,r=>['Microsoft','Kubernetes'].includes(r.source),r=>r.source==='BleepingComputer',ai66,cloud66,r=>r.source==='arXiv'];
 const sort=(a,b)=>(order==='epss'||order==='cvss'?(b[order]??-1)-(a[order]??-1):0)||b.date.localeCompare(a.date);
 return {counts:filters.map(f=>list.filter(f).length),items:list.filter(filters[section]||filters[0]).sort(sort),hit};
}
function key66(r){
 let n=0;
 for(const ch of r.url+r.date+r.title)n=(Math.imul(31,n)+ch.charCodeAt(0))>>>0;
 return 'seen66.'+r.source+'.'+n;
}
export function operations66({s,bulletin,bundled66,esc,ext,btn,go,save,redraw,download,toast}){
 const e=s.evidence,local=read66(e);
 const group=bulletin.groups.CISA;
 const d=local||bundled66||{created:group.date,kevDate:group.date,epssDate:'',missing:[],entries:group.items.slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,40).map(x=>({...x,source:'CISA',kev:true,url:'https://www.cve.org/CVERecord?id='+x.cve}))};
 const terms=(e['intel.watch']||'').slice(0,240);
 const section=Math.max(0,sections66.indexOf(e['ops66.section']));
 const order=['epss','cvss'].includes(e['ops66.sort'])?e['ops66.sort']:'date';
 const reviewed=r=>s.checks[key66(r)]===true;
 const {items,counts,hit}=select66(d.entries,terms,section,order,reviewed);
 const limit=Math.min(140,Math.max(6,Number(e['ops66.limit'])||6));
 const severity=r=>r.cvss==null?'—':r.cvss.toFixed(1)+(r.version?' v'+r.version:'');
 const probability=r=>r.epss==null?'—':(100*r.epss).toFixed(2)+'%';
 function entry(r,i){
  const [lesson,attack,why]=lesson66(r);
  return `<article class="card"><div class="between"><small>${esc(r.source)} · ${esc(r.date)} ${hit(r)?' · Watch match':''}</small>${btn('opsRead:'+i,reviewed(r)?'Reopen':'Mark reviewed','link')}</div>
  <h3>${ext(r.url,r.title)}</h3>
  ${r.cve?`<div class="opsNumbers"><b>${ext('https://nvd.nist.gov/vuln/detail/'+r.cve,r.cve)}</b><span>${r.kev?'Listed in KEV':'No KEV match'}</span><span>CVSS ${severity(r)}</span><span>EPSS ${probability(r)}</span></div>`:''}
  <p>${why}</p><div class="actions">${btn('week:'+lesson,'Related lesson','link')}
  ${attack?ext('https://attack.mitre.org/techniques/'+attack+'/','Study mapping · '+attack):''}${r.source==='arXiv'?go(15,'Research centre'):''}</div></article>`;
 }
 function view(){
  const count=k=>d.entries.filter(r=>r[k]!=null).length;
  return `<div class="stack ops66"><section class="card">
  <div class="eyebrow">Intelligence operations · ${local?'Imported':bundled66?'Daily build':'Community sample'} · ${esc(d.created)}</div>
  <h2>Defensive review</h2>
  <p>${d.entries.length} records · ${count('cvss')} with CVSS · ${count('epss')} with EPSS · ${counts[1]} open watch matches</p>
  <small>KEV snapshot ${esc(d.kevDate)} · EPSS ${esc(d.epssDate||'unavailable')} ${Date.parse(today())-Date.parse(d.created)>172800000?' · Snapshot over two days old':''}</small>
  ${d.missing.length?'<p>Unavailable or retained · '+esc(d.missing.join(', '))+'</p>':''}
  ${!local&&!bundled66?'<p>Load an operations JSON file for vendor advisories, security news, research and scores. The community sample contains the latest 40 bundled KEV entries.</p>':''}
  <div class="opsControls"><label>Load operations JSON<input id="opsFile" type="file" accept=".json"></label><label>Watch terms · comma separated<input id="opsWatch" maxlength="240" value="${esc(terms)}" placeholder="Microsoft, Kubernetes, Ollama"></label>
  ${btn('opsWatch','Apply watchlist','primary')}${local?btn('opsClear','Use bundled data'):''}</div>
  <div class="opsBars">${sections66.map((name,i)=>`<button type="button" data-do="opsTab:${i}" aria-pressed="${section===i}"><span>${name} · ${counts[i]}</span><progress aria-label="${name}" max="${d.entries.length}" value="${counts[i]}"></progress></button>`).join('')}</div>
  <details><summary>Interpret the evidence and check sources</summary>
  <p>Counts overlap and describe records, including repeat CVEs. CVSS describes severity. EPSS estimates the chance of observed exploitation in the next 30 days. A dash means missing data. KEV indicates known exploitation. Confirm applicability with the vendor before acting.</p>
  <p>Dates are source dates, including KEV additions and advisory updates. ATT&amp;CK suggestions are keyword-based study links. They do not establish incident attribution. Alerts stay in this browser.</p>
  <div class="actions">${ext('https://www.cisa.gov/known-exploited-vulnerabilities-catalog','CISA')+ext('https://www.first.org/epss/','FIRST EPSS')+ext('https://www.first.org/cvss/','CVSS')+ext('https://aws.amazon.com/security/security-bulletins/','AWS bulletins')+ext('https://msrc.microsoft.com/update-guide/','Microsoft')+ext('https://kubernetes.io/docs/reference/issues-security/official-cve-feed/','Kubernetes')}</div></details></section>
  <div class="between"><h3>${sections66[section]} · ${items.length}</h3><div class="actions"><select aria-label="Order records" id="opsSort">${['date','cvss','epss'].map(k=>`<option value="${k}" ${order===k?'selected':''}>${k.toUpperCase()} ↓</option>`).join('')}</select>${btn('opsExport','Export brief')}</div></div>
  ${items.slice(0,limit).map(entry).join('')||'<p>No matching records. Check the watch terms and source coverage.</p>'}
  ${items.length>limit?btn('opsMore','Show more'):''}</div>`;
 }
 function persist(next){
  s.evidence=next;
  if(!save()){s.evidence=e;return}
  redraw();
 }
 function action(act,a){
  if(act==='opsExport')return download('defensive-review.txt',['Snapshot '+d.created,'KEV '+d.kevDate+' · EPSS '+(d.epssDate||'unknown'),sections66[section],...items.map(r=>[r.date,r.source,r.cve||'',r.title,r.kev?'KEV':'','CVSS '+severity(r),'EPSS '+probability(r),reviewed(r)?'Reviewed':'Open',r.url,lesson66(r)[2]].join(' | '))].join('\n'),'text/plain');
  if(act==='opsClear'){if(confirm('Remove the imported snapshot? Review marks will remain.'))persist(pack66(e,null));return}
  if(act==='opsRead'&&items[+a])s.checks[key66(items[+a])]=!reviewed(items[+a]);
  if(act==='opsTab'){e['ops66.section']=sections66[+a]||'All';e['ops66.limit']='6'}
  if(act==='opsWatch'){e['intel.watch']=document.getElementById('opsWatch').value.trim().slice(0,240);e['ops66.section']=e['intel.watch']?'Alerts':'All'}
  if(act==='opsMore')e['ops66.limit']=String(limit+6);
  save();redraw();
 }
 async function change(t){
  if(t.id==='opsSort'){e['ops66.sort']=t.value;save();redraw();return}
  const file=t.files?.[0];if(!file)return;
  try{
   assert66(file.size<=200000);
   const next=pack66(e,JSON.parse(await file.text()));
   if(!t.isConnected||s.evidence!==e)return;
   if(local&&!confirm('Replace imported intelligence data?'))return;
   next['ops66.section']='All';next['ops66.limit']='6';
   persist(next);
  }catch{toast('Invalid operations file. Previous data retained.')}
  finally{t.value=''}
 }
 return {view,action,change};
}
