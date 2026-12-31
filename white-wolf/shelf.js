import {approved62} from './approved.js';

const policy62={
 'CC0-1.0':'Public domain dedication. Check third-party marks separately.',
 'CC-BY-SA-4.0':'Credit the authors, link the licence and identify changes. Adaptations must preserve ShareAlike terms.',
 'CC-BY-4.0':'Give credit, link the licence and identify changes. Embedded external works are excluded.',
 MIT:'Keep the copyright and permission notice with copies or substantial portions.',
 'Apache-2.0':'Retain applicable notices and the licence. Mark changed files. Check NOTICE requirements.'
};
const fileURL62=(s,f)=>'https://github.com/'+s.repo+'/blob/'+s.commit+'/'+f.path;
const label62=f=>f.path.split('/').at(-1).replace(/\.md$/,'').replaceAll('_',' ');
const total62=rows=>[...new Map(rows.flatMap(s=>s.files.map(f=>[f.sha256,f.bytes]))).values()].reduce((a,b)=>a+b,0);
export async function verified62(value){
 if(value?.format!=='wolf-docs-1'||!value.texts||typeof value.texts!=='object')throw Error('Invalid pack');
 const texts={};
 for(const s of approved62.sources)for(const f of s.files){
  const str=value.texts[f.sha256];
  if(typeof str!=='string')throw Error('Missing file');
  const b=new TextEncoder().encode(str);
  if(b.length!==f.bytes)throw Error('Changed size');
  const h=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
  if(h!==f.sha256)throw Error('File mismatch');
  texts[h]=str;
 }
 if(Object.keys(value.texts).length!==Object.keys(texts).length)throw Error('Unexpected data');
 // Never trust imported names, links, permissions or instructions.
 return {format:'wolf-docs-1',lock:approved62,texts}
}
export function report62(value){
 if(value?.format!=='wolf-status-1'||!Array.isArray(value.repositories)||value.repositories.length>5||typeof value.at!=='string'||!Number.isFinite(Date.parse(value.at)))throw Error();
 const map=new Map();
 for(const row of value.repositories){
  const s=approved62.sources.find(v=>v.id===row.id);
  if(!s||s.commit!==row.commit||map.has(row.id)||!['Unknown','Review update','Archived','Current'].includes(row.status))throw Error();
  if(row.status==='Current'&&row.head!==s.commit)throw Error();
  map.set(row.id,{status:row.status,head:/^[0-9a-f]{40}$/.test(row.head)?row.head:'',release:String(row.release||'Unknown').slice(0,70),pushed:/^\d{4}-\d\d-\d\d$/.test(row.pushed)?row.pushed:''})
 }
 return {at:new Date(value.at).toISOString().slice(0,10),map}
}
export function ranking62(s,signals,focus){
 const r=signals?.map.get(s.id);
 const path={network:[0,1,2,6,7],kev:[1,5],secure:[0,2,5,6],training:[3,4],handbook:[3,4]};
 const fit=path[s.id].includes(focus);
 const depth=s.files.length>2;
 const score=40+(fit?30:0)+(depth?15:0)+(r?.status==='Current'?15:0)-(r?.status==='Archived'?35:0);
 return {score,reason:['Reviewed file set',fit?'priority path':'',depth?'multiple guides':'',r?.status==='Current'?'current revision':'',r?.status==='Archived'?'archived':''].filter(Boolean).join(' · ')}
}
export function bundle62(rows,pack){
 return rows.map(s=>[s.topic,s.author+' · '+s.license,'Original files presented as plain text. Linked works are excluded.',
   ...s.files.map(f=>fileURL62(s,f)+'\nSHA-256 '+f.sha256+'\n\n'+pack.texts[f.sha256])].join('\n\n')).join('\n\n====================\n\n')
}
let pack62=null,signals62=null,reading62='',msg62='',mode62='All',loading62=false;
export function shelf62({s,esc,tag,btn,ext,download,save,refresh}){
 const rows=approved62.sources.map(x=>({...x,...ranking62(x,signals62,s.focus)})).sort((a,b)=>b.score-a.score||a.repo.localeCompare(b.repo));
 const selected=rows.filter(x=>s.checks['shelf.'+x.id]);
 const cap=Number(s.evidence['shelf.limit'])||256;
 const picked=total62(selected);
 function note(message){
  msg62=message;refresh()
 }
 async function load(file){
  if(loading62)return;
  loading62=true;
  try{
   let value;
   if(file){
    if(file.size>500000)throw Error();
    value=JSON.parse(await file.text())
   }else{
    const embedded=document.querySelector('#shelf-data');
    if(embedded)value=JSON.parse(embedded.textContent);
    else{
     const res=await fetch('./data/reading-pack.json',{signal:AbortSignal.timeout(12000)});
     if(!res.ok)throw Error();
     value=await res.json()
    }
   }
   if(value.format==='wolf-status-1'){
    signals62=report62(value);
    msg62=signals62.map.size?'Status report loaded. It cannot change the approved revisions.':'Local seed report · no remote maintenance checks.'
   }else{
    pack62=await verified62(value);
    msg62='All 12 file hashes verified against the Academy manifest.'
   }
  }catch{
   msg62=globalThis.crypto?.subtle?'Could not verify this pack or report. Any earlier verified copy is unchanged.':'Open the offline file directly or use HTTPS or localhost for integrity checks.'
  }finally{loading62=false;refresh()}
 }
 function action(cmd,id){
  if(cmd==='ghVerify')return load();
  if(cmd==='ghMode'){mode62=id;return refresh()}
  if(cmd==='ghSelect'){
   const item=rows.find(x=>x.id===id);
   if(!item)return;
   const key='shelf.'+id;
   if(!s.checks[key]&&total62([...selected,item])>cap*1024)return note('Selection would exceed the limit. Increase the budget or remove a source.');
   s.checks[key]=!s.checks[key];save();return note('')
  }
  if(cmd==='ghRead'){reading62=reading62===id?'':id;return refresh()}
  if(cmd==='ghClear'){signals62=null;return note('Status report removed.')}
  if(cmd==='ghExport'){
   if(!pack62||!selected.length||picked>cap*1024)return note('Verify the pack and select sources within budget first.');
   download('white-wolf-readings.txt',bundle62(selected,pack62),'text/plain;charset=utf-8');
   const entry=new Date().toISOString().slice(0,16)+' UTC · '+selected.map(x=>x.id).join(', ')+' · '+picked+' bytes';
   s.evidence['shelf.history']=[entry,...(s.evidence['shelf.history']||'').split('\n').filter(Boolean)].slice(0,12).join('\n');
   save();return note('Export requested. Check your browser downloads.')
  }
  if(cmd==='ghPack'&&pack62)return download('reading-pack.json',JSON.stringify(pack62));
  if(cmd==='ghManifest')return download('github-allowlist.json',JSON.stringify(approved62,null,2));
 }
 function change(t){
  if(t.id==='shelfFile'&&t.files?.[0])return load(t.files[0]);
  if(t.id==='shelfLimit'){
   if(picked>Number(t.value)*1024)return note('Remove a source before reducing the budget.');
   s.evidence['shelf.limit']=t.value;save();note('')
  }
 }
 function source(x){
  const r=signals62?.map.get(x.id),added=selected.some(y=>y.id===x.id);
  const files=x.files.map((f,i)=>{
   const key=x.id+'-'+i,open=reading62===key;
   return `<div class="g62file"><div class="between wrap"><b>${i?esc(label62(f)):'Licence text'}</b>
   <div class="actions">${ext(fileURL62(x,f),'GitHub ↗')}${pack62?btn('ghRead:'+key,open?'Close':'Read','btn', (open?'Close ':'Read ')+x.id+' '+label62(f)):''}</div></div>
   ${open&&pack62?`<pre class="reading" tabindex="0">${esc(pack62.texts[f.sha256])}</pre>`:''}</div>`
  }).join('');
  return `<article class="card g62repo">
   <div class="between wrap"><small>${esc(x.repo)}</small>${tag('Study fit '+x.score+'/100')}</div>
   <h2>${esc(x.topic)}</h2><small>${esc(x.reason)}</small>
   <p>${esc(x.goal)}</p>
   <div class="actions">${tag(x.license)+tag(r?.status||'Remote status unknown')+tag((total62([x])/1024).toFixed(1)+' KiB')}</div>
   <p>${esc(policy62[x.license])}</p>
   <div class="actions">${btn('ghSelect:'+x.id,added?'Remove from export':'Add to export',added?'btn selected':'btn', (added?'Remove ':'Add ')+x.topic)}
   ${ext('https://github.com/'+x.repo+'/tree/'+x.commit,'Revision '+x.commit.slice(0,9))}</div>
   <details><summary>Maintenance and attribution</summary><p>${esc(x.author)} · reviewed ${approved62.reviewed}</p>
   <p>${r?'Report '+signals62.at+' · latest release '+esc(r.release)+' · pushed '+esc(r.pushed||'unknown')+' · upstream '+esc(r.head.slice(0,12)||'unknown'):'Load sync-report.json for maintenance and release signals.'}</p>
   <p>Original text only. External images, linked resources, software and paid services are excluded.</p>
   ${x.files.map(f=>`<small>${esc(f.path)} · ${f.bytes} bytes<br>SHA-256 ${f.sha256}</small>`).join('<br>')}</details>${files}</article>`
 }
 function view(){
  const visible=rows.filter(x=>mode62==='All'||mode62==='Selected'&&selected.includes(x)||mode62==='CC0'&&x.license==='CC0-1.0'||mode62==='Conditions'&&x.license!=='CC0-1.0');
  return `<section class="d61 g62">
   <div class="d61lead"><div><small>GITHUB / READING PACK</small><h2>Build your offline reading list</h2>
   <p>Verify the included files, then choose repositories to read or export. Each selection includes its licence.</p>
   <div class="actions">${btn('ghVerify',pack62?'Recheck files':'Verify and open','primary')+btn('ghManifest','Manifest','link')}</div></div>
   <div class="d61counts"><div><b>5</b><small>Repositories</small></div><div><b>7</b><small>Readings</small></div><div><b>144 KiB</b><small>With licences</small></div></div></div>
   <div role="status">${esc(msg62|| (loading62?'Checking files…':'Pinned snapshot · no automatic code execution'))}</div>
   <div class="card"><div class="between wrap"><h2>Export basket · ${selected.length} of 5</h2><label>Source budget <select id="shelfLimit">${[16,32,64,128,256,512].map(n=>`<option value="${n}" ${cap===n?'selected':''}>${n} KiB</option>`).join('')}</select></label></div>
   <progress max="${cap*1024}" value="${picked}" aria-label="Selected source bytes"></progress>
   <p>${(picked/1024).toFixed(1)} of ${cap} KiB · ${selected.map(x=>esc(x.topic)).join(' · ')||'No sources selected'}</p>
   <div class="actions">${btn('ghExport','Export selected text')+(pack62?btn('ghPack','Save full recovery pack','link'):'')}</div>
   <small>Budget covers unique source bytes. Attribution headings and the separate full recovery pack are outside this limit.</small></div>
   <details class="card"><summary>Sync, history and recovery</summary>
   <p>Run npm run docs:sync in the source folder. Import sync-report.json for status or reading-pack.json to restore this approved edition. Reports and verified texts stay in this session. The browser never installs repositories.</p>
   <label>Import pack or report <input type="file" id="shelfFile" accept=".json"></label>
   ${signals62?btn('ghClear','Clear report','link'):''}
   <h3>Recent export requests</h3><pre class="reading">${esc(s.evidence['shelf.history']||'No requests yet.')}</pre>
   <p>Study fit gives 40 points for the reviewed set, 30 for matching your path, 15 for multiple guides and 15 for a current upstream revision. An archived repository loses 35 points. Scores guide study choices and do not establish quality or legal clearance.</p></details>
   <div class="actions">${['All','Selected','CC0','Conditions'].map(m=>btn('ghMode:'+m,m==='Conditions'?'Commercial use with conditions':m,'btn chip '+(mode62===m?'selected':''))).join('')}</div>
   <small>Check the full licence for your intended use. Course hosting, certificates or model compute may cost extra.</small>
   <div class="g62list">${visible.map(source).join('')||'<p>Select a repository under All.</p>'}</div></section>`
 }
 return {view,action,change}
}
