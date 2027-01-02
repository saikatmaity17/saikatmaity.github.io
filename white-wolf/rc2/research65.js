import {seed65} from './weekly65.js';
import {cleanPaper} from './scholar.js';

const sources65=['IEEE','ACM','OpenAlex','arXiv'];
const topics65=['network security','AI agent security'];
const pilots65=[
 ['Network security','netdns','netcodns','Does separating cached answers from fresh lookups reduce false outage diagnoses?','Compare lookup-only and lookup-plus-connection decisions on synthetic clients. Report false alarms by cache age and test a separate simulated outage.'],
 ['Agentic AI','agentdojo','injecagent','Does an independent approval gate reduce incorrect tool decisions without blocking routine requests?','Use fictional requests and simulated tools. Compare an approval gate with a fixed policy. Measure incorrect approvals, unnecessary blocks and human review time.']
];
const gates65=['Permission and data access confirmed','Comparator and outcome specified','Confounders and exclusions documented','Pilot fits the available time','Costs fit the budget','Closest study checked for overlap'];
function verify65(ok){if(!ok)throw Error('Invalid digest')}
function date65(x){
 verify65(typeof x==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(x)&&new Date(x).toISOString().startsWith(x));
 return Date.parse(x);
}
export function digest65(raw){
 verify65(raw.version===65&&Array.isArray(raw.rows)&&raw.rows.length<=48&&Array.isArray(raw.checks)&&raw.checks.length===8);
 const end=date65(raw.end),seen=new Set(),items=new Map();
 const checks=raw.checks.map(({topic,source,status})=>{
  verify65(topics65.includes(topic)&&sources65.includes(source)&&['ok','unavailable'].includes(status));
  seen.add(topic+source);
  return {topic,source,status};
 });
 verify65(seen.size===8&&checks.some(c=>c.status==='ok'));
 for(const {source,ident,topic,title,date,authors,venue,type} of raw.rows){
  verify65(checks.some(c=>c.source===source&&c.topic===topic&&c.status==='ok'));
  const age=end-date65(date);
  verify65(age>=0&&age<=6*86400000&&typeof ident==='string'&&ident.length<=160&&typeof authors==='string'&&authors.length<=900&&typeof title==='string'&&title.length<=280&&typeof venue==='string'&&venue.length<=120);
  const ax=source==='arXiv';
  verify65(ax?/^\d{4}\.\d{4,5}(v\d+)?$/.test(ident):/^10\.\d{4,9}\/[a-z0-9./_():;-]+$/i.test(ident));
  if(source==='IEEE'||source==='ACM')verify65(ident.startsWith(source==='IEEE'?'10.1109/':'10.1145/'));
  const key=ax?ident.replace(/v\d+$/,''):ident.toLowerCase();
  const paper=cleanPaper({id:'candidate',type,year:Number(date.slice(0,4)),title,authors,venue,doi:ax?'':ident,url:(ax?'https://arxiv.org/abs/':'https://doi.org/')+ident});
  if(!items.has(key))items.set(key,{paper,date,topics:[],sources:[],key});
  const item=items.get(key);
  if(!item.topics.includes(topic))item.topics.push(topic);
  if(!item.sources.includes(source))item.sources.push(source);
 }
 return {end:raw.end,checks,items:[...items.values()].sort((a,b)=>b.date.localeCompare(a.date))};
}
export function store65(e,raw){
 digest65(raw);
 const text=JSON.stringify(raw);
 verify65(text.length<=200000);
 const next={...e};
 for(const k of Object.keys(next))if(k.startsWith('weekly65.'))delete next[k];
 for(let i=0;i<text.length;i+=5000)next['weekly65.'+i/5000]=text.slice(i,i+5000);
 return next;
}
export function load65(e){
 try{return digest65(JSON.parse(Array.from({length:40},(_,i)=>e['weekly65.'+i]||'').join('')))}
 catch{return null}
}
export function match65(c,item){
 return [...c.all.values()].find(p=>item.paper.doi?p.doi?.toLowerCase()===item.key:p.url.replace(/v\d+$/,'')===item.paper.url.replace(/v\d+$/,''));
}
export function desk65({s,c,btn,ext,esc,box,rsButton,rsField,rsGet,rsStatus,download,save,redraw,toast}){
 const e=s.evidence,d=load65(e)||digest65(seed65),t=e.track65==='1'?1:0;
 const [name,left,right,question,method]=pilots65[t],topic=topics65[t];
 const checks=d?.checks.filter(x=>x.topic===topic)||[];
 const pool=d?.items.filter(x=>x.topics.includes(topic))||[];
 const included=c.saved.filter(p=>rsStatus(p)==='Included'&&s.checks['watch65.'+t+'.'+p.id]);
 const gaps=included.filter(p=>!p.method||!p.finding||!p.limit);
 const gate=i=>'gate65.'+t+'.'+i;
 const open=gates65.filter((_,i)=>!s.checks[gate(i)]);
 const refs=[c.all.get(left),c.all.get(right)];
 const key='pilot65.'+t+'.';
 const status=checks.map(x=>x.source+' · '+(x.status==='ok'?'searched':'unavailable')).join(' / ');
 const searches=[
 ['IEEE Xplore','https://ieeexplore.ieee.org/search/searchresult.jsp?queryText='],
 ['ACM Digital Library','https://dl.acm.org/action/doSearch?AllField='],
 ['OpenAlex','https://openalex.org/works?search='],
 ['arXiv','https://arxiv.org/search/?searchtype=all&query=']
 ];
 function view(){
  return `<section class="card weekly65"><div class="eyebrow">Research intelligence · ${d?'Week ending '+d.end:'Offline starting collection'}</div>
   <div class="actions">${pilots65.map(([n],i)=>btn('weeklyTrack:'+i,n,i===t?'primary':'btn')).join('')}</div>
   <h2>${name} watchlist</h2><p>${pool.length} candidates · ${included.length} included · ${gaps.length} incomplete records</p><p>${d?esc(status):'No weekly file loaded. Use the starting papers below or import weekly.json from the research workflow.'}</p>
   <div class="actions"><label>Load weekly.json <input type="file" accept=".json" id="weeklyFile"></label>${btn('weeklyExport','Export research brief')}</div>
   <p>Search publisher and index records</p><div class="actions">${searches.map(([l,u])=>ext(u+encodeURIComponent(topic),l+' ↗')).join('')}</div>
   <details><summary>How the digest works</summary><p>Run python3 tools/research65.py from the source folder or download the weekly GitHub Actions artifact. Import research-output/weekly.json. This replaces both watchlists and keeps saved papers. IEEE and ACM use Crossref DOI prefixes. Searches sample dated metadata, so missing results do not establish a gap. Check versions and author order before citing.</p></details></section>
   ${d?`<section class="card weekly65"><details class="results65"><summary><b>${pool.length} weekly candidates · Open results</b></summary>${pool.map((x,j)=>{
    const existing=match65(c,x);
    return `<article><small>${esc(x.sources.join(' + '))} · ${x.date}</small><h3>${esc(x.paper.title)}</h3><p>${esc(x.paper.venue)} · ${esc(x.paper.authors||'Check authors before citation')}</p>
     <div class="actions">${ext(x.paper.url,'Source')}${existing&&c.kept.has(existing.id)?rsButton('edit,'+existing.id,'Edit saved study'):btn('weeklyKeep:'+j,'Save to review')}</div></article>`
   }).join('')||'<p>No matching records in this sample. Check provider availability above.</p>'}</details></section>`:''}
   <div class="coachPair"><section class="card weekly65"><div class="eyebrow">Candidate research gap</div><h3>${esc(question)}</h3><p>${esc(method)}</p>
   <p>Starting studies for comparison</p>${refs.map(p=>`<article>${ext(p.url,p.title)}<p>${esc(p.limit)}</p>${c.kept.has(p.id)?'Saved':rsButton('keep,'+p.id,'Save paper','link')}</article>`).join('')}
   <p>Test this idea against contrary evidence before claiming novelty.</p>
   ${rsField(key+'near','Closest prior work','Record a DOI, design, dataset and page locator.')}
   ${rsField(key+'gap','What remains unresolved?','Identify a missing comparison and evidence that would invalidate the proposal.')}</section>
   <section class="card weekly65"><div class="eyebrow">Feasibility · ${6-open.length}/6 checked</div><h3>${open.length?'Next check':'Ready for a supervisor review'}</h3>
   <p>${open[0]||'Self-assessment only. Confirm ethics and scope before starting.'}</p>
   ${gates65.map((g,i)=>box(gate(i),g)).join('')}
   ${rsField(key+'cost','Cost and time estimate','Equipment, subscriptions, weekly hours and contingency in AED')}
   ${rsField(key+'stop','Stop or revise if…','Set a measurable pilot threshold and fallback.')}
   ${rsButton('tab,4','Open experiment design')}</section></div>
   <section class="card weekly65"><h3>Evidence review · ${included.length} included</h3>
   <p>Assign saved studies to this track. Set their screening status in Library. Included studies with missing methods, findings or limitations appear here.</p>
   ${gaps.length?gaps.map(p=>rsButton('edit,'+p.id,esc('Complete record · '+p.title),'line')).join(''):included.length?'All three fields are populated. Check the evidence quality.':'No included studies assigned yet.'}
   <details><summary>Assign saved papers (${c.saved.length})</summary>${c.saved.map(p=>box('watch65.'+t+'.'+p.id,esc(p.title))).join('')}</details>
   <div class="actions">${rsButton('tab,1','Library & BibTeX')+rsButton('tab,2','Compare findings')+rsButton('tab,3','More research gaps')}</div></section>`;
 }
 function action(act,a){
  if(act==='weeklyExport'){
   const text=[name,d?'Week ending '+d.end:'Offline collection',status,...pool.map(x=>x.date+' '+x.paper.title+' '+x.paper.url),'Proposed question',question,method,...refs.map(p=>p.title+' '+p.url),'Included studies',...included.map(p=>[p.title,p.url,p.method,p.finding,p.limit].join('\n')),'Remaining checks',...open,...['near','gap','cost','stop'].map(k=>k+'\n'+rsGet(key+k))].join('\n\n');
   return download('research-brief.txt',text,'text/plain');
  }
  if(act==='weeklyTrack')e.track65=a==='1'?'1':'0';
  if(act==='weeklyKeep'){
   const x=pool[+a];if(!x)return;
   const p=match65(c,x)||{...x.paper,id:'weekly'+Date.now()};
   if(!c.kept.has(p.id))e['lit.'+p.id]=JSON.stringify(cleanPaper(p));
   s.checks['watch65.'+t+'.'+p.id]=true;
  }
  save();redraw();if(act==="weeklyKeep"){const results=document.querySelector(".weekly65 .results65");if(results)results.open=true}
 }
 async function change(input){
  const file=input.files?.[0];if(!file)return;
  try{
   verify65(file.size<=200000);
   const raw=JSON.parse(await file.text());
   if(!input.isConnected)return;
   const next=store65(e,raw);
   if(s.evidence!==e)return;
   if(load65(e)&&!confirm('Replace the current digest? Saved studies will remain.'))return;
   s.evidence=next;if(!save()){s.evidence=e;return}
   redraw();toast('Digest imported')
  }catch{toast('Invalid weekly file. Previous digest retained.')}
  finally{input.value=''}
 }
 return {view,action,change};
}
