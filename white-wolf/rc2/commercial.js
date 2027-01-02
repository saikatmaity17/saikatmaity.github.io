import {approved62} from './approved.js';
import {tenant69} from './tenant.js';

export const editions75=['Community','Professional','Institutional'];
export const colors75={Ocean:['#53d9fa','#006c8e'],Mint:['#61e9bb','#006444'],Amber:['#ffc76a','#824800']};
export function customer75(v){
 const {brand,domain='',edition='Community',theme='Ocean',support='',seats=1}=v;
 if(typeof brand!=='string'||!/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,29}$/u.test(brand)||brand!==brand.trim())throw Error('Enter a name of 1–30 characters starting with a letter or number.');
 if(typeof domain!=='string'||domain&&(domain.length>253||!/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(domain)))throw Error('Use a bare domain such as learn.example.org.');
 if(typeof support!=='string'||support&&(support.length>120||!/^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(support)))throw Error('Check the public support email.');
 if(!editions75.includes(edition)||!Object.hasOwn(colors75,theme)||typeof theme!=='string')throw Error('Unknown edition or theme.');
 if(!Number.isInteger(seats)||seats<1||seats>10000||edition!=='Institutional'&&seats!==1)throw Error('Use one seat for individual editions or 1–10,000 for Institutional.');
 return {brand,domain:domain.toLowerCase(),edition,theme,support,seats};
}
export function billing75(old,event,config){
 const current=old||{state:'Inactive',period:0};
 const state=({Inactive:{approve:'Active',decline:'Declined'},Declined:{approve:'Active',decline:'Declined'},Active:{cancel:'Ending',renew:'Active',fail:'Past due'},Ending:{resume:'Active',end:'Expired'},'Past due':{retry:'Active',end:'Expired'},Expired:{approve:'Active',decline:'Declined'}})[current.state]?.[event];
 if(!state)throw Error('Invalid subscription transition.');
 const start=event==='approve'||event==='decline';
 if(start&&config.edition==='Community')throw Error('Community requires no subscription. Select and save a different edition to run a test.');
 return {state,period:start?Number(event==='approve'):current.period+Number(['renew','retry'].includes(event)),contract:start?customer75(config):current.contract};
}
export function commercial75({esc,btn,go,download,refresh}){
 const key='wolf.75.'+location.pathname,base=customer75(tenant69);
 let cfg=base,sub=null,rights={},counts=null,tab='Setup',message='',stored=true;
 const local=()=>({cfg,sub,rights,counts});
 try{
  const v=JSON.parse(localStorage.getItem(key));
  if(v){
   cfg=customer75(v.cfg);
   if(v.sub&&['Active','Ending','Past due','Expired','Declined'].includes(v.sub.state)&&Number.isSafeInteger(v.sub.period))sub={state:v.sub.state,period:v.sub.period,contract:customer75(v.sub.contract)};
   for(const x of approved62.sources)if(v.rights?.[x.commit]===true)rights[x.commit]=true;
   if(Array.isArray(v.counts)&&v.counts.length===44&&v.counts.every(n=>Number.isSafeInteger(n)&&n>=0))counts=v.counts;
  }
 }catch{stored=false}
 function save(){
  try{localStorage.setItem(key,JSON.stringify(local()));stored=true}catch{stored=false}
 }
 function visit(i){if(counts&&Number.isInteger(i)&&i>=0&&i<44){counts[i]++;save()}}
 const op=(k,l,c='btn')=>btn('biz:'+k,l,c);
 const select=(id,title,opts,v)=>`<label>${title}<select id="biz${id}">${opts.map(x=>'<option '+(x===v?'selected':'')+'>'+x+'</option>').join('')}</select></label>`;
 const field=(id,title,v,hint='')=>`<label>${title}<input id="biz${id}" value="${esc(v)}" placeholder="${hint}" autocomplete="off"></label>`;
 const summary=()=>({version:'8.0 RC2',edition:base.edition,mode:'Test only',online:navigator.onLine,storage:stored?'Available':'Check storage',worker:!!navigator.serviceWorker?.controller,domain:!base.domain?'Unconfigured':base.domain===location.hostname?'Matched':'Different host',views:counts?.reduce((a,b)=>a+b,0)??'Off'});
 const ledger=()=>approved62.sources.map(x=>({repository:x.repo,revision:x.commit,author:x.author,license:x.license,files:x.files.map(f=>f.path),status:rights[x.commit]?'Reviewed by operator':'Pending',source:'https://github.com/'+x.repo+'/tree/'+x.commit}));
 function setup(){
  return `<div class="bizgrid"><section class="card"><h2>Customer configuration</h2><p>Use sample details. Save to preview, then export a file for an independent build.</p>
  ${field('brand','Academy name',cfg.brand)}${field('domain','Custom domain',cfg.domain,'learn.example.org')}${field('support','Public support email',cfg.support,'help@example.org')}
  <div class="bizpair">${select('edition','Edition',editions75,cfg.edition)}${select('theme','Accent',Object.keys(colors75),cfg.theme)}</div>
  ${field('seats','Seats · individual editions use 1',cfg.seats)}
  <div class="actions">${op('save','Save preview','primary')}${op('export','Export saved configuration')}</div></section>
  <div class="stack"><section class="card"><h2>Saved preview</h2><div class="bizpreview" style="--tone:${colors75[cfg.theme][0]}"><small>${cfg.edition} · ${cfg.seats} seat${cfg.seats===1?'':'s'}</small><h2>${esc(cfg.brand)}</h2><p>${esc(cfg.domain||'Hosting domain')}</p><small>${esc(cfg.support||'Support address pending')}</small></div>
  <p>Community includes independent study. Professional adds a sample individual subscription. Institutional models a seat allocation and Campus rollout. These are deployment presets. Learning stays available in every edition.</p></section>
  <section class="card"><h2>Launch checklist</h2><ol><li>Review content rights and credits.</li><li>Save customer.json beside package.json in a separate source copy.</li><li>Run <code>npm run customer</code> with Node 24. Serve the build folder on a separate origin.</li><li>Configure DNS and HTTPS at the host. Check the domain in Operations.</li></ol>${op('Rights','Review sources')}${go(42,'Campus')}</section></div></div>`;
 }
 function billing(){
  const state=sub?.state||'Inactive';
  const actions={Active:[['renew','Renew'],['fail','Fail renewal'],['cancel','Cancel at period end']],Ending:[['resume','Resume'],['end','End period']],'Past due':[['retry','Retry successfully'],['end','Expire']]}[state]||[['approve','Simulate approval'],['decline','Simulate decline']];
  const c=sub?.contract||cfg;
  return `<div class="bizgrid"><section class="card"><h2>Subscription simulator</h2><p>No payment details, charges or external calls. New checkouts use the saved preview.</p><h3>${esc(cfg.brand)} · ${cfg.edition}</h3><div class="actions">${actions.map(([k,l])=>op('bill,'+k,l)).join('')}</div>${op('Setup','Change preview','link')}</section>
  <section class="card"><h2>Test licence</h2><h3>${state}</h3><p>${esc(c.brand)} · ${c.edition} · ${c.seats} seats</p><p>Period ${sub?.period||0} · ${['Active','Ending'].includes(state)?'Test access enabled':'No test access'}</p><small>These records are editable browser data. They grant no paid access or redistribution rights.</small><div class="actions">${sub?op('licence','Download test record'):''}${op('clear','Clear simulation')}</div></section></div>`;
 }
 function sources(){
  const list=ledger();
  return `<section class="card"><h2>Reading pack · ${list.filter(x=>x.status!=='Pending').length} / ${list.length} reviewed</h2><p>Review the pinned text and licence before distributing copies. The checklist covers the GitHub reading pack only. Keep all notices and check third-party assets separately.</p>${op('ledger','Export rights register')}${go(4,'Reading library')}
  ${list.map((x,i)=>`<article><small>${x.license} · ${x.status}</small><h3><a href="${x.source}" target="_blank" rel="noopener noreferrer">${esc(x.repository)} ↗</a></h3><p>${esc(x.author)} · ${x.revision.slice(0,12)} · ${x.files.length} files</p><div class="actions"><a href="https://github.com/${x.repository}/blob/${x.revision}/${x.files[0]}" target="_blank" rel="noopener noreferrer">Read licence ↗</a>${op('review,'+i,x.status==='Pending'?'Mark reviewed':'Reopen review')}</div></article>`).join('')}</section>`;
 }
 function operations(){
  const info=summary();
  return `<div class="bizgrid"><section class="card"><h2>Deployment checks</h2>${Object.entries(info).map(([k,v])=>'<p class="bizrow"><span>'+esc(k)+'</span><b>'+esc(v)+'</b></p>').join('')}${go(19,'Platform health')}</section>
  <section class="card"><h2>Support and usage</h2><p>${esc(base.support||'Support email has not been configured.')}</p><p>Download a diagnostic summary for manual sharing. It excludes notes, accounts and customer configuration.</p>${op('support','Export diagnostics')}
  <p>Optional navigation counts stay on this browser across users. Disabling clears them.</p>${op('usage',counts?'Disable and clear counts':'Enable local counts')}
  ${counts?'<p>Study planner '+counts[34]+' · Campus '+counts[42]+' · Resources '+counts[4]+'</p>':''}</section></div>`;
 }
 function view(){
  const tabs={Setup:setup,Billing:billing,Rights:sources,Operations:operations};
  return `<div class="stack biz75"><section class="card bizhead"><small>COMMERCIAL EDITION · 8.0 RC2</small><h2>Deployment studio</h2><p>Test workspace · Saved on this browser only. Changes here never modify the live site.</p><div class="actions">${Object.keys(tabs).map(k=>op(k,k,k===tab?'primary':'btn')).join('')}</div><div role="status" id="bizStatus">${esc(message)}${stored?'':' Storage unavailable or invalid. Export your work.'}</div></section>${tabs[tab]()}</div>`;
 }
 function action(arg){
  const [key,id]=arg.split(','),get=k=>document.getElementById('biz'+k).value.trim();
  const copy=(file,obj)=>download(file,JSON.stringify(obj,null,2));
  try{
   message='';
   if(['Setup','Billing','Rights','Operations'].includes(key))tab=key;
   else if(key==='save'){
    cfg=customer75({brand:get('brand'),domain:get('domain'),support:get('support'),edition:get('edition'),theme:get('theme'),seats:Number(get('seats'))});
    message='Preview updated. Export to use in a separate build.';
   }else if(key==='export')return copy('customer.json',cfg);
   else if(key==='bill')sub=billing75(sub,id,cfg);
   else if(key==='clear'){if(!confirm('Clear the local test subscription?'))return;sub=null}
   else if(key==='review'){const k=approved62.sources[id].commit;rights[k]=!rights[k]}
   else if(key==='ledger')return copy('reading-rights.json',ledger());
   else if(key==='licence')return copy('test-licence.json',{simulation:true,...sub});
   else if(key==='usage')counts=counts?null:Array(44).fill(0);
   else if(key==='support')return copy('support-summary.json',summary());
   save();refresh();
  }catch(e){document.getElementById('bizStatus').textContent=e.message}
 }
 return {view,action,visit};
}
