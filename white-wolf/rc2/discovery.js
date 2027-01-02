import {snapshot61,directory61} from './directory.js';

export function canonical61(url){
 const u=new URL(url);
 if(u.protocol!=='https:'||u.username||u.password||u.port)throw Error('Unsupported URL');
 for(const k of [...u.searchParams.keys()])if(/^utm_|^(fbclid|gclid)$/i.test(k))u.searchParams.delete(k);
 if(u.hostname==='github.com'&&/^\/[^/]+\/[^/]+\/?$/.test(u.pathname))u.pathname=u.pathname.toLowerCase().replace(/\.git$/,'');
 if(u.hostname==='www.youtube.com'&&u.pathname==='/watch'&&u.searchParams.get('v'))return 'https://www.youtube.com/watch?v='+encodeURIComponent(u.searchParams.get('v'));
 u.searchParams.sort();
 return u.href.replace(/\/$/,'')
}
export function freshness61(date,now){
 if(!date)return 'Unreviewed';
 const days=(Date.parse(now)-Date.parse(date))/86400000;
 return !Number.isFinite(days)||days<0?'Unreviewed':days>90?'Review due':'Reviewed'
}
const health61=['Reachable','Missing','Redirect','Restricted','Unavailable','Changed'];
export function import61(input,records,now){
 const report=JSON.parse(input);
 const known=new Set(records.map(x=>x.id)),checks=new Map(),pending=[];
 const keys=new Set(records.map(x=>canonical61(x.url)));
 if(report?.format!=='ww-review-1'||!/^\d{4}-\d\d-\d\d$/.test(report.date)||typeof report.date!=='string'||report.date>now||
  !Number.isFinite(Date.parse(report.date))||new Date(report.date).toISOString().slice(0,10)!==report.date||
  !Array.isArray(report.checks)||report.checks.length>known.size||!Array.isArray(report.candidates)||report.candidates.length>50)throw Error();
 for(const x of report.checks){
  if(!known.has(x.id)||checks.has(x.id)||!health61.includes(x.state))throw Error();
  checks.set(x.id,{state:x.state,license:typeof x.license==='string'&&/^[a-zA-Z0-9.+-]{1,42}$/.test(x.license)?x.license:'',archived:x.archived===true,pushed:/^\d{4}-\d\d-\d\d$/.test(x.pushed)?x.pushed:''})
 }
 for(const x of report.candidates){
  if(typeof x.title!=='string'||!x.title.trim()||x.title.length>200||typeof x.url!=='string'||x.url.length>400)throw Error();
  const key=canonical61(x.url);
  if(x.url.includes('/../')||x.url.includes('/./')||x.url.endsWith('/..')||x.url.endsWith('/.'))throw Error();
  if(!/^https:\/\/(?:github\.com\/(?:microsoft|ossf|OWASP|huggingface|SystemsApproach)\/[\w.-]+|arxiv\.org\/abs\/\d{4}\.\d{4,6}(?:v\d+)?|cs50\.harvard\.edu\/[a-z0-9-]+|www\.youtube\.com\/watch\?v=[\w-]{11})$/.test(x.url.replace(/\/$/,'')))throw Error();
  if(!keys.has(key)){pending.push({title:x.title,url:x.url});keys.add(key)}
 }
 return {date:report.date,checks,pending,failures:Array.isArray(report.failures)?report.failures.length:0,duplicates:report.candidates.length-pending.length}
}
export function rank61(records,checks,focus,now,report,filter){
 const terms=(filter.q||'').trim().toLowerCase().split(/\s+/);
 return records.map(x=>{
  const signal=report?.checks.get(x.id),health=signal?.state||'Unchecked';
  const review=freshness61(x.reviewed,now),saved=!!checks['save.'+x.id],done=!!checks['read.'+x.id];
  const attention=signal?.archived||!['Reachable','Unchecked'].includes(health)||review!=='Reviewed';
  const free=['Free','Free reading','Public repository'].includes(x.cost);
  const reasons=[x.track===focus?'Your path':'',saved?'Saved':'',free?'Free access label':'',x.task?'Practice task':'',x.direct?'Publisher page checked':''].filter(Boolean);
  const score=(x.track===focus?5:0)+(saved?2:0)+(free?2:0)+(x.task?1:0)+(x.direct?2:0)+(review==='Reviewed'?2:0)-(attention?7:0)-(done?5:0);
  const quality=Number(review==='Reviewed')+Number(!!x.task)+Number(!!x.direct)+Number(!!x.learn);
  return {...x,review,signal,health,saved,done,attention,free,reasons,score,quality}
 }).filter(x=>{
  if(filter.kind&&filter.kind!==x.kind&&filter.kind!==x.type||filter.permission&&filter.permission!==x.rights)return false;
  if(filter.view==='Saved'&&!x.saved||filter.view==='Free'&&!x.free||filter.view==='Review'&&!x.attention||filter.view==='Featured'&&!x.direct)return false;
  if(filter.view==='Suggested'&&(x.attention||x.done||!x.task))return false;
  if(filter.health&&filter.health!==x.health)return false;
  const hay=[x.title,x.track,x.provider,x.url,x.task,x.topic,x.type,x.kind,x.learn].join(' ').toLowerCase();
  return terms.every(t=>hay.includes(t))
 }).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title))
}

const filter61={view:'Suggested'};
let report61=undefined,limit61=12;
export function discovery61({s,R,focus,now,esc,tag,btn,ext,save,download}){
 const core=new Map(R.map(x=>[x.id,x]));
 const records=directory61.map(x=>({...core.get(x.id),...x}));
 if(report61===undefined){
  report61=null;
  if(snapshot61)try{report61=import61(JSON.stringify(snapshot61),records,now)}catch{report61=null}
 }
 const results=()=>rank61(records,s.checks,focus,now,report61,filter61);
 const select=(name,title,options)=>`<label>${title}<select data-dir="${name}"><option value="">All</option>${options.map(v=>`<option ${filter61[name]===v?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`;
 const views=['Suggested','All','Free','Featured','Saved','Review'];
 function view(){
  const report=report61;
  return `<section class="d61">
  <div class="d61lead"><div><small>WHITE WOLF / RESOURCE INTELLIGENCE</small><h2>Discover your next study task</h2>
  <p>Ranked for ${esc(focus)} using your progress, source reviews and practice tasks.</p></div>
  <div class="d61counts">${[['Destinations',records.length],['Domains',new Set(records.map(x=>new URL(x.url).hostname)).size],['Saved',records.filter(x=>s.checks['save.'+x.id]).length]].map(([label,n])=>`<div><b>${n}</b><small>${label}</small></div>`).join('')}</div></div>
  <div class="actions">${views.map(v=>btn('dirView:'+v,v,'btn chip '+(filter61.view===v?'selected':''))).join('')}</div>
  <div class="d61filters"><label>Search<input id="dirQ" type="search" value="${esc(filter61.q||'')}" placeholder="DNS, Harvard, SC-900…"></label>
  ${select('kind','Format',[...new Set(records.map(x=>x.kind))].sort())}
  ${select('permission','Reuse',['Link only','CC0','CC BY-SA'])}
  ${select('health','Link status',['Unchecked',...health61])}</div>
  <details class="card"><summary>Review centre · ${report?report.checks.size+' checks from '+esc(report.date):'Load a metadata report'}</summary>
  <p>A daily check samples one seventh of the register. Reports replace the prior session report. Use the JSON report from the Resource review workflow or run python3 tools/discover.py locally. Imports last until reload. They cannot change permissions or edit your library.</p>
  <label>Review report <input id="dirImport" type="file" accept=".json"></label>
  ${report?`<p>${report.pending.length} candidates · ${report.duplicates} repeats ignored · ${report.failures} discovery sources unavailable · ${freshness61(report.date,now)==='Review due'?'Old report. Refresh before relying on it.':'Check publisher terms before adding resources.'}</p>
  ${report.pending.map(x=>`<p>${ext(x.url,x.title)} · ${esc(new URL(x.url).hostname)} · unreviewed</p>`).join('')}${btn('dirDrop','Clear report','link')}`:''}
  <p>Exported selections contain your chosen links. Keep sensitive interests private.</p><p>Checked dates are editorial records. After 90 days a review is due. HTTP status is separate. Missing means 404 or 410. Unavailable may be temporary. Repository licence hints never grant download permission.</p>
  </details>
  <div class="between wrap"><span role="status" id="dirCount"></span><div class="actions">${btn('dirClear','Reset','link')+btn('dirExport','Export selection','link')}</div></div>
  <div id="dirRows"></div></section>`
 }
 function fill(){
  const rows=results();
  document.querySelector('#dirCount').textContent=rows.length+(rows.length===1?' match · ':' matches · ')+rows.filter(x=>x.attention).length+' need review';
  document.querySelector('#dirRows').innerHTML=rows.slice(0,limit61).map(x=>`<article class="d61item">
   <div class="d61body"><small>${esc(x.provider)} · ${esc(x.kind)} · ${esc(x.cost)}</small>
   <h3>${ext(x.url,x.title)}</h3>
   <p>${esc(x.task||x.learn||'Review the original source and record one relevant finding.')}</p>
   <div class="actions">${tag(x.rights)+tag(x.review)+(x.signal?tag(x.health):'')+(x.done?tag('Completed'):'')}</div>
   <details><summary>Evidence and ranking</summary>
   <p>${esc(x.url)}</p><p>Record completeness · ${x.quality}/4. One point each for a recent review, study task, publisher-page check in this edition and original lesson annotation. This measures documentation only.</p><p>Reviewed ${esc(x.reviewed||'date unknown')} · ${esc(x.status||'Directory listing only. Confirm availability with the publisher.')}</p>
   <p>${esc(x.license||'Link only. No copying rights assumed.')} ${x.signal?esc([x.signal.license?'Repository hint '+x.signal.license:'',x.signal.pushed?'Last push '+x.signal.pushed:'',x.signal.archived?'Archived':''].filter(Boolean).join(' · ')):''}</p>
   <p>${esc(x.reasons.join(' · ')||'Keyword match')}. Completed and overdue items rank lower. Link checks do not evaluate teaching quality.</p></details></div>
   <div class="actions">${btn('dirSave:'+x.id,x.saved?'Unsave':'Save',x.saved?'btn selected':'btn',(x.saved?'Unsave ':'Save ')+x.title)}${core.has(x.id)?btn('res:'+x.id,'Study','link'):''}</div>
   </article>`).join('')+(rows.length>limit61?btn('dirMore','Show more'):'')||'<p>No matches. Try All or clear the filters.</p>'
 }
 return {view,fill,results,filter(t){if(t.id==='dirQ')filter61.q=t.value;else filter61[t.dataset.dir]=t.value;limit61=12;fill()},
 load(text){report61=import61(text,records,now);filter61.view='All';limit61=12},
 action(act,a){
  if(act==='dirSave'){const k='save.'+a;s.checks[k]=!s.checks[k];save()}
  if(act==='dirClear'){for(const k of Object.keys(filter61))delete filter61[k];filter61.view='All'}
  if(act==='dirDrop')report61=null;
  if(act==='dirView')filter61.view=a;
  if(act==='dirExport')return download('resource-list-'+now+'.json',JSON.stringify(results().map(({title,url,kind,cost,rights,reviewed,health})=>({title,url,kind,cost,rights,reviewed,health})),null,2));
  limit61=act==='dirMore'?limit61+12:act==='dirSave'?limit61:12
 }}
}
