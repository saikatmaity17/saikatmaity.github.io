import {weeks} from './plan.js';
import {runner57} from './runner57.js';
const topics57=[29,30,28,31,26,27,24,6,18,36,2,3,8,16,21];
const jobs57=['Research','Tutor','Defence','Reviewer'];
const model57=x=>typeof x==='string'&&/^[\w][\w.\/:-]{0,95}$/.test(x)&&!/^hf_/i.test(x);
const rates57=x=>Array.isArray(x)&&x.length===2&&x.every(v=>v===null||Number.isFinite(v)&&v>=0&&v<=100000);
export function sources57(i){
 if(!topics57.includes(i))throw Error();
 const w=weeks[i];
 return {E1:w.idea,E2:w.advanced,E3:w.example,E4:w.failure,E5:w.research}
}
export function parse57(data){
 const {lesson,rows,rates,at}=data,src=sources57(lesson);
 if(data.version!==57||!rates57(rates)||typeof at!=='string'||!Number.isFinite(Date.parse(at))||!Array.isArray(rows)||!rows.length||rows.length>16)throw Error();
 return {version:57,lesson,rates,at:new Date(at).toISOString(),rows:rows.map(row=>{
  const {job,route,model,status,ms,tokens,ref,quote,text}=row;
  if(!jobs57.includes(job)||!['hf','ollama'].includes(route)||!model57(model)||!Number.isSafeInteger(ms)||ms<0||
   typeof status!=='string'||!/^(matched|invalid|network|unsupported|oversize|token|http-\d{3})$/.test(status)||
   !(tokens===null||Array.isArray(tokens)&&tokens.length===2&&tokens.every(n=>Number.isInteger(n)&&n>=0&&n<=1e7)))throw Error();
  const clean={job,route,model,status,ms,tokens};
  if(status==='matched'){
   if(typeof ref!=='string'||!Object.hasOwn(src,ref)||typeof quote!=='string'||quote.trim().length<12||!src[ref].includes(quote)||typeof text!=='string'||!text.trim()||text.length>1200)throw Error();
   Object.assign(clean,{ref,quote,text})
  }
  return clean
 })}
}
export function usage57({rates,rows}){
 let tokens=0,cost=0,partial=false,missing=false;
 for(const r of rows){
  if(r.tokens)tokens+=r.tokens[0]+r.tokens[1];else partial=true;
  if(r.route==='hf'){
   if(!r.tokens||rates.includes(null))missing=true;
   else cost+=(rates[0]*r.tokens[0]+rates[1]*r.tokens[1])/1e6
  }
 }
 return {tokens,partial,cost:missing?null:cost}
}
export function script57(config){
 return runner57.replace('CONFIG = None',()=> 'CONFIG = json.loads('+JSON.stringify(JSON.stringify(config))+')')
}
let last57=null,example57=false;
export function center57({s,R,esc,card,btn,ext,tag,save,redraw,toast,download}){
 const mem=s.evidence,get=(k,d)=>mem['center.'+k]??d;
 const id=topics57.find(i=>String(i)===get('lesson','29'))??29,w=weeks[id],src=sources57(id);
 const route=['ollama','hf','fallback'].includes(get('route'))?get('route'):'ollama';
 const local=get('local','qwen3:8b'),cloud=get('cloud','Qwen/Qwen3-32B');
 const jobs=jobs57.filter((j,i)=>get(j,'yes')==='yes');
 const rates=['input','output'].map(k=>get(k,'').trim()===''?null:Number(get(k)));
 const routes=route==='ollama'?[['ollama',local]]:route==='hf'?[['hf',cloud]]:[['hf',cloud],['ollama',local]];
 const config={lesson:id,excerpts:src,jobs,routes,rates};
 const op=(a,l,c)=>btn('center:'+a,l,c);
 const sel=(key,items,value)=>`<select data-center="${key}">${items.map(([k,v])=>`<option value="${k}" ${k===value?'selected':''}>${esc(v)}</option>`).join('')}</select>`;
 const field=(k,label,v,number=false)=>`<label>${label}<input data-center="${k}" ${number?'type="number" min="0" step="any" placeholder="Unknown"':'maxlength="96" autocomplete="off"'} value="${esc(v)}"></label>`;
 const links=i=>weeks[i].ids.map(id=>R.find(r=>r.id===id)).filter(Boolean).map(r=>ext(r.url,r.title+' ↗')).join(' · ');
 const saved=topics57.filter(i=>get('pin'+i)==='yes');
 function results(){
  if(example57){
   const draft=[w.research,w.idea+' '+w.q,w.failure,'Which detail in this example would change the conclusion? '+w.example];
   return card('Guided example · offline',`<p>Academy extracts for ${esc(w.title)} · No model requests</p>${jobs.map(j=>`<div class="aRow"><b>${j}</b><p>${esc(draft[jobs57.indexOf(j)])}</p></div>`).join('')}<details><summary>Check the recall answer</summary>${esc(w.a)}</details>`)
  }
  if(!last57)return card('Connection history','<p>No report loaded. Run the companion to see attempts live in your terminal. Import its JSON here to inspect the last run.</p>');
  const r=last57,u=usage57(r);
  return card('Last imported run',`<p>${esc(weeks[r.lesson].title)} · ${esc(r.at)} · Self-reported snapshot</p>
  <div class="aGrid">${['ollama','hf'].map(k=>{const x=r.rows.filter(y=>y.route===k).at(-1);return `<div class="aRow"><b>${k==='hf'?'Hugging Face':'Ollama'}</b><p>${x?esc(x.status)+' · '+x.ms+' ms':'Unused'}</p></div>`}).join('')}</div>
  <p>${u.tokens} reported tokens ${u.partial?'(partial)':''} · HF estimate ${u.cost===null?'unavailable':'$'+u.cost.toFixed(6)} · ${r.rows.length} attempts</p>
  <small>Estimates use your configured USD rates. Missing usage or pricing leaves cloud cost unknown. Quote matches only confirm wording. Check the reasoning yourself.</small>
  ${r.rows.map(x=>`<div class="aRow"><b>${x.job}</b> ${tag(x.status)}<small>${esc(x.model)} · ${x.route} · ${x.ms} ms · ${x.tokens?x.tokens.join(' in / ')+' out':'Usage unknown'}</small>${x.text?`<p>${esc(x.text)}</p><details><summary>${x.ref} · Inspect evidence</summary><blockquote>${esc(x.quote)}</blockquote>${esc(sources57(r.lesson)[x.ref])}</details>`:''}</div>`).join('')}
  <p>${links(r.lesson)}</p>`,op('clear','Clear report'))
 }
 function view(){
  return `<div class="stack a57">
  <div class="aBanner"><small>WHITE WOLF &nbsp; / &nbsp; AGENT WORKSPACE</small><h2>${esc(w.title)}</h2><p>${esc(w.research)}</p>
  <div class="actions">${op('example','Run guided example','primary')}${op('pin',saved.includes(id)?'Unpin lesson':'Pin lesson')}${btn('week:'+id,'Open lesson')}</div></div>
  <div class="aGrid"><div class="stack">
  ${card('01 &nbsp; Choose knowledge',`<label>Lesson library${sel('lesson',topics57.map(i=>[i,weeks[i].title]),id)}</label>
  <div class="actions">${saved.map(i=>op('pick'+i,esc(weeks[i].title),'line')).join('')}</div>
  <details><summary>Inspect five retrieved excerpts</summary>${Object.entries(src).map(([k,v])=>`<p><b>${k}</b> · ${esc(v)}</p>`).join('')}</details><p>Further reading · ${links(id)}</p>`)}
  ${card('02 &nbsp; Assign agents',`<small>Enabled roles run in order. Each receives the five excerpts and earlier accepted drafts. No tools, file access or publishing rights.</small>
  ${jobs57.map((j,i)=>`<label class="aJob"><input type="checkbox" data-center="${j}" ${jobs.includes(j)?'checked':''}><span><b>${j}</b><small>${['Design a controlled comparison','Teach with an example and recall question','Explain a defensive check and its limits','Challenge unsupported conclusions'][i]}</small></span></label>`).join('')}`)}
  </div><div class="stack">
  ${card('03 &nbsp; Connect models',`<label>Route${sel('route',[['ollama','Ollama only'],['hf','Hugging Face only'],['fallback','Hugging Face → Ollama']],route)}</label>
  ${route!=='hf'?field('local','Installed Ollama tag',local):''}
  ${route!=='ollama'?field('cloud','Hugging Face model ID',cloud)+`<div class="aGrid">${field('input','USD / 1M input',get('input',''),true)}${field('output','USD / 1M output',get('output',''),true)}</div><p>Set HF_TOKEN in your terminal only. Cloud runs send lesson excerpts and drafts to the provider and may incur charges.</p>`:''}
  <small>One retry on transient errors per route. Fallback can send the next role’s earlier drafts back to Hugging Face. Use installed local weights and disable Ollama cloud for private work.</small>
  <div class="actions">${op('download','Download Python runner','primary')}</div>
  <p>Preview with Python 3.10+ in a fresh folder. Add the flags below to run.</p>
  <code>python3 wolf_center.py --run${route==='ollama'?'':' --allow-cloud'}</code>
  <p>Open the wolf-status HTML file as the runner starts for live connection updates. Import the resulting wolf-agents JSON below. Changes require a fresh download.</p>
  <label>Import run log<input type="file" accept=".json" data-center="report"></label><small>Reports stay in this tab until cleared or refreshed. Preferences and pinned lessons stay in your Academy backup.</small>`)}
  </div></div><div id="result57">${results()}</div></div>`
 }
 function command(a){
  if(a==='download'||a==='example'){
   if(!jobs.length)return toast('Choose at least one agent');
   if(a==='download'){
    if(!routes.every(([,m])=>model57(m))||!rates57(rates))return toast('Check model IDs and rates');
    return download('wolf_center.py',script57(config),'text/plain')
   }
   example57=true
  }
  if(a==='clear'){last57=null;example57=false}
  if(a==='pin')mem['center.pin'+id]=saved.includes(id)?'no':'yes';
  if(a.startsWith('pick'))mem['center.lesson']=a.slice(4);
  save();redraw();if(a==='example')document.querySelector('#result57').scrollIntoView()
 }
 async function change(t){
  const k=t.dataset.center;
  if(k==='report'){
   const f=t.files[0];if(!f)return;
   try{if(f.size>131072)throw Error();const r=parse57(JSON.parse(await f.text()));if(!t.isConnected)return;last57=r;example57=false;redraw();document.querySelector('#result57').scrollIntoView()}
   catch{t.value='';toast('Invalid log or unmatched citation')}return
  }
  if(['cloud','local'].includes(k)&&!model57(t.value)){t.value=k==='local'?local:cloud;toast('Model unchanged. Use a model name only');return}
  mem['center.'+k]=t.type==='checkbox'?(t.checked?'yes':'no'):t.value;
  save();if(!['cloud','local','input','output'].includes(k))redraw()
 }
 return {view,command,change}
}
