import {tenant69} from './tenant.js';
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
 const solo=!!globalThis.document?.getElementById?.('academy-data');
 let guide='';
 const network=approved62.sources.find(x=>x.id==='network');
 async function verify(value){
  const result=await verified62(value);
  guide=result.texts[network.files.find(f=>f.path.endsWith('Network_Segmentation_Cheat_Sheet.md')).sha256];pack=true;
 }
 let snapshot=null,loading=false,error=false,pack=false;
 function device(){
  try{const k='wolf.health.'+crypto.randomUUID();localStorage.setItem(k,'1');const ok=localStorage.getItem(k)==='1';localStorage.removeItem(k);return ok?'Writable':'Unavailable'}catch{return 'Unavailable'}
 }
 if(!solo)try{snapshot=check71(JSON.parse(localStorage.getItem(key)))}catch{}
 const accept=value=>{
  const p=check71(value);
  if(p.checked>todayUTC()||p.release>p.checked||snapshot&&p.release<snapshot.release)throw Error('Older snapshot');
  snapshot=p;try{localStorage.setItem(key,JSON.stringify(p))}catch{}
 };
 async function update(force=false){
  if(loading)return;
  loading=true;error=false;onChange();
  try{
   pack=false;guide='';
   if(solo){
    await verify(JSON.parse(document.getElementById('shelf-data').textContent));return;
   }
   try{await verify(JSON.parse(await get71('./data/reading-pack.json',500000)))}catch{}
   try{
    const bundled=check71(JSON.parse(await get71('./data/pulse.json',60000)));
    if(!snapshot||bundled.checked>snapshot.checked)accept(bundled);
   }catch{}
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
  const stale=error||!p||p.checked!==todayUTC();
  const label=solo?'Standalone':loading?'Checking…':stale?'Stale or unavailable':'Checked today';
  const count=approved62.sources.reduce((n,x)=>n+x.files.length,0);
  const alerts=(p?.rows||[]).slice(0,full?35:3).map(x=>`<a href="https://www.cve.org/CVERecord?id=${x.id}" target="_blank" rel="noopener noreferrer"><small>${x.date} · ${x.id}</small>${esc(x.title)} ↗</a>`).join('');
  const repos=approved62.sources.map((s,i)=>{
   const h=p?.heads[i];
   return `<a href="https://github.com/${s.repo}/${h&&h!==s.commit?'compare/'+s.commit+'...'+h:'tree/'+s.commit}" target="_blank" rel="noopener noreferrer"><span>${s.repo} ↗</span><small>${s.license} · ${!h?'Unchecked':h===s.commit?'Current':'Review changes'}</small></a>`;
  }).join('');
  return `<section class="card pulse71"><div class="between"><div><div class="eyebrow">${esc(tenant69.brand)} · 8.0 RC2</div><h2>${full?'Platform health':'Service status'}</h2></div>${loading?'Checking…':btn('refresh71',solo?'Verify pack':'Check now')}</div>
  <div class="health732" aria-live="polite"><div><small>Daily feed</small><strong>${label}</strong></div><div><small>Device storage</small><strong>${device()}</strong></div><div><small>Reading pack</small><strong>${pack?count+' hashes verified':loading?'Checking…':'Unverified'}</strong></div><div><small>Repository checks</small><strong>${p?.heads.filter(Boolean).length||0} / ${approved62.sources.length}</strong></div></div>
  <div class="actions">${go(37,'Network study')}${go(4,'Community review')}${go(41,'Account and tutor')}</div>
  <p role="status">${solo?'Live checks are disabled in the standalone edition. ':error?'Refresh failed. Showing saved information. ':''}${solo?'':p?'CISA release '+p.release+' · Checked '+p.checked+' UTC':'No current feed available.'}</p>
  <div class="grid71"><div><h3>Known exploited vulnerabilities</h3><div class="links71">${alerts}</div>${full?'':go(19,'See all alerts')}</div>
  <div><h3>GitHub reading pack</h3><p>${pack?count+' files verified against approved hashes.':'Local file verification pending or unavailable.'}</p><div class="links71">${repos}</div>${go(4,'Browse study resources')}</div></div>
  <small>${solo?'Manual offline verification.':'Checks daily when opened.'} Only reviewed revisions enter the pack. External services can see your IP address.</small></section>`;
 }
 return {update,view,guide:()=>guide||(loading?'Checking files. Try again shortly.':'Copy unavailable. Verify the pack in Platform health.'),latest:()=>snapshot?.rows[0]};
}

// Recommendations contain only a source identifier and an original study prompt.
// Imported decisions are ignored. The receiving reviewer controls the shortlist.
export function community732({s,btn,esc,save,redraw,download}){
 const sources=approved62.sources;
 const key=i=>'community732.'+sources[i].id;
 const read=i=>{
  try{
   const v=JSON.parse(s.evidence[key(i)]);
   if(typeof v.prompt==='string'&&v.prompt.length<=240&&['Pending','Approved','Declined','Withdrawn'].includes(v.state))return v;
  }catch{}
 };
 function view(){
  const rows=sources.map((x,i)=>({x,i,v:read(i)})).filter(r=>r.v);
  const approved=rows.filter(r=>r.v.state==='Approved');
  return `<details class="card review732" id="community732"><summary>Community review · ${rows.filter(r=>r.v.state==='Pending').length} pending</summary>
  <p>Exchange a learning prompt for a reviewed GitHub source. Decisions stay with your profile. No public post or automatic download.</p>
  <label>Source<select id="source732">${sources.map((x,i)=>'<option value="'+i+'">'+esc(x.repo)+'</option>').join('')}</select></label>
  <label>Study question<textarea id="prompt732" maxlength="240" placeholder="What could a learner investigate? Omit personal details."></textarea></label>
  <div class="actions">${btn('review732:submit','Add for review','primary')}${btn('review732:sample','Use network example')}</div>
  <label>Receive a submission · paste JSON<textarea id="incoming732" maxlength="1500"></textarea></label>
  ${btn('review732:import','Import for review')}
  <p role="status" id="msg732"></p>
  <h3>My shortlist · ${approved.length}</h3>${approved.map(({x,v})=>'<p><a target="_blank" rel="noopener noreferrer" href="https://github.com/'+x.repo+'/tree/'+x.commit+'">'+esc(x.repo)+' ↗</a> · '+esc(v.prompt)+'</p>').join('')}
  ${rows.map(({x,i,v})=>`<article><h3>${esc(x.topic)} · ${v.state}</h3><p>${esc(v.prompt)}</p>
  <small>${esc(x.author)} · ${x.license} · ${esc(v.at)} UTC</small>
  <p><a href="https://github.com/${x.repo}/tree/${x.commit}" target="_blank" rel="noopener noreferrer">Source ↗</a> · <a href="https://github.com/${x.repo}/blob/${x.commit}/${x.files[0].path}" target="_blank" rel="noopener noreferrer">Licence ↗</a> · ${x.commit.slice(0,10)}</p>
  ${v.state==='Pending'?'<label><input type="checkbox" id="rights732-'+i+'"> I checked this revision, attribution, licence and learning value.</label>':''}
  <div class="actions">${(v.state==='Pending'?['Approve','Decline','Export','Withdraw']:v.state==='Approved'?['Export','Withdraw']:['Reopen']).map(a=>btn('review732:'+a+','+i,a)).join('')}</div></article>`).join('')}</details>`;
 }
 function action(arg){
  const el=id=>document.getElementById(id),say=t=>el('msg732').textContent=t;
  const [op,id]=arg.split(',');
  let i=Number(id),next;
  if(op==='sample'){
   el('source732').value=String(sources.findIndex(x=>x.id==='network'));
   el('prompt732').value='How does a missing role affect legitimate access in the policy simulator?';return;
  }
  if(op==='import'||op==='submit'){
   let prompt=el('prompt732').value.trim();i=Number(el('source732').value);
   if(op==='import')try{
    const x=JSON.parse(el('incoming732').value);
    i=sources.findIndex(v=>v.repo===x.repo&&v.commit===x.commit);
    if(i<0||x.format!=='wolf-suggestion-1'||typeof x.prompt!=='string')throw Error();
    prompt=x.prompt.trim();
   }catch{return say('Use a White Wolf suggestion with a listed repository and matching revision.')}
   if(!sources[i]||prompt.length<12||prompt.length>240)return say('Write a question of 12 to 240 characters.');
   if(read(i)&&!confirm('Replace the previous recommendation for this source and reset its review?'))return;
   next={prompt,state:'Pending'};
  }else{
   if(!sources[i])return;
   const v=read(i),x=sources[i];
   if(!v)return;
   if(op==='Export'&&['Approved','Pending'].includes(v.state))return download('suggestion-'+x.id+'.json',JSON.stringify({format:'wolf-suggestion-1',repo:x.repo,commit:x.commit,prompt:v.prompt},null,2));
   if(op==='Approve'&&!el('rights732-'+i)?.checked)return say('Review the source and tick the licence confirmation first.');
   const state=({Pending:{Approve:'Approved',Decline:'Declined',Withdraw:'Withdrawn'},Approved:{Withdraw:'Withdrawn'},Declined:{Reopen:'Pending'},Withdrawn:{Reopen:'Pending'}})[v.state][op];
   if(!state)return;
   next={prompt:v.prompt,state};
  }
  s.evidence[key(i)]=JSON.stringify({...next,at:new Date().toISOString().slice(0,10)});
  const ok=save();redraw();el('community732').open=true;
  say(ok===false?'Storage unavailable. Export your progress.':sources[i].repo+' · '+next.state);
 }
 return {view,action};
}
