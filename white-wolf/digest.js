import {weeks,today} from './plan.js';
import {arxivPapers} from './scholar.js';
import {sourceURL,signalAge} from './intel.js';

const topics58=['Daily brief','Remediation','MSc research','Projects'];
const routes58=[
 [6,'Record affected assets, the alert owner and a test for recovery.'],
 [10,'Define a signal for failed remediation and one expected false positive.'],
 [32,'Identify a missing validation rule and specify a regression test.'],
 [30,'Describe a permission boundary that should hold even with untrusted content.'],
 [24,'Design a human approval step and measure incorrect automated decisions.'],
 [10,'Choose a log source and describe evidence that monitoring still works after patching.'],
 [9,'Check whether the original evidence still applies to your inventory.'],
 [23,'Separate exposure, exploitation evidence and impact in your patch recommendation.'],
 [23,'Document scope and the evidence a system owner should provide after fixing the issue.'],
 [18,'Identify the affected cloud role and a least-privilege verification step.'],
 [32,'Define a test that blocks an affected dependency from being reintroduced.']
];
export function rank58(list,watch){
 const words=watch.toLowerCase().split(',').map(x=>x.trim()).filter(Boolean);
 const hit=x=>words.some(w=>[x.title,x.cve,x.summary].join(' ').toLowerCase().includes(w));
 return [...list].sort((a,b)=>Number(hit(b))-Number(hit(a))||b.date.localeCompare(a.date))
}
export function references58(id,items={}){
 if(!/^CVE-\d{4}-\d{4,19}$/.test(id))return [];
 const links=[['NVD record','https://nvd.nist.gov/vuln/detail/'+id]];
 for(const code of items[id]?.cwe||[])if(/^CWE-[1-9]\d{0,5}$/.test(code))links.push([code,'https://cwe.mitre.org/data/definitions/'+code.slice(4)+'.html']);
 return links
}
let panel58=0,selected58='',paper58='',theme58='agent';
export function digest58({s,R,signals,bulletin,role,rolePicker,btn,tag,esc,card,ext,go,box,evidence,download,redraw,rsButton}){
 const {groups,extra={}}=bulletin,watch=s.evidence['intel.watch']||'';
 const nvd=extra.nvd?.items||{},entries=groups.CISA.items;
 const latest=rank58(entries,'').slice(0,20);
 const pick=category=>rank58(signals.filter(x=>x.category===category),watch);
 const news=pick('News').filter(y=>!/^webinar\b/i.test(y.title)).slice(0,3);
 const choices=rank58(latest,watch);
 const x=choices.find(v=>v.cve===selected58)||choices[0],id=x.cve;
 const epss=groups.FIRST.items?.[id],prob=epss==null?'Unknown':(epss*100).toFixed(3)+'%';
 const link=(u,l)=>ext(u,esc(l)+' ↗');
 const label=g=>esc(signalAge(g||{},Date.now())+' · '+(g?.checked?.slice(0,10)||'No snapshot'));
 const refs=i=>references58(i,nvd).map(([k,u])=>link(u,k)).join(' · ');
 const [lesson,task]=routes58[role]||routes58[0];
 const lessonLink=i=>{
  const w=weeks[i],v=R.find(r=>r.id===w.video);
  return `<p>${btn('week:'+i,esc(w.title),'link')}</p><small>YouTube · ${esc(v.provider)}</small>${link(v.url,v.title)}<p>${esc(v.exercise)}</p>`
 };
 const row=y=>`<div class="aRow"><small>${esc(y.source)} · ${esc(y.date)}</small>${link(sourceURL(y.url),y.title)}</div>`;
 const topics={agent:'Agents & LLMs',network:'Network security',cloud:'Cloud & identity',defence:'Cyber defence',all:'All preprints'};
 const search={network:/network|wireless|traffic|routing|DNS|TLS|firewall|5G|Wi-Fi|QUIC|TCP/i,agent:/agent|llm|language model|prompt/i,cloud:/cloud|authentication|identity|access control/i,defence:/defen|detection|risk|security/i,all:/./};
 const feed=arxivPapers(rank58(groups.arXiv.items||[],watch)).filter(p=>search[theme58].test(p.title));
 const pilot=weeks[({agent:30,network:8,cloud:18,defence:10})[theme58]??lesson];
 const p=feed.find(z=>z.id===paper58)||feed[0];
 const select=(key,title,opts,v)=>`<label>${title}<select data-digest="${key}">${opts.map(([a,b])=>`<option value="${esc(a)}" ${a===v?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
 function daily(){
  const ai=extra.ai?.items||[];
  const leads=news.map(row).join('')||'<p>No news in this snapshot.</p>';
  return `<div class="aGrid"><div class="stack">${card('News desk',`<small>${label(groups.BleepingComputer)} · Secondary reporting</small>${leads}`)}
  ${card('AI briefing',ai.length?`<small>Hugging Face · ${label(extra.ai)}. Generated from headlines only. Verify every claim.</small>${ai.map(y=>`<p>${esc(y.text)}</p>${link(sourceURL(y.url),y.title)}`).join('')}`:
  `<p>${extra.ai?.failed?'Generation failed.':'Optional generation is off.'} The source digest remains available.</p><details><summary>Enable on GitHub</summary><p>In your repository, set the Actions variable AI_BRIEF to true and create the WW_BRIEF_TOKEN secret for Hugging Face inference. Run Daily intelligence on main. Public titles only. Charges may apply.</p></details>`)}
  </div><div class="stack">
  ${card('Your reading plan',`<small>${watch?'Watchlist first · '+esc(watch):'Latest first · Add keywords in Explore the brief below'}</small>
  <h3>${esc(id)}</h3><p>${esc(x.title)}</p><small>Added ${esc(x.date)} · EPSS ${prob} as of ${esc(groups.FIRST.date||"unknown")}</small>
  <p>${esc(task)}</p>${btn('digest:1','Review remediation','primary')}
  <div class="aRow"><small>Research question · ${esc(weeks[lesson].title)}</small>${esc(weeks[lesson].research)}</div>
  ${box('read58.'+today(),'Completed today’s review')}`)}
  ${card('Watch and practise',lessonLink(lesson))}</div></div>`
 }
 function remediation(){
  const key='fix58.'+id;
  return `<div class="aGrid">${card('Review a CISA entry',`${select('cve','Recent KEV additions',choices.map(z=>[z.cve,z.cve]),id)}
   <h3>${esc(x.title)}</h3><p>Listed ${esc(x.date)} · FIRST EPSS ${prob} as of ${esc(groups.FIRST.date||'unknown')}</p>
   <p>${refs(id)}</p><small>${nvd[id]?'NVD modified '+esc(nvd[id].modified)+(nvd[id].cwe.length?' · MITRE CWE links above':' · No mapped weakness'):'No matching NVD metadata in this snapshot.'}</small>
   <p>${link('https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext='+id,'CISA catalogue')}</p>
   <small>NVD sample · ${latest.filter(z=>nvd[z.cve]).length} of ${latest.length} · ${label(extra.nvd)}</small>
   <p>This product uses the NVD API but is not endorsed or certified by the NVD.</p>
   <small>EPSS estimates exploitation in the next 30 days. A low estimate cannot rule out exposure. Check the vendor advisory for affected versions and fixes.</small>`)}
   ${card('Remediation notebook',`<p>${esc(task)}</p>${['Check inventory and versions','Review vendor guidance and rollback','Verify recovery and record remaining risk'].map((t,i)=>box(key+'.'+i,t)).join('')}
   ${evidence(key,'Evidence for '+id,'Use synthetic asset names. Describe applicability, owner, fix and verification.')}
   ${lessonLink(23)}`)}</div>`
 }
 function research(){
  const key='study58.'+p?.id;
  return `<div class="aGrid">${card('Preprint monitor',`<small>arXiv cs.CR · ${label(groups.arXiv)}</small>
  ${select('theme','Topic',Object.entries(topics),theme58)}<p>${feed.length} matches · Review methods before drawing conclusions.</p>
  ${p?select('paper','Select paper',feed.map(v=>[v.id,v.title]),p.id)+`<h3>${esc(p.title)}</h3><p>${esc(p.authors||'Check authors on arXiv')}</p><div class="actions">${link(p.url,'Read preprint')}${s.evidence['lit.'+p.id]?tag('Saved'):rsButton('keep,'+p.id,'Save paper')}</div>`:'Choose another topic.'}`)}
  ${card('MSc pilot design',`<small>Suggested exercise · independent of the paper’s findings</small>
  <h3>${esc(pilot.research)}</h3><p>${esc(pilot.answer)}</p>
  ${p?evidence(key,'Reading note for this preprint','Which evidence supports your question? Record the baseline, metric, limitations and one alternative explanation.')+btn('digest:note','Export pilot note','primary'):''}
  <p>${go(15,'Open dissertation planner')}</p>`)}</div>`
 }
 function projects(){
  const repos=extra.projects?.items||[];
  return `<div class="aGrid">${card('Release watch',pick('Tools').slice(0,5).map(row).join('')+'<p>Pick one change. Document its effect on existing tests and a rollback plan.</p>'+go(11,'Browse portfolio projects'))}
  ${card('GitHub discovery',`<small>${label(extra.projects)} · Defensive security topic</small><p>Unreviewed repositories. Check the maintainer, license and release history before considering any dependency.</p>
  ${repos.map(r=>`<div class="aRow">${link('https://github.com/'+r.name,r.name)}<small>Last push · ${esc(r.updated)}</small></div>`).join('')||'<p>No discovery results in this snapshot.</p>'}`)}</div>`
 }
 function view(){
  return `<div class="stack a57 digest58"><div class="between wrap"><div><small>RESEARCH DESK / DUBAI · ${today()}</small><h2>Cyber intelligence</h2></div>${rolePicker()}</div>
  <div class="actions">${topics58.map((v,i)=>btn('digest:'+i,v,panel58===i?'primary':'btn')).join('')}${btn('digest:export','Download brief','link')}</div>
  ${[daily,remediation,research,projects][panel58]()}</div>`
 }
 function command(a){
  if(a==='export')return download('brief-'+today()+'.txt',['White Wolf · assembled '+today(),'CISA snapshot '+groups.CISA.date,id+' · '+x.title,'EPSS '+prob+' · '+(groups.FIRST.date||'Unknown'),...references58(id,nvd).map(v=>v.join(' ')),task,...news.map(y=>y.date+' · '+y.title+'\n'+sourceURL(y.url)),...(extra.ai?.items||[]).map(y=>'AI draft · verify · '+y.text+'\n'+sourceURL(y.url))].join('\n\n'),'text/plain');
  if(a==='note'&&p)return download(p.id+'-pilot.txt',[p.title,p.url,'Proposed exercise',pilot.research,pilot.answer,s.evidence['study58.'+p.id]||''].join('\n\n'),'text/plain');
  panel58=Number(a);redraw();if(typeof document!=='undefined')document.querySelector('.digest58')?.scrollIntoView({block:'start'})
 }
 function change(t){
  if(t.dataset.digest==='cve')selected58=t.value;
  if(t.dataset.digest==='theme'){theme58=t.value;paper58=''}
  if(t.dataset.digest==='paper')paper58=t.value;
  redraw()
 }
 return {view,command,change}
}
