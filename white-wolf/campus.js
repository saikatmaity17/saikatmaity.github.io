import {weeks} from './plan.js';
const staging74=false;
const roles74={Dean:'Admin',Tutor:'Professor',Sam:'Student',Noor:'Student'};
const orgs74=['Harbour Institute','Cedar University'];
const kinds74={class:'Created cohort',enrol:'Enrolled',task:'Assigned',submit:'Submitted',grade:'Graded',proposal:'Research update',advice:'Supervisor reply'};
export function week74(code){
 if(!code)return [];
 if(typeof code!=='string'||code.length>1000||!code.startsWith('WW73-'))throw Error('Use a Week board code.');
 const a=JSON.parse(code.slice(5));
 if(!Array.isArray(a)||a.length!==7||!a.some(Boolean)||a.some(r=>r!==null&&(!Array.isArray(r)||r.length!==4||!r.every(Number.isInteger)||!weeks[r[0]]||r[1]<15||r[1]>360||r[2]<0||r[2]>4||r[3]!==0)))throw Error('Share a non-empty Week board without completion data.');
 return a;
}
export function append74(rows,actor,op,at=new Date().toISOString()){
 const {kind,team=0,ref=0,body='',plan='',method=0,evidence=0}=op;
 const role=roles74[actor],parent=rows.find(x=>x.id===ref&&x.team===team);
 const allowed=role==='Admin'?['class','enrol']:role==='Professor'?['task','grade','advice']:role==='Student'?['submit','proposal']:[];
 const enrolled=who=>rows.some(r=>r.kind==='enrol'&&r.team===team&&r.body===who);
 if(!allowed.includes(kind)||typeof body!=='string'||!body.trim()||body.length>1600||!Number.isFinite(Date.parse(at)))throw Error('Check the role and required text.');
 if(kind!=='class'&&!rows.some(x=>x.kind==='class'&&x.id===team))throw Error('Choose a cohort.');
 if(role!=='Admin'&&!enrolled(actor))throw Error('Cohort access required.');
 if(kind==='class'&&(body.length>60||rows.some(r=>r.kind==='class'&&r.body===body)))throw Error('Choose a unique cohort name.');
 if(kind==='enrol'&&(!Object.hasOwn(roles74,body)||body==='Dean'||enrolled(body)))throw Error('Choose an available member.');
 if(kind==='task')week74(plan);
 if(role==='Student'&&parent?.kind!=='task')throw Error('Assignment required.');
 if(kind==='submit'&&rows.some(x=>x.actor===actor&&x.ref===ref&&x.kind===kind))throw Error('Already submitted.');
 if(kind==='advice'&&parent?.kind!=='proposal')throw Error('Research update required.');
 if(kind==='grade'&&(parent?.kind!=='submit'||rows.some(x=>x.kind==='grade'&&x.ref===ref)||![method,evidence].every(x=>Number.isInteger(x)&&x>=0&&x<=50)))throw Error('Grade once with 0–50 per criterion.');
 const id=rows.length+1;
 return [...rows,{id,actor,kind,team:kind==='class'?id:team,body,at,ref:['submit','proposal','grade','advice'].includes(kind)?ref:0,plan:kind==='task'?plan:'',method:kind==='grade'?method:0,evidence:kind==='grade'?evidence:0}];
}
export function scope74(rows,actor){
 const role=roles74[actor];
 const teams=rows.filter(r=>r.kind==='enrol'&&r.body===actor).map(r=>r.team);
 const mine=new Set(rows.filter(r=>r.actor===actor).map(r=>r.id));
 return rows.filter(r=>role==='Admin'||teams.includes(r.team)&&(role==='Professor'||r.kind==='class'||r.kind==='task'||r.actor===actor||mine.has(r.ref)||r.kind==='enrol'&&r.body===actor))
 .map(r=>role==='Admin'&&!['class','enrol'].includes(r.kind)?{...r,body:'',plan:''}:r);
}
export function seed74(org){
 let rows=[];
 const add=(actor,kind,body,ref=0,extra={})=>rows=append74(rows,actor,{team:1,kind,body,ref,...extra});
 add('Dean','class',org===0?'MSc · Network security':'MSc · Cloud assurance');
 for(const who of ['Tutor','Sam','Noor'])add('Dean','enrol',who);
 add('Tutor','task',org===0?'Compare two access policies at 50% role loss. Explain one limitation using synthetic results.':'Compare two fictional cloud roles. Explain one permission you would remove and why.');
 add('Sam','submit',org===0?'The role check blocked 6 of 12 legitimate requests. Repeated cases limit generalisation.':'A viewer needs read access only. I would remove permission to edit shared reports.',5);
 add('Sam','proposal','Can a review queue reduce unnecessary denials? I will measure delay as well as decision quality.',5);
 return rows;
}
export function restore74(raw,org){
 const doc=JSON.parse(raw);
 if(doc?.format!=='wolf-campus-74'||doc.org!==org||!Array.isArray(doc.rows)||doc.rows.length>500)throw Error('Invalid or mismatched practice backup.');
 return doc.rows.reduce((rows,x)=>append74(rows,x.actor,x,x.at),[]);
}
export function campus74({esc,btn,go,download,refresh,remote}){
 let org=0,actor='Tutor',team=0,tab='Work',notice='',busy=false,host=null;
 const practice=[],previous=[];
 const key=()=> 'wolf.campus74.'+org;
 const pack=rows=>JSON.stringify({format:'wolf-campus-74',org,rows});
 function open(){
  if(!practice[org]){
   try{const raw=localStorage.getItem(key());practice[org]=raw?restore74(raw,org):seed74(org);previous[org]=raw}
   catch{practice[org]=seed74(org);notice='Practice storage unavailable or damaged. Export before leaving.'}
  }
  return practice[org];
 }
 function persist(next){
  if(next.length>500)throw Error('Practice limit reached. Export and reset this institution.');
  if(previous[org]===undefined){practice[org]=next;notice='Memory only. Export to keep these changes.';return}
  if(localStorage.getItem(key())!==previous[org])throw Error('Another tab changed this institution. Reload before editing.');
  const value=pack(next);localStorage.setItem(key(),value);previous[org]=value;practice[org]=next;
 }
 const data=()=>staging74?host:{name:orgs74[org],actor,role:roles74[actor],roster:roles74,rows:scope74(open(),actor)};
 const button=(op,label,c='btn')=>btn('campus:'+op,label,c);
 const choice=(id,title,items,v)=>`<label>${title}<select id="c74${id}">${items.map(([k,l])=>`<option value="${esc(k)}" ${String(k)===String(v)?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
 const field=(id,title,hint='')=>`<label>${title}<textarea id="c74${id}" maxlength="1600" placeholder="${esc(hint)}"></textarea></label>`;
 const panel=(title,body)=>'<section class="card"><h2>'+esc(title)+'</h2>'+body+'</section>';
 const status=()=>'<p role="status" id="c74status">'+esc(busy?'Saving…':notice)+'</p>';
 function view(){
  const d=data();
  if(!d)return panel('Institutional staging','<p>Sign in with your assigned test account before connecting. Use synthetic work only.</p>'+go(41,'Account')+button('connect','Connect')+status());
  const {rows,roster,role}=d,admin=role==='Admin',prof=role==='Professor',student=role==='Student';
  const classes=rows.filter(x=>x.kind==='class');
  if(!classes.some(x=>x.id===team))team=classes[0]?.id||0;
  const list=k=>rows.filter(x=>x.team===team&&x.kind===k);
  const members=list('enrol').map(x=>x.body),learners=members.filter(x=>roster[x]==='Student');
  const tasks=list('task'),subs=list('submit'),grades=list('grade'),due=tasks.length*learners.length;
  const options=admin?['Cohorts','Analytics','History']:['Work','Research','Analytics','History'];
  if(!options.includes(tab))tab=options[0];
  const head=`<section class="card campusTop"><small>${staging74?'STAGING · TEST ACCOUNTS':'PRACTICE · THIS BROWSER ONLY'}</small><h2>${esc(d.name)}</h2>
  <p>${staging74?'Use synthetic data only. Refresh to see new work.':'Use fictional data only. Anyone with this browser can switch roles and read practice records. Changes stay separate from Academy sync.'}</p>
  <div class="c74controls">${staging74?'<strong>'+esc(d.actor)+' · '+esc(role)+'</strong>'+button('connect','Refresh'):choice('org','Institution',orgs74.map((x,i)=>[i,x]),org)+choice('actor','View as',Object.entries(roster).map(([k,r])=>[k,k+' · '+r]),actor)+button('switch','Switch workspace')}
  ${classes.length?choice('team','Active cohort',classes.map(r=>[r.id,r.body]),team)+button('open','Open cohort'):''}</div>${status()}</section>`;
  const stats=[['Assignments',tasks.length],['Submitted',subs.length+' / '+due],['Graded',grades.length],['Mean score',grades.length?(grades.reduce((n,g)=>n+g.method+g.evidence,0)/grades.length).toFixed(1)+'%':'—']];
  const summary='<div class="c74stats">'+stats.map(([label,value])=>'<div><small>'+label+'</small><b>'+value+'</b></div>').join('')+'</div>';
  const tabs='<div class="actions">'+options.map(x=>button('tab,'+x,x,tab===x?'primary':'btn')).join('')+'</div>';
  const entry=x=>'<p><b>'+esc(x.actor)+'</b> · '+esc(x.at.slice(0,10))+'</p><p class="c74text">'+esc(x.body)+'</p>';
  let body='';
  if(tab==='Cohorts'){
   const free=Object.keys(roster).filter(k=>roster[k]!=='Admin'&&!members.includes(k));
   body=panel('Create a cohort','<label>Cohort name<input id="c74name" maxlength="60"></label>'+button('class','Create cohort','primary'))+
   (team?panel('Class roster',members.map(k=>'<p>'+esc(k)+' · '+esc(roster[k])+'</p>').join('')+(free.length?choice('member','Available members',free.map(k=>[k,k+' · '+roster[k]]))+button('enrol','Enrol member'):'<p>All available members enrolled.</p>')):'');
  }else if(!team)body=panel('No assigned cohort','<p>Ask the institution administrator for enrolment.</p>');
  else if(tab==='History')body=panel('Activity history',listAll().reverse().map(r=>'<p><small>'+esc(r.at.slice(0,16).replace('T',' '))+' UTC</small> · '+esc(r.actor)+' · '+esc(kinds74[r.kind])+' #'+r.id+(r.ref?' → #'+r.ref:'')+'</p>').join(''));
  else if(tab==='Analytics')body=panel('Cohort progress',`<p>Submission rate · ${due?Math.round(100*subs.length/due)+'%':'No assignments yet'}</p><progress max="${due||1}" value="${subs.length}"></progress><p>${subs.length-grades.length} waiting for feedback. The mean includes graded work only.</p>`+learners.map(w=>'<p>'+esc(w)+' · '+subs.filter(x=>x.actor===w).length+' of '+tasks.length+' submitted</p>').join('')+button('metrics','Export summary'));
  else if(tab==='Research'){
   if(student&&tasks.length)body=panel('Dissertation checkpoint',choice('research','Related assignment',tasks.map(t=>[t.id,t.body.slice(0,70)]))+field('proposal','Question, evidence and next experiment')+button('proposal','Send to supervisor','primary'));
   body+=list('proposal').reverse().map(x=>panel('Research update · #'+x.ref,entry(x)+list('advice').filter(a=>a.ref===x.id).map(entry).join('')+(prof?field('reply'+x.id,'Supervisor feedback')+button('advice,'+x.id,'Reply'):''))).join('')||panel('Supervisor discussion','<p>No research updates yet. Students can post against a published assignment.</p>');
  }else{
   if(prof)body=panel('New assignment',field('task','Brief and deliverable')+field('plan','Optional Week board code','WW73-…')+'<div class="actions">'+button('task','Publish assignment','primary')+go(34,'Study planner')+'</div>');
   body+=tasks.slice().reverse().map(t=>{
    const answers=subs.filter(x=>x.ref===t.id);
    let plan='';
    if(t.plan)try{plan='<details><summary>Shared study week</summary>'+week74(t.plan).map((r,i)=>r?'<p>Day '+(i+1)+' · '+esc(weeks[r[0]].title)+' · '+r[1]+' min</p>':'').join('')+'<label>Copy into Week board<textarea readonly>'+esc(t.plan)+'</textarea></label>'+go(34,'Study planner')+'</details>'}catch{plan='<p>Week code unavailable.</p>'}
    return panel('Assignment #'+t.id,entry(t)+plan+'<small>Rubric · Method 50 points · Evidence 50 points</small>'+
    (student&&!answers.length?field('answer'+t.id,'Your submission')+button('submit,'+t.id,'Submit work','primary'):'')+
    answers.map(x=>{
     const grade=grades.find(g=>g.ref===x.id);
     return '<article>'+entry(x)+(grade?'<strong>Score '+(grade.method+grade.evidence)+'/100 · Method '+grade.method+' · Evidence '+grade.evidence+'</strong>'+entry(grade):prof?'<div class="c74controls">'+['method','evidence'].map(k=>'<label>'+k+' / 50<input type="number" min="0" max="50" id="c74'+k+x.id+'"></label>').join('')+'</div>'+field('feedback'+x.id,'Feedback')+button('grade,'+x.id,'Return grade'):'<small>Awaiting feedback</small>')+'</article>';
    }).join(''));
   }).join('')||panel('Classwork','<p>No published assignments yet.</p>');
  }
  function listAll(){return rows.filter(x=>x.team===team)}
  const tools=admin&&!staging74?'<details class="card"><summary>Practice backup and reset</summary><p>The backup includes all practice records in this institution.</p>'+button('export','Export JSON')+'<label>Restore JSON file<input type="file" id="c74file" accept=".json"></label>'+button('restore','Restore backup')+button('reset','Reset institution')+'</details>':'';
  return '<div class="campus74 stack">'+head+summary+tabs+body+tools+'</div>';
 }
 async function action(arg){
  if(busy)return;
  const [kind,a]=arg.split(','),ref=Number(a)||0;
  const el=id=>document.getElementById('c74'+id),get=id=>el(id).value.trim();
  const score=id=>get(id)===''?-1:Number(get(id));
  const msg=el('status');
  notice='';busy=true;
  try{
   if(staging74&&kind==='connect'){host=await remote({kind:'read'});notice='Institution records loaded.'}
   else if(!staging74&&kind==='switch'){org=Number(get('org'));actor=get('actor');team=0;tab='Work'}
   else if(kind==='open'){team=Number(get('team'))}
   else if(kind==='tab')tab=a;
   else if(kind==='metrics'){
    const d=data(),rows=d.rows.filter(r=>r.team===team);
    return download('campus-summary.json',JSON.stringify({institution:d.name,role:d.role,counts:Object.fromEntries(Object.keys(kinds74).map(k=>[k,rows.filter(r=>r.kind===k).length]))},null,2))
   }else if(!staging74&&['export','restore','reset'].includes(kind)){
    if(actor!=='Dean')throw Error('Administrator required.');
    if(kind==='export')return download('campus-practice.json',pack(open()));
    let next=seed74(org);
    if(kind==='restore'){
     const file=el('file').files[0];
     if(!file||file.size>6000000)throw Error('Choose a practice JSON file under 6 MB.');
     next=restore74(await file.text(),org);
    }
    if(!confirm('Replace all practice records for this institution?'))return;
    persist(next);team=0;
   }else{
    const input={class:'name',enrol:'member',task:'task',submit:'answer'+ref,proposal:'proposal',grade:'feedback'+ref,advice:'reply'+ref}[kind];
    const op={kind,team,ref:kind==='proposal'?Number(get('research')):ref,body:get(input)};
    if(kind==='task'){op.plan=get('plan');week74(op.plan)}
    if(kind==='grade'){op.method=score('method'+ref);op.evidence=score('evidence'+ref)}
    if(!op.body)throw Error('Complete the required text first.');
    notice=kinds74[kind]+' successfully.';
    if(staging74)host=await remote(op);
    else{const next=append74(open(),actor,op);persist(next);if(kind==='class')team=next.length}
   }
   busy=false;refresh();
   document.getElementById('c74status')?.scrollIntoView({block:'nearest'});
  }catch(e){
   notice=staging74?'Request unavailable. Check sign-in, membership and permissions. Refresh before retrying.':e.message;
   if(msg){msg.textContent=notice;msg.scrollIntoView({block:'nearest'})}
  }finally{busy=false}
 }
 return {view,action};
}
