import {compare72,review72} from './sync72.js';
import {tenant69} from './tenant.js';
import {fresh,validate} from './model.js';
import {today} from './plan.js';

export function checkpoint69(db,date=today()){
 const key='ww.academy.v6.daily';
 const previous=db.getItem('ww.academy.v6');
 if(!previous||db.getItem(key+'.date')===date)return;
 validate(JSON.parse(previous));
 // Rotate only validated local snapshots. Cloud drafts stay in memory.
 for(let i=2;i>0;i--){
  const old=key+(i===1?'':'.'+(i-1)),dest=key+'.'+i;
  if(db.getItem(old)&&db.getItem(old+'.date')){
   try{validate(JSON.parse(db.getItem(old)));db.setItem(dest,db.getItem(old));db.setItem(dest+'.date',db.getItem(old+'.date'))}catch{db.removeItem(dest);db.removeItem(dest+'.date')}
  }
 }
 db.setItem(key,previous);
 db.setItem(key+'.date',date);
}
// Capture and remove the recovery fragment before the main router runs.
// Never persist link credentials or use a recovery link as an Academy sign-in.
let mobileReset='',badLink=false;
if(typeof location!=='undefined'&&location.protocol==='https:'&&tenant69.endpoint){
 const fragment=new URLSearchParams(location.hash.slice(1));
 if(fragment.get('type')==='recovery'||fragment.has('error')){
  history.replaceState(null,'',location.pathname+'#account');
  if(!fragment.has('error')&&fragment.get('type')==='recovery')mobileReset=fragment.get('access_token')||'';
  badLink=!mobileReset;
 }
}
export function api69(config,send=fetch){
 const request=async(path,body,token,method='POST')=>{
  const headers={'Content-Type':'application/json',apikey:config.key};
  if(token)headers.Authorization='Bearer '+token;
  const res=await send(config.endpoint+path,{method,headers,body:JSON.stringify(body),cache:'no-store',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(18000)});
  if(!res.ok){
   const data=await res.json().catch(()=>null);
   throw Object.assign(Error(res.status===401?'expired':'request'),{status:res.status,code:data?.error_code||data?.code});
  }
  return res.status===204?null:res.json();
 };
 return {
  health:async()=>{
   const response=await send(config.endpoint+'/auth/v1/settings',{headers:{apikey:config.key},cache:'no-store',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(7000)});
   if(!response.ok)throw Error('Unavailable');
   const settings=await response.json();
   return settings.external?.email===true?'Email sign-in reachable':'Email sign-in unavailable';
  },
  recover:email=>request('/auth/v1/recover',{email}),
  enroll:token=>request('/auth/v1/factors',{factor_type:'totp',issuer:'White Wolf Academy'},token),
  challenge:(token,id)=>request('/auth/v1/factors/'+encodeURIComponent(id)+'/challenge',{},token),
  confirm:(token,id,challenge_id,code)=>request('/auth/v1/factors/'+encodeURIComponent(id)+'/verify',{challenge_id,code},token),
  identity:token=>request('/auth/v1/user',undefined,token,'GET'),
  verifyCode:(email,token,type)=>request('/auth/v1/verify',{email,token,type}),
  exchange:(auth_code,code_verifier)=>request('/auth/v1/token?grant_type=pkce',{auth_code,code_verifier}),
  password:(token,password)=>request('/auth/v1/user',{password},token,'PUT'),
  login:(email,password,register)=>request(register?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{email,password}),
  logout:token=>request('/auth/v1/logout?scope=local',{},token),
  renew:refresh_token=>request('/auth/v1/token?grant_type=refresh_token',{refresh_token}),
  tutor:(token,topic)=>request('/functions/v1/wolf-tutor',{topic},token),
  campus:(token,op)=>request('/rest/v1/rpc/campus74',{op},token),
  rpc:(token,operation,args={})=>request('/rest/v1/rpc/academy69',{...args,operation},token)
 };
}
export function account69({current,activate,refresh,offline,esc,btn,download,config=tenant69,api}){
 const exercises732={
  'Network segmentation':'A lab service allows every client in the lab zone. What happens if a visitor joins?\nCheck your answer · A zone alone cannot prove membership. Compare permitted visitors and denied members after adding a role check.',
  'Agent permissions':'A summary assistant needs to read a report. Which permissions are essential?\nCheck your answer · Scope read access to that report. Require separate approval for writes or sharing.',
  'Incident triage':'A login alert arrives during travel. What would help decide its priority?\nCheck your answer · Compare device history, authentication events and user confirmation. Record uncertainty.',
  'Cloud identity':'A temporary reviewer needs a single document. How would you limit access?\nCheck your answer · Grant a time-limited read role on that document and verify expiry.'
 };
 let chosen732='Network segmentation';
 let tip71='',review=null,base=null,health='Not checked';
 const enabled=!offline&&!!config.endpoint&&!!config.key;
 let session=null,remote=null,stats=null,busy=false,dirty=false,notice='',auto=false,timer,sequence=0,conflict=false;
 const service=enabled?(api||api69(config)):null;
 const slot='ww.reset.'+config.endpoint;
 let code='',resetToken='',emailHint='',link=mobileReset,manual=false,sentAt=0;
 mobileReset='';
 if(link)notice='Confirm your Academy email to continue. The password has not changed yet.';
 if(badLink)notice='Link expired or unavailable. Use Forgot password? to request a fresh email.';
 if(enabled&&typeof location!=='undefined'){
  const url=new URL(location.href);
  code=url.searchParams.get('code')||'';
  if(code||url.searchParams.has('error')||location.hash.startsWith('#error=')){
   history.replaceState(null,'',url.pathname+'#account');
   notice=code?'Select Continue reset to verify your email link.':'Link unavailable or expired. Request a new link using Forgot password.';
  }
 }
 let factor=null,verified=false;
 function requireCode(auth,purpose){
  const device=auth.user?.factors?.find(f=>f.status==='verified'&&f.factor_type==='totp');
  if(!device)return false;
  factor={auth,purpose,id:device.id};
  notice='Enter the current six-digit code from your authenticator app.';
  return true;
 }
 // A single coalesced snapshot per editing tab. Authentication stays in memory.
 let keep=false,slot731='',failed=false,retry=0,listed=[],restored=null;
 const online=()=>globalThis.navigator?.onLine!==false;
 const prefix=()=>session?.user?.id?'ww731.'+config.endpoint+'.'+session.user.id+'.':'';
 function removeSnapshot(item){
  if(!item||!prefix()||!item.key.startsWith(prefix()))return;
  try{if(localStorage.getItem(item.key)===item.value)localStorage.removeItem(item.key)}catch{}
 }
 function clearQueue(){
  if(slot731)try{localStorage.removeItem(slot731)}catch{}
  removeSnapshot(restored);restored=null;failed=false;retry=0;
 }
 function checkpoint(){
  if(!keep||!prefix()||!dirty)return;
  try{
   if(!slot731)slot731=prefix()+crypto.randomUUID();
   const value=JSON.stringify({at:Date.now(),revision:remote.revision,conflict,base,draft:current()});
   localStorage.setItem(slot731,value);
   if(localStorage.getItem(slot731)!==value)throw Error();
   failed=false;
  }catch{failed=true;notice='Device storage unavailable. Export before closing.'}
 }
 function pending(){
  listed=[];
  if(!prefix())return '';
  try{
   for(const key of Object.keys(localStorage)){
    if(!key.startsWith(prefix())||key===slot731||key===restored?.key)continue;
    const value=localStorage.getItem(key);
    try{
     const x=JSON.parse(value);
     if(!Number.isSafeInteger(x.revision)||x.revision<0)continue;
     listed.push({key,value,label:new Date(x.at).toISOString().slice(0,16).replace('T',' ')+' UTC · revision '+x.revision});
    }catch{}
   }
  }catch{return '<p>Browser storage unavailable.</p>'}
  return listed.length?'<section class="card"><h2>Device drafts</h2><p>Review before syncing. A draft may still be open in another tab.</p>'+listed.map((x,i)=>'<div class="actions">'+btn('acctResume:'+i,'Review '+esc(x.label))+btn('acctRemove:'+i,'Remove copy','link')+'</div>').join('')+'</section>':'';
 }
 function equivalent(a,b){
  const result=compare72(a,a,b);
  return result.theirs===0&&result.mine===0&&!result.conflicts.length;
 }
 const changed=()=>{
  if(!session)return;
  dirty=true;sequence++;notice=review?'Draft changed. Compare again.':'';review=null;
  const el=document.querySelector('#accountState69');
  checkpoint();if(el)el.textContent=(online()?'':'Offline · ')+status();
  schedule();
 };
 function schedule(){
  clearTimeout(timer);
  if(auto&&dirty&&!busy&&!conflict&&!review&&online())timer=setTimeout(()=>action('acctSync'),3000*2**retry);
 }
 async function rpc(op,args){
  if(session.expires_at*1000<Date.now()+30000){
   session=await service.renew(session.refresh_token);
  }
  return service.rpc(session.access_token,op,args);
 }
 async function activity(){
  stats=null;
  try{
   const counts=await rpc('overview');
   if(!['profiles','recent','backups'].every(k=>Number.isSafeInteger(counts?.[k])))throw Error();
   stats=counts;
   notice='Administrator access confirmed. Academy activity is up to date.';
  }catch{
   notice='Could not load Academy activity. Try Refresh counts or check account access.';
  }
 }
 function apply(result){
  if(!Number.isSafeInteger(result.revision)||result.revision<0||!Array.isArray(result.history))throw Error();
  const state=result.progress===null?fresh():validate(result.progress);
  base=JSON.parse(JSON.stringify(state));review=null;remote=result;dirty=false;conflict=false;activate(state);
 }
 const status=()=>failed?'Export now':review?'Reviewing':conflict?'Conflict':busy?'Working…':dirty?(keep?'Queued':'Unsynced'):'Saved';
 function signal(){
  const badge=document.getElementById('network731');
  if(badge)badge.textContent=online()?'Online':'Offline';
  const el=document.getElementById('accountState69');
  if(el)el.textContent=(online()?'':'Offline · ')+(session?status():'Local');
  schedule();
 }
 if(enabled&&typeof window!=='undefined'){
  window.addEventListener?.('online',signal);window.addEventListener?.('offline',signal);
 }
 function view(){
  const state=current();
  let slots='';
  try{if(!session)for(const i of [1,2]){
    const date=localStorage.getItem('ww.academy.v6.daily.'+i+'.date');
    if(date)slots+=btn('acctOlder:'+i,'Restore '+esc(date));
  }}catch{}
  let latest='';
  try{latest=localStorage.getItem('ww.academy.v6.daily.date')||''}catch{}
  const local=`<section class="card"><div class="eyebrow">On this device</div><h2>Local recovery</h2>
   <p>Before the first local edit each Dubai day, the app tries to keep up to three daily copies of your previous saved profile. Browser storage limits apply. Anyone using this browser profile may see it.</p>
   <div class="actions">${latest?btn('acctDaily','Restore '+esc(latest)):''}${slots}${btn('previous60','Restore pre-import copy')+btn('acctForget','Remove daily copies','link')}</div></section>`;
  const profile=`<section class="card"><div class="eyebrow">${session?'Cloud workspace':'Local workspace'}</div><h2>${esc(state.name||'Learner profile')}</h2>
   <div class="metrics69">${[[Object.values(state.checks).filter(Boolean).length,'Checked items'],[state.sessions.length,'Sessions'],[Object.keys(state.notes).length,'Journal days']].map(([n,l])=>`<div><b>${n}</b>${l}</div>`).join('')}</div>
   <label>Display name<input id="name69" maxlength="50" value="${esc(state.name)}"></label>
   <div class="actions">${btn('acctName','Save name')+btn('backup','Export private JSON')+btn('go:17','Progress & import','link')}</div>
   <small>Backups include your full profile, notes, research and lab evidence. Keep them private.</small></section>`;
  const connect=!enabled?`<section class="card"><h2>Local study enabled</h2><p>${offline?'The standalone HTML works offline. Open a configured hosted site for accounts.':'This site has no account provider configured. The source package includes a database migration and deployment guide.'}</p><p>Your work stays in this browser unless exported. No account is required.</p></section>`:
   `<section class="card"><div class="eyebrow">Hosted workspace</div><h2>Sign in to White Wolf</h2><p>Use your Academy email and password. Administrators see Academy activity after signing in.</p>
   <label>Email<input id="email69" value="${esc(emailHint)}" type="email" autocomplete="username" maxlength="254" required></label>
   <label>Password<input id="secret69" type="password" autocomplete="current-password" maxlength="256" required></label>
   <div class="actions">${btn('acctLogin','Sign in','primary')+btn('acctSignup','Create account')+btn('acctForgot','Forgot password?')+btn('acctManual','Enter email code','link')}</div>
   <p>Sign-in opens a separate profile. Your local copy remains on this device. New accounts may require email confirmation. Reloading clears this tab’s sign-in. Use a private browser profile on shared computers.</p></section>`;
  const recovery=manual||link||code||resetToken?`<section class="card"><h2>Reset Academy password</h2>
   <p>${resetToken?'Step 2 of 2 · Choose a new password.':manual?'Step 1 of 2 · Enter the newest numeric code. If your email contains a link instead, open that link. Never share your code.':'Step 1 of 2 · Confirm your recovery email.'}</p>
   ${link||manual?'<label>Academy email<input type="email" id="confirmEmail72" autocomplete="email" required value="'+esc(emailHint)+'"></label>'+(manual?'<label>Email code<input id="otp72" inputmode="numeric" autocomplete="one-time-code" maxlength="20" required spellcheck="false"></label>':'')+btn('acctIdentify','Verify email','primary'):code?btn('acctVerify','Continue reset','primary'):'<label>New password (12 or more characters)<input id="new72" type="password" autocomplete="new-password" maxlength="256"></label><label>Confirm password<input id="confirm72" type="password" autocomplete="new-password" maxlength="256"></label>'+btn('acctUpdate','Save password','primary')}
   <div class="actions">${manual?btn('acctResend','Resend recovery email'):''}${btn('acctCancelReset','Cancel reset')}</div></section>`:'';
  const verify=factor?`<section class="card"><h2>${factor.secret?'Pair your authenticator':'Two-step verification'}</h2>
   ${factor.secret?`<p>In your authenticator app, add a time-based account for ${esc(emailHint)}. Enter this private setup key. Keep a secure backup before verifying. Never share this key.</p><label>Private setup key<input readonly value="${esc(factor.secret)}"></label>`:''}
   <label>Authenticator code<input id="totp72" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="9" required></label>
   <div class="actions">${btn('acctConfirm','Verify code','primary')+btn('acctStop','Cancel')}</div></section>`:'';
  const signed=session?`<section class="card"><div class="eyebrow">${remote.admin?'Administrator':'Learner'} · Revision ${remote.revision}</div>
   <h2>${esc(session.user.email)}</h2><strong>${status()}</strong>
   <p>Sync sends the full learning profile, including notes and imported data. Local browser progress remains separate and returns after sign-out. Reloading ends sign-in. Enable device drafts before going offline or export changes before closing.</p>
   <div class="actions">${btn('acctCompare72','Compare versions',conflict?'primary':'btn')+btn('acctSync','Sync now',conflict?'btn':'primary')+btn('acctPull','Load latest')+btn('acctAuto',auto?'Disable automatic sync':'Enable automatic sync')+btn('acctLocal','Copy local progress')+btn('acctLogout','Sign out')}</div>
   ${prefix()?btn('acctKeep',keep?'Turn off device drafts':'Enable device drafts'):''}
   <p>${keep?'On this private device, unsynced edits are stored as readable browser data. Sign in again to review them.':'Device drafts are off. Unsynced edits live only in this tab.'}</p>
   ${failed?'<strong role="alert">Storage failed. Export before closing.</strong>':''}
   <p>${auto?'Automatic sync is on for this tab.':'Manual sync is active. Save before leaving.'}</p>
   <details><summary>Privacy and deletion</summary><p>Remove the cloud profile and its recovery history. The login and a revision marker remain. Contact the site operator for account deletion.</p>${btn('acctErase','Erase cloud progress')}</details></section>`:'';
  const history=session?`<section class="card"><h2>Recovery history</h2>
   <p>The last five replaced cloud revisions are retained. Restoring loads a draft and pauses automatic sync. Inspect the draft before syncing.</p>
   ${remote.history.length?remote.history.map(h=>btn('acctRecover:'+h.revision,'Revision '+Number(h.revision)+' · '+esc(String(h.edited).slice(0,16)),'line')).join(''):'<small>No prior cloud versions.</small>'}</section>`:'';
  const tutor=`<section class="card"><h2>Study tutor</h2><p>Practice locally with a prepared exercise. Signed-in learners can also request a Hugging Face exercise if enabled. Only the selected topic is submitted for inference.</p>
  <label>Study topic<select id="topic71">${Object.keys(exercises732).map(k=>'<option '+(k===chosen732?'selected':'')+'>'+k+'</option>').join('')}</select></label>
  <div class="actions">${btn('acctPractice','Practice offline')}${session?btn('acctTutor','Generate a recall exercise'):''}</div>${tip71?'<p role="status" style="white-space:pre-wrap">'+esc(tip71)+'</p>':''}</section>`;
  const admin=remote?.admin?`<section class="card"><div class="eyebrow">Administrator</div><h2>Academy activity</h2>
   ${verified?'<p>Authenticator verified for this session.</p>':btn('acctPair','Set up authenticator','primary')}
   <p>Aggregate counts only. Recent means a profile saved in the past seven days.</p>
   ${stats?`<div class="metrics69"><div><b>${Number(stats.profiles)}</b>Profiles</div><div><b>${Number(stats.recent)}</b>Recent saves</div><div><b>${Number(stats.backups)}</b>Recovery copies</div></div>`:''}${btn('acctStats','Refresh counts')}</section>`:'';
  return `<div class="stack a69"><section class="card"><div class="between"><h2>${esc(config.brand)}</h2><small>${esc(config.domain||'Independent edition')}</small></div>
   <div class="eyebrow" id="network731" role="status">${offline?"Standalone":online()?"Online":"Offline"}</div><div class="health72"><div><small>Storage</small><b>${session?'Cloud + draft':'This browser'}</b></div><div><small>Sync</small><b>${session?status():'Local only'}</b></div>
   <div><small>Account</small><b id="access72">${session?(remote.admin?'Administrator':'Learner'):enabled?esc(health):'Offline edition'}</b></div>${enabled?btn('acctHealth72',session?'Check account access':'Check email service'):''}</div>
   <p role="status" id="message69">${esc(notice||(session?'Use Sync now to save draft changes.':enabled?'Signed out. Select Sign in below to open your cloud profile.':'Progress is stored in this browser.'))}</p></section>
   ${verify}${session&&!factor?pending():""}${review72(review,esc,btn)}${factor?"":admin}<div class="coachPair">${factor?'':session?signed:(recovery||connect)}${profile}</div>${session?history:local}${tutor}</div>`;
 }
 async function action(act,arg){
  if(busy||factor&&!['acctStop','acctConfirm'].includes(act))return;
  let phase='';busy=true;notice='';const start=sequence;
  const entry=id=>document.getElementById(id);
  const warn=()=>!dirty||confirm('Discard the unsynced draft? Export it first if needed.');
  const progress=entry('message69');if(progress)progress.textContent='Working…';
  try{
   if(act==='acctPractice'){
    chosen732=entry('topic71').value;
    tip71='Local exercise · '+chosen732+'\n'+exercises732[chosen732];
   }else if(act==='acctPair'&&session&&remote.admin&&!verified){
    phase='pair';
    if(dirty||review){notice='Sync or finish reviewing your draft before pairing.';return}
    const info=await service.enroll(session.access_token);
    if(!info.id||!info.totp?.secret)throw Error();
    factor={auth:session,purpose:'pair',id:info.id,secret:info.totp.secret};
    notice='Add the key privately, then enter the current code. Keep this tab open.';
   }else if(act==='acctStop'&&factor){
    if(!session)service.logout(factor.auth.access_token).catch(()=>{});
    factor=null;notice='Verification cancelled.';
   }else if(act==='acctConfirm'&&factor){
    phase='factor';
    const digits=entry('totp72').value.replace(/\s/g,'');
    if(!/^[0-9]{6}$/.test(digits)){notice='Enter six digits.';return}
    const {auth,id,purpose}=factor;
    const ch=await service.challenge(auth.access_token,id);
    const next=await service.confirm(auth.access_token,id,ch.id,digits);
    if(!next.access_token||!next.refresh_token)throw Error();
    next.user=next.user||auth.user;
    next.expires_at=next.expires_at||Date.now()/1000+next.expires_in;
    factor=null;
    if(purpose==='reset'){
     resetToken=next.access_token;notice='Authenticator verified. Choose a new password.';return;
    }
    phase='profile';
    if(purpose==='login')apply(await service.rpc(next.access_token,'pull'));
    session=next;verified=true;notice='Authenticator verified.';
    if(remote.admin)await activity();
   }else if(enabled&&!session&&(act==='acctForgot'||act==='acctResend'&&manual)){
    const mail=entry(act==='acctForgot'?'email69':'confirmEmail72');
    if(!mail?.reportValidity()){notice='Enter your Academy email first.';return}
    emailHint=mail.value.trim().toLowerCase();
    const wait=Math.ceil((sentAt+60000-Date.now())/1000);
    if(wait>0){notice='Wait '+wait+' seconds before another request. Check your inbox and spam folder.';return}
    if(!online()){notice='Reconnect to request a recovery email.';return}
    phase='reset';
    await service.recover(emailHint);
    sentAt=Date.now();manual=true;
    notice='If this account is eligible, check your inbox and spam folder. Use the code or link in the latest message.';
   }else if(enabled&&!session&&act==='acctManual'){
    emailHint=entry('email69').value.trim();manual=true;
    notice='Only use this if the reset email contains a numeric code. If it has a link, open the link instead.';
   }else if(enabled&&!session&&act==='acctIdentify'&&(link||manual)){
    phase='identify';
    const field=entry('confirmEmail72');
    if(!field.reportValidity()){notice='Enter your Academy email.';return}
    emailHint=field.value.trim().toLowerCase();
    let identity;
    if(link)identity=await service.identity(link);
    else{
     const token=entry('otp72').value.replace(/[\s-]/g,'');
     if(!/^[0-9]{6,10}$/.test(token)){notice='Enter the numeric code from your reset email.';return}
     const result=await service.verifyCode(emailHint,token,'recovery');
     if(!result?.access_token||result.user?.email?.toLowerCase()!==emailHint){
      if(result?.access_token)service.logout(result.access_token).catch(()=>{});
      notice='Verification did not match. Request a new email.';return
     }
     identity=result.user;link=result.access_token;
    }
    if(!link||identity?.email?.toLowerCase()!==emailHint){notice='The email does not match this recovery request.';return}
    const auth={access_token:link,user:identity};
    link='';manual=false;
    if(requireCode(auth,'reset'))return;
    resetToken=auth.access_token;
    notice='Email verified. Enter a different password and select Save password.';
   }else if(enabled&&!session&&act==='acctVerify'&&code){
    phase='verify';
    const verifier=localStorage.getItem(slot);
    if(!verifier){code='';notice='This older link was tied to another browser. Use Forgot password? for a new mobile link.';return}
    const auth=await service.exchange(code,verifier);
    if(!auth?.access_token||!auth.user?.email)throw Error();
    code='';emailHint=auth.user.email;if(requireCode(auth,'reset'))return;resetToken=auth.access_token;
    if(localStorage.getItem(slot)===verifier)localStorage.removeItem(slot);
    notice='Choose a new Academy password for '+emailHint+'.';
   }else if(enabled&&!session&&act==='acctUpdate'&&resetToken){
    phase='password';
    const value=entry('new72').value;
    if(value.length<12||value!==entry('confirm72').value){notice='Enter the same new password twice, using at least 12 characters.';return}
    const updated=await service.password(resetToken,value);
    if(!updated?.email||updated.email.toLowerCase()!==emailHint.toLowerCase())throw Error();
    const done=resetToken;resetToken='';
    service.logout(done).catch(()=>{});
    notice='Password updated. Sign in with your new Academy password.';
   }else if(!session&&act==='acctCancelReset'){
    if(resetToken||link)service.logout(resetToken||link).catch(()=>{});
    manual=false;link=code=resetToken='';notice='Reset cancelled.';
   }else if(act==='acctHealth72'&&enabled){
    if(session){
     const access=await rpc('pull');
     if(typeof access?.admin!=='boolean')throw Error();
     // Only update permissions. Keep the draft and its original revision for conflict detection.
     remote.admin=access.admin;stats=null;
     if(remote.admin)await activity();
     else notice='Signed in as a learner. Administrator access is not assigned to this account.';
     return;
    }
    try{
     health=await service.health();
     notice=health==='Email sign-in reachable'?'Email service is available. You are signed out. Select Sign in below to open your account.':'Email sign-in is disabled. Contact the site operator.';
    }
    catch{health='Unreachable';notice='Check the connection and try again. Your progress has not changed.'}
   }else if(act==='acctCompare72'&&session){
    auto=false;review=null;
    const result=await rpc('pull');
    if(start!==sequence){notice='Draft changed during comparison. Compare again.';return}
    if(result.progress===null&&result.revision>0){
     conflict=true;notice='Cloud data was erased. Export this tab, then load the latest revision.';return
    }
    if(!Number.isSafeInteger(result.revision)||result.revision<remote.revision||!Array.isArray(result.history))throw Error();
    const saved=result.progress===null?fresh():validate(result.progress);
    review={revision:result.revision,plan:compare72(base,current(),saved),result,saved,start};
    notice='Comparison ready. Nothing has been changed.';
   }else if(act==='acctCancel72'){
    review=null;notice='Draft kept. Automatic sync is paused.';
   }else if(act==='acctExport72'&&session&&review){
    download('white-wolf-revision-'+review.revision+'.json',JSON.stringify(review.saved));
   }else if(act==='acctApply72'&&session&&review){
    if(review.start!==sequence){review=null;notice='Compare again before applying.';return}
    const choices=review.plan.conflicts.map((_,i)=>document.querySelector('input[name="pick72-'+i+'"]:checked')?.value);
    if(choices.some(x=>!x)){notice='Choose a version for every conflict.';return}
    const combined=review.plan.resolve(choices);
    if(!confirm('Replace this tab’s draft with the reviewed changes? No cloud data will be written yet.'))return;
    remote=review.result;base=review.saved;review=null;conflict=false;auto=false;
    activate(combined);changed();notice='Combined draft ready. Select Sync now to save it.';
   }else if(act==='acctTutor'&&session){
    tip71='';
    const topic=chosen732=entry('topic71').value;
    try{
     if(!online())throw Error();
    if(session.expires_at*1000<Date.now()+30000)session=await service.renew(session.refresh_token);
     const result=await service.tutor(session.access_token,topic);
     if(typeof result?.answer!=='string'||!result.answer.trim())throw Error();
     tip71=result.answer.slice(0,3000);notice='Generated study aid. Verify the explanation against your course materials.';
    }catch{notice='AI tutor unavailable. Showing a local exercise.';tip71='Local exercise · '+topic+'\n'+exercises732[topic]}
   }else if(act==='acctOlder'&&!session&&['1','2'].includes(arg)){
    const copy=validate(JSON.parse(localStorage.getItem('ww.academy.v6.daily.'+arg)));
    if(confirm('Replace this local profile with the selected recovery copy?'))activate(copy,true);
   }else if(act==='acctName'){
    const before=current().name;
    current().name=entry('name69').value.trim().slice(0,50);
    if(!refresh(true))current().name=before;
    else notice=session?'Name updated in draft.':'Name saved locally.';
   }else if(act==='acctDaily'&&!session){
    const data=localStorage.getItem('ww.academy.v6.daily');
    if(!data){notice='No daily copy is available yet.';return}
    activate(validate(JSON.parse(data)),true);
   }else if(act==='acctForget'&&!session){
    if(confirm('Remove all daily recovery copies on this device?')){
     for(const i of [1,2])for(const tail of ['','.date'])localStorage.removeItem('ww.academy.v6.daily.'+i+tail);
     localStorage.removeItem('ww.academy.v6.daily');localStorage.removeItem('ww.academy.v6.daily.date');notice='Daily copy removed.';
    }
   }else if(enabled&&!session&&['acctLogin','acctSignup'].includes(act)){
    const mail=entry('email69'),pass=entry('secret69');
    emailHint=mail.value.trim();
    if(!mail.reportValidity()||!pass.reportValidity()){notice="Enter a valid email and password.";return}
    if(act==='acctSignup'&&pass.value.length<12){notice='Choose at least 12 characters for a new account.';return}
    const secret=pass.value;pass.value='';
    phase=act==='acctSignup'?'signup':'login';
    const auth=await service.login(emailHint,secret,act==='acctSignup');
    if(!auth.access_token){notice='Check your email for confirmation. Already registered? Use Sign in or Forgot password.';return}
    if(requireCode(auth,'login'))return;
    phase='profile';
    let result;
    try{result=await service.rpc(auth.access_token,'pull')}
    catch(e){service.logout(auth.access_token).catch(()=>{});throw e}
    if(entry('email69')!==mail){await service.logout(auth.access_token);return}
    apply(result);session=auth;health='Not checked';
    notice='Cloud profile loaded. Signed in as a learner. Local progress is still on this device.';
    if(remote.admin)await activity();
   }else if(session){
    if(review&&['acctAuto','acctSync','acctErase','acctRecover','acctLocal'].includes(act)){
     notice='Apply or cancel the open comparison first.';return
    }
    if(act==='acctKeep'&&prefix()){
     if(keep){
      if(dirty&&!confirm('Delete the current device checkpoint? Unsynced edits will remain only in this tab.'))return;
      if(slot731)try{localStorage.removeItem(slot731)}catch{notice='Storage unavailable.';return}
      keep=false;failed=false;
     }else if(confirm('Private device only. Keep readable copies of this account’s unsynced notes and progress in browser storage? Other people with device access could read them.')){
      keep=true;checkpoint();
     }
    }else if(act==='acctResume'||act==='acctRemove'){
     const item=listed[Number(arg)];
     if(!item||!prefix()||!item.key.startsWith(prefix())||localStorage.getItem(item.key)!==item.value){notice='Draft changed. Review the latest list.';return}
     if(act==='acctRemove'){
      if(confirm('Remove this browser copy permanently?'))removeSnapshot(item);
      return;
     }
     if(dirty||review){notice='Finish your current draft first.';return}
     const x=JSON.parse(item.value),draft=validate(x.draft),original=validate(x.base);
     if(equivalent(draft,current())){notice='This draft already matches the loaded profile. Remove the copy if no longer needed.';return}
     if(!confirm('Load this draft in this tab? Automatic sync will pause. Enable device drafts separately to keep further edits when closing. The original stays until sync or discard.'))return;
     auto=false;restored=item;base=original;conflict=!!x.conflict||x.revision!==remote.revision;
     activate(draft);changed();notice=conflict?'Newer revision detected. Compare versions before syncing.':'Draft restored. Review and select Sync now.';
    }else if(act==='acctSync'){
     if(!online()){notice=keep&&!failed?'Queued on device. Reconnect to sync.':'Offline. Enable device drafts or export before leaving.';return}
     if(conflict){notice='Compare versions before syncing.';return}
     if(!dirty){notice='No draft changes. Use Load latest to check another device.';return}
     const payload=validate(JSON.parse(JSON.stringify(current())));
     const result=await rpc('push',{expected:remote.revision,payload});
     if(result.conflict&&result.revision===remote.revision+1){
      const latest=await rpc('pull');
      if(latest.revision===result.revision&&latest.progress&&equivalent(validate(latest.progress),payload)){
       base=payload;remote=latest;dirty=start!==sequence;if(dirty)checkpoint();else clearQueue();
       notice='Previous save confirmed.';return;
      }
     }
     if(result.conflict){auto=false;conflict=true;notice='Newer revision on another device. Select Compare versions to review both copies.';return}
     if(result.revision!==remote.revision+1)throw Error('revision');
     const saved=await rpc('pull');
     if(saved.revision!==result.revision||!saved.progress||!equivalent(validate(saved.progress),payload)){
      auto=false;conflict=true;notice='Cloud copy differs. Draft retained. Compare versions before continuing.';return;
     }
     base=payload;remote=saved;dirty=start!==sequence;retry=0;if(dirty)checkpoint();else clearQueue();notice=dirty?'New edits still pending.':'Synced revision '+remote.revision+'.';
    }else if(act==='acctPull'){
     if(!warn())return;
     const result=await rpc('pull');
     if(start!==sequence){notice='New edits detected. Load cancelled.';return}
     apply(result);clearQueue();stats=null;notice='Loaded the latest revision.';
    }else if(act==='acctAuto'){
     retry=0;if(auto||confirm('Automatically send this tab’s full profile, including private notes, after edits?'))auto=!auto;
    }else if(act==='acctLocal'||act==='acctRecover'){
     if(!confirm('Replace the current draft? This pauses automatic sync.'))return;
     auto=false;
     const data=act==='acctLocal'?JSON.parse(localStorage.getItem('ww.academy.v6')||localStorage.getItem('ww.academy.v1')||'null'):(await rpc('backup',{snapshot:Number(arg)}))?.progress;
     if(!data||start!==sequence){notice='No copy loaded. Your draft was kept.';return}
     activate(validate(data));changed();notice='Draft loaded. Review and sync when ready.';
    }else if(act==='acctStats'&&remote.admin)await activity();
    else if(act==='acctErase'){
     if(prompt('Type ERASE to remove cloud progress and all five recovery slots.')!=='ERASE')return;
     auto=false;
     const result=await rpc('erase',{expected:remote.revision});
     if(result.conflict){conflict=true;notice='Newer revision detected. Compare versions first.';return}
     if(start===sequence){apply(result);clearQueue()}else {remote=result;base=fresh();dirty=true;checkpoint()}
     stats=null;notice='Cloud progress removed.';
    }else if(act==='acctLogout'){
     if(dirty&&keep&&!failed){
      if(!confirm('Leave a readable draft on this device for your next sign-in? Cancel to export or remove it first.'))return;
     }else if(!warn())return;
     auto=false;clearTimeout(timer);
     try{await service.logout(session.access_token)}catch{alert('Remote logout could not be confirmed. This tab will clear its session.')}
     dirty=false;session=null;remote=null;location.reload();return;
    }
   }
  }catch(err){
   if(act==='acctSync'&&auto&&retry<3&&(!err.status||err.status>=500)){
    retry++;notice='Sync interrupted. Retrying when online.';return;
   }
   auto=false;retry=0;
   if(err.status===429)notice='Too many requests. Wait before trying again. Check your inbox for an existing link.';
   else if(err.code==='email_not_confirmed')notice='Confirm your email before signing in.';
   else if(phase==='login'&&err.code==='invalid_credentials')notice='Email or Academy password not recognised. Check the email or choose Forgot password?';
   else if(phase==='login')notice=err.status?'Sign-in rejected (HTTP '+err.status+'). Check the email or use Forgot password.':'Could not reach the sign-in service. Check your connection.';
   else if(phase==='factor')notice='Verification failed. Use a fresh code and check automatic time on your phone. If expired, cancel and sign in again.';
   else if(phase==='pair')notice='Could not start setup. Sign in again and check that authenticator enrollment is enabled.';
   else if(phase==='signup')notice='Registration failed. If already registered, use Sign in or Forgot password.';
   else if(phase==='profile')notice='Sign-in succeeded but the cloud profile could not load. Try again later. Local progress is unchanged.';
   else if(phase==='reset')notice='Reset request failed. Check browser storage and your connection, then try again.';
   else if(phase==='identify')notice=err.status?'Code or link invalid or expired. Cancel and request a new email.':'Unable to reach the email verification service. Try again.';
   else if(phase==='password'&&(err.status===401||err.code==='session_not_found'||err.code==='bad_jwt')){
    resetToken='';manual=true;notice='Recovery session expired. Request a new email.';
   }
   else if(phase==='password'&&!err.status)notice='No confirmation received. Try signing in with the new password before requesting another email.';
   else if(phase==='password'&&err.code==='same_password')notice='Choose a password different from your current password.';
   else if(phase==='verify'){code='';notice='Could not verify the link. Use Forgot password? to request a new mobile link.'}
   else if(phase==='password')notice='Password update failed. Try a different password or cancel and request a fresh link.';
   else notice=err.message==='expired'?'Session expired. Export unsynced work, then sign in again.':'Cloud request failed. Export unsynced changes before leaving, then retry.';
  }finally{
   busy=false;schedule();
   // Preserve typed credentials in their existing fields during a service check.
   if(act==='acctHealth72'&&!session){
    const badge=entry('access72'),message=entry('message69');
    if(badge)badge.textContent=health;
    if(message)message.textContent=notice;
   }else{
    refresh(false);
    if(!session||factor||act==='acctLogin')entry('message69')?.scrollIntoView({block:'center'});
   }
  }
 }
 async function campus(op){
  if(!session||busy||factor||!online()||session.expires_at*1000<Date.now()+30000)throw Error('Sign in again before using Campus.');
  return service.campus(session.access_token,op);
 }
 return {view,action,changed,campus,signed:()=>!!session,dirty:()=>dirty,status};
}
