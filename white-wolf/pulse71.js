import {approved62} from './approved.js';
import {verified62} from './shelf.js';
const raw71='https://raw.githubusercontent.com/';
const day71=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&new Date(v+'T00:00Z').toISOString().startsWith(v);
export function check71(p){
 if(!day71(p?.checked)||!day71(p.release)||!Array.isArray(p.rows)||!p.rows.length||p.rows.length>35||!Array.isArray(p.heads)||p.heads.length!==approved62.sources.length)throw Error('Invalid snapshot');
 const rows=p.rows.map(({id,title,date})=>{
  if(!/^CVE-\d{4}-\d{4,19}$/.test(id)||typeof title!=='string'||!title.trim()||title.length>400||!day71(date)||date>p.release)throw Error('Invalid record');
  return {id,title,date};
 });
 const heads=p.heads.map(v=>/^[0-9a-f]{40}$/.test(v)?v:'');
 return {checked:p.checked,release:p.release,rows,heads,verified:p.verified===true};
}
async function get71(url,limit=5000000){
 const res=await fetch(url,{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(12000)});
 if(!res.ok||Number(res.headers.get('content-length'))>limit)throw Error('Feed unavailable');
 const body=await res.text();if(body.length>limit)throw Error('Oversized feed');return body;
}
export function catalog71(data,heads,verified=false){
 if(!Array.isArray(data.vulnerabilities)||data.vulnerabilities.length!==data.count||data.count<1000)throw Error('Incomplete catalogue');
 const rows=data.vulnerabilities.map(v=>({id:v.cveID,title:v.vulnerabilityName,date:v.dateAdded})).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,35);
 return check71({checked:new Date().toISOString().slice(0,10),release:data.dateReleased.slice(0,10),rows,heads,verified});
}
export async function collect71(){
 const data=JSON.parse(await get71(raw71+'cisagov/kev-data/develop/known_exploited_vulnerabilities.json'));
 const heads=await Promise.all(approved62.sources.map(async s=>{
  try{return JSON.parse(await get71('https://api.github.com/repos/'+s.repo+'/commits?per_page=1',200000))[0].sha}catch{return ''}
 }));
 return catalog71(data,heads);
}
export async function syncDocs71(){
 const texts={};
 for(const s of approved62.sources)for(const f of s.files){
  texts[f.sha256]=await get71(raw71+s.repo+'/'+s.commit+'/'+f.path,f.bytes);
 }
 return verified62({format:'wolf-docs-1',texts});
}
export function pulsePanel71({esc,btn,go,onChange}){
 const key='wolf.pulse71',todayUTC=()=>new Date().toISOString().slice(0,10);
 let snapshot=null,loading=false,error=false,pack=false;
 try{snapshot=check71(JSON.parse(localStorage.getItem(key)))}catch{}
 const accept=value=>{
  const p=check71(value);
  if(snapshot&&p.release<snapshot.release)throw Error('Older snapshot');
  snapshot=p;try{localStorage.setItem(key,JSON.stringify(p))}catch{}
 };
 async function update(force=false){
  if(loading)return;
  loading=true;error=false;onChange();
  try{
   try{await verified62(JSON.parse(await get71('./data/reading-pack.json',500000)));pack=true}catch{}
   if(!snapshot)try{accept(JSON.parse(await get71('./data/pulse.json',60000)))}catch{}
   if(force||snapshot?.checked!==todayUTC()){
    const origin=location.origin==='https://saikatmaity17.github.io'&&location.pathname.startsWith('/saikatmaity.github.io/white-wolf/');
    if(origin&&!force)try{
     const daily=check71(JSON.parse(await get71(raw71+'saikatmaity17/saikatmaity.github.io/main/white-wolf/data/pulse.json',60000)));
     if(daily.checked===todayUTC())accept(daily)
    }catch{}
    if(force||snapshot?.checked!==todayUTC())accept(await collect71());
   }
  }catch{error=true}finally{loading=false;onChange()}
 }
 function view(full=false){
  const p=snapshot;
  const alerts=(p?.rows||[]).slice(0,full?35:3).map(x=>`<a href="https://www.cve.org/CVERecord?id=${x.id}" target="_blank" rel="noopener noreferrer"><small>${x.date} · ${x.id}</small>${esc(x.title)} ↗</a>`).join('');
  const repos=approved62.sources.map((s,i)=>{
   const h=p?.heads[i];
   return `<a href="https://github.com/${s.repo}/${h&&h!==s.commit?'compare/'+s.commit+'...'+h:'tree/'+s.commit}" target="_blank" rel="noopener noreferrer"><span>${s.repo} ↗</span><small>${s.license} · ${!h?'Unchecked':h===s.commit?'Current':'Review changes'}</small></a>`;
  }).join('');
  return `<section class="card pulse71"><div class="between"><div><div class="eyebrow">White Wolf · 7.3.1</div><h2>${full?'Security updates':'Service status'}</h2></div>${loading?'Checking…':btn('refresh71','Check now')}</div>
  <p role="status">${error?'Refresh failed. Showing saved information. ':''}${p?'CISA release '+p.release+' · Checked '+p.checked+' UTC':'No current feed available.'}</p>
  <div class="grid71"><div><h3>Known exploited vulnerabilities</h3><div class="links71">${alerts}</div>${full?'':go(19,'See all alerts')}</div>
  <div><h3>GitHub reading pack</h3><p>${pack?'12 files verified against approved hashes.':'Local file verification pending or unavailable.'}</p><div class="links71">${repos}</div>${go(4,'Browse study resources')}</div></div>
  <small>Checks daily when opened. Only reviewed revisions enter the pack. External services can see your IP address.</small></section>`;
 }
 return {update,view,latest:()=>snapshot?.rows[0]};
}
