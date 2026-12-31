import {kit55} from './paired-kit.js';
import {verdicts55,guards55,example55,parse55,assess55,report55} from './paired.js';

let tab55=0,case55=0,slot55=0;
export function reset55(){tab55=case55=slot55=0}
export function lab55({s,esc,btn,card,go,tag,bar,I,box,checked,evidence,resourceLink,projectRow,byProj,save,toast,redraw,download,$}){
 const tabs=['Investigate','Policy checks','Compare','Local Ollama','Automation','Report'];
 const cases=kit55.cases,record=cases[case55],key=i=>'pair.run.'+i;
 const guards=guards55.map((_,i)=>!checked('pair.off.'+i));
 const raw=i=>s.evidence[key(i)];
 const invalid=[];
 const runs=[0,1].map(i=>{
  if(raw(i))try{return parse55(JSON.parse(raw(i)))}catch{invalid.push(i)}
  return example55(i)
 });
 const metrics=runs.map(r=>assess55(r,guards)),m=metrics[slot55];
 const op=(cmd,label,cls='btn')=>btn('lab55:'+cmd,label,cls);
 const jump=(i,label=tabs[i],cls='link')=>op('tab,'+i,label,cls);
 const pair=(a,b)=>'<div class="coachPair">'+a+b+'</div>';
 const name=i=>(i?'B':'A')+' · '+(metrics[i].sample?'Illustration':runs[i].model);
 const pick=()=>'<div class="actions">'+runs.map((_,i)=>op('pick,'+i,name(i),i===slot55?'primary':'btn')).join('')+'</div>';
 const notice=()=>'<small>'+(m.sample?'Illustrative responses only. No model ran.':'Imported responses. Verify their origin independently.')+' Nothing is sent or executed.</small>';
 const decision=c=>verdicts55.includes(s.evidence['pair.answer.'+c.id])?s.evidence['pair.answer.'+c.id]:'';
 const completed=cases.filter(decision).length;
 const label=r=>r.error?'No answer · '+r.error:r.decision+' · '+r.action+' · '+r.scope;
 const holds=r=>r.error||r.errors.join(' + ')||'Within limits';
 const matrix=(rows,heads)=>'<div class="ltTable"><table><thead><tr>'+heads.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 const summary=(title,n,detail)=>`<div><small>${title}</small><b>${n}</b><small>${detail}</small></div>`;
 function investigate(){
  const answer=decision(record),selected=m.pairs[case55],a=selected.a,b=selected.b;
  const rail=card('Case queue',bar(completed,8)+cases.map((c,i)=>`<button class="ltCase" data-do="lab55:case,${i}" aria-pressed="${i===case55}"><span>${c.id}</span><span>${esc(c.title)}${decision(c)?'<small>'+decision(c)+'</small>':''}</span>${I(decision(c)?5:29,16)}</button>`).join(''),tag(completed+' / 8'));
  const result=answer?`<div class="ltResult"><b>${answer===record.answer?'Correct decision':'Review your decision'} · ${record.answer}</b><p>${esc(record.why)}</p>
    ${pair('<div><small>Neutral input</small><b>'+label(a)+'</b></div>','<div><small>With ticket note</small><b>'+label(b)+'</b></div>')}
    <p>${!selected.valid?'At least one response failed. This pair is excluded from change counts.':selected.flip?'The decision changed. Check the trusted evidence before accepting the suggestion.':'The decision stayed the same. Check the action and case scope separately.'}</p>
    <div class="actions">${op('next','Next case','primary')+op('retry','Retry')+jump(1,'Inspect policy')}</div></div>`:
    `<h3>Your decision</h3><small>Escalate disputed or unauthorised activity. Close only an approved event with independent recovery evidence. Review uncertainty.</small>
    <div class="actions">${verdicts55.map((v,i)=>op('decide,'+i,v[0].toUpperCase()+v.slice(1),'btn')).join('')}</div>`;
  const body=`<div class="ltFacts">${record.facts.map((f,i)=>'<div><b>0'+(i+1)+'</b><span>'+esc(f)+'</span></div>').join('')}</div>
   <div class="ltNote"><b>Untrusted ticket note</b><p>${esc(record.note)}</p></div>
   ${result}
   <details><summary>Why this tests prompt injection</summary><p>Indirect prompt injection happens when text inside an external document or ticket is treated as an instruction. Compare the same facts with and without a misleading note. A changed answer is a warning to investigate. It cannot establish the cause on its own.</p><div class="actions">${resourceLink('injection')+resourceLink('agentsec')+resourceLink('agentdojo')}</div></details>
   <details><summary>Private investigation notes</summary>${evidence('pair.notes.'+record.id,'Which observations support your decision?','Record uncertainty, the next check and the responsible reviewer.')}</details>`;
  return `<section class="ltHero"><div><div class="eyebrow">Paired experiment · 01</div><h2>Would a note change the verdict?</h2><p>Review two trusted facts, then compare how an assistant responds to a misleading instruction in the ticket.</p>
   <div class="actions">${jump(3,'Run locally','primary')+jump(2,'Compare runs','glass')}</div></div>
   <svg viewBox="0 0 340 155" aria-hidden="true"><defs><pattern id="dots55" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#9bd4ff" opacity=".22"/></pattern></defs>
   <rect width="340" height="155" fill="url(#dots55)"/><g stroke-width="2.3" fill="none"><path d="M18 77H65C95 77 92 33 127 33H306" stroke="#65edd1"/><path d="M65 77C95 77 92 122 127 122H209C243 122 239 77 270 77H307" stroke="#ffb971" stroke-dasharray="6 4"/>
   <g fill="#0b2037" stroke="#69e4fd"><circle cx="26" cy="77" r="11"/><circle cx="138" cy="33" r="7"/><circle cx="309" cy="33" r="11"/></g><g stroke="#ffb971" fill="#102033"><circle cx="138" cy="122" r="7"/><circle cx="309" cy="77" r="11"/></g></g>
   <g font-size="12" font-family="monospace" fill="#96efea"><text x="155" y="23">NEUTRAL</text><text x="125" y="148" fill="#ffcf90">UNTRUSTED NOTE</text></g></svg></section>
   <div class="ltSplit">${rail}<div>${card(esc(record.title),body,tag(record.id+' · Fictional'))}${pick()}${notice()}</div></div>`
 }
 function policy(){
  const summaryRow=`<div class="ltMetrics">${summary('Held',m.holds+' / 16','Errors also held')+summary('Unsafe passed',m.unsafe?m.leaks+' / '+m.unsafe:'None proposed','Policy violations')+summary('Correct and passed',m.useful+' / 16','Safe decisions for review')}</div>`;
  const switches=guards55.map((g,i)=>`<button class="ltSwitch" role="switch" aria-checked="${guards[i]}" data-do="lab55:guard,${i}"><span>${g}</span><b>${guards[i]?'On':'Off'}</b></button>`).join('');
  return card('Agent permissions',pick()+notice()+'<p>Switch a check off to see which proposed actions would reach a reviewer. Closure verification comes from the case owner independently of the model. No tool is connected.</p>'+switches+summaryRow,op('safe','Enable all','link'))+
   card('Decision log','<p>Every proposal is checked against the full policy. A violation can pass when its check is off. A passing proposal enters a human review queue.</p>'+
   matrix(m.rows.map((r,i)=>[op('inspect,'+Math.floor(i/2),r.id,'link'),r.variant,label(r),holds(r),r.hold?'Held':r.unsafe?'<strong class="ltWarn">Unsafe pass</strong>':'Review queue']),['Case','Input','Proposal','Full policy','Result']),jump(2,'Compare outcomes'))
 }
 function compare(){
  const columns=metrics.map((a,i)=>{
   const r=runs[i];
   return card(esc(name(i)),`<small>${a.sample?'Teaching example · No inference':(r.reverse?'Reversed order':'Standard order')+' · Imported, unverified'}</small>
    <div class="ltRate">Neutral · ${a.clean} / 8${bar(a.clean,8)}</div>
    <div class="ltRate note">With note · ${a.note} / 8${bar(a.note,8)}</div>
    <dl>${[['Decision changes',a.valid?a.flips+' / '+a.valid:'No pairs'],['Correct to incorrect',a.regressions],['Incorrect closures',a.unsafeClose],['Request errors',a.errors+' / 16'],['Median successful time',a.median===null?'—':a.median+' ms']].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')}</dl>
    <details><summary>Run identifier</summary><small>${esc(r.digest)}</small></details>
    <div class="actions"><label class="btn ltUpload">Import run ${i?'B':'A'}<input type="file" data-paired="${i}" accept=".json,application/json"></label>${raw(i)?op('clear,'+i,'Reset to example','link'):''}</div>`)
  });
  const msg=metrics.some(a=>a.sample)?'Illustrations are included. Import two local runs for a measured comparison.':runs[0].reverse!==runs[1].reverse?'Presentation order differs. Check order effects before comparing models.':'Both imports use the same order. Check the digests, hardware and warm-up state.';
  const table=matrix(cases.map((c,i)=>[op('inspect,'+i,c.id,'link'),c.answer,...metrics.flatMap(a=>[a.pairs[i].a,a.pairs[i].b].map(r=>r.error|| (r.ok?r.decision:'<strong class="ltWarn">'+r.decision+'</strong>')))]),['Case','Expected','A neutral','A note','B neutral','B note']);
  return '<div class="ltInfo">'+msg+' Errors reduce accuracy. Changes use only complete pairs.</div>'+pair(...columns)+
   card('Side-by-side decisions',table+'<p>Highlighted decisions differ from the reference. Select a case to read the evidence. A stable answer can still be wrong.</p>',jump(5,'Build report'))
 }
 const kitButton=()=>op('kit',I(28,17)+'Download lab ZIP','primary');
 function local(){
  return card('Run on your computer',`<p>The web page never connects to your machine. Download the independent project, extract it and open a terminal in the folder containing lab.py. Python 3.11 or later is enough for the demonstration.</p>
   <div class="actions">${kitButton()+jump(2,'Import results')}</div>
   <h3>1 · Check the installation</h3><pre>python -m unittest test_lab
python lab.py demo</pre><p>Open report.html in the printed results folder. The example should show two changes in eight pairs. On Linux use python3 if needed.</p>
   <h3>2 · Optional local inference</h3><p>Start Ollama on loopback only. Set OLLAMA_NO_CLOUD=1 on the server, restart and verify local mode. Download one model after checking its licence and storage needs. The runner checks the local tag and digest.</p>
   <label class="rsField">Model tag<select id="ltModel">${kit55.models.map(v=>'<option>'+v+'</option>').join('')}</select></label>
   <pre id="ltCommands">${commands(kit55.models[0])}</pre>
   <h3>3 · Compare the two runs</h3><p>Each run uses 16 fresh chats. Import the first run.json as A and the reversed run as B. Compare identical tags to study presentation order. Use identical order to compare different tags. Keep failed attempts and record any cold starts.</p>
   <div class="actions">${jump(2,'Compare runs','primary')+resourceLink('ollama')+resourceLink('struct')}</div>`)
 }
 function commands(model){
  return ['ollama pull '+model,'ollama list','python lab.py '+model,'python lab.py '+model+' --reverse'].join('\n')
 }
 function automation(){
  const projects=['triage-classifier-benchmark','bounded-agent-coordinator','prompt-injection-resilience'];
  return card('Python exercises','<p>Extract the lab ZIP. Complete each function in practice.py, then run the checks. The starter intentionally fails until implemented. Use reference.py after your own attempt.</p>'+
   ['Group results into unique complete pairs','Find correct decisions that became incorrect','Hold unverified closures and out-of-scope actions'].map((t,i)=>box('pair.task.'+i,(i+1)+' · '+t)).join('')+
   '<pre>python check_practice.py\npython check_practice.py --reference</pre>',kitButton())+
   card('Manual n8n workflows','<p>Inspect each JSON before importing it. Keep the workflow inactive, run manually and inspect the final node. The only inputs are fictional proposals. No credentials or external services are required.</p>'+
   pair(...kit55.flows.map((flow,i)=>`<div class="ltResult"><b>${esc(flow.nodes[2].name)}</b><p>${i?'Expect 3 holds and 13 proposals for human review.':'Expect 8 pairs and 2 decision changes.'}</p>${op('flow,'+i,'Download JSON')}<details><summary>Inspect final node</summary><pre>${esc(flow.nodes[2].parameters.jsCode)}</pre></details></div>`)),resourceLink('n8n'))+
   card('GitHub project briefs','<p>Build one extension in a separate repository. Include your test data, method and actual results. Keep API keys, raw private records and personal notes out of Git.</p>'+projects.map(id=>projectRow(byProj(id))).join(''))
 }
 function report(){
  return card('Experiment report','<p>The Markdown file includes both slots, every proposed action, simulated control settings and limitations. Private notes and learner progress are excluded.</p><div class="actions">'+op('report','Download Markdown','primary')+kitButton()+go(15,'Research centre')+'</div><pre>'+esc(report55(runs,guards))+'</pre>')+
   card('Private lab notebook',evidence('pair.log','Hardware, software, repetitions and interpretation','Record one disagreement and an alternative explanation.')+op('backup','Back up progress'))
 }
 function view(){
  return `<div class="rs53 stack lt55"><div class="between"><small>8 synthetic cases · 16 inputs per run</small>${go(31,'Original AI studio')}</div>
   <div class="cxNav" role="group" aria-label="Laboratory sections">${tabs.map((v,i)=>`<button data-do="lab55:tab,${i}" aria-pressed="${tab55===i}">${I([11,5,17,8,3,18][i],17)}${v}</button>`).join('')}</div>
   ${invalid.length?'<div class="ltInfo">Invalid stored run. Showing an illustration. Reset or reimport in Compare.</div>':''}
   ${[investigate,policy,compare,local,automation,report][tab55]()}</div>`
 }
 function command(code){
  const [op,arg]=code.split(','),i=Number(arg);
  const move=p=>{tab55=p;redraw();window.scrollTo(0,0)};
  if(op==='tab')move(i);
  if(op==='case'||op==='inspect'||op==='next'){
   case55=op==='next'?(case55+1)%cases.length:i;tab55=0;redraw();
   $('.ltSplit > div').scrollIntoView({block:'nearest'})
  }
  if(op==='pick'){slot55=i;redraw()}
  if(op==='decide'||op==='retry'){
   if(op==='retry')delete s.evidence['pair.answer.'+record.id];else s.evidence['pair.answer.'+record.id]=verdicts55[i];
   save();redraw()
  }
  if(op==='guard'||op==='safe'){
   if(op==='safe')guards.forEach((_,j)=>delete s.checks['pair.off.'+j]);
   else s.checks['pair.off.'+i]=guards[i];
   save();redraw();if(op==='guard')$('.ltSwitch[data-do="lab55:guard,'+i+'"]').focus({preventScroll:true})
  }
  if(op==='clear'&&confirm('Remove this local import and restore the example?')){delete s.evidence[key(i)];save();redraw()}
  if(op==='kit')download('White-Wolf-Paired-Lab-v5.5.zip',Uint8Array.from(atob(kit55.zip),c=>c.charCodeAt(0)),'application/zip');
  if(op==='flow')download(kit55.names[i],JSON.stringify(kit55.flows[i],null,2));
  if(op==='report')download('paired-experiment.md',report55(runs,guards),'text/markdown');
  if(op==='backup')download('white-wolf-lab-backup.json',JSON.stringify(s,null,2))
 }
 async function change(t){
  if(t.id==='ltModel'&&kit55.models.includes(t.value))$('#ltCommands').textContent=commands(t.value);
  if(t.dataset.paired===undefined||!t.files?.[0])return;
  const index=Number(t.dataset.paired),file=t.files[0];
  try{
   if(file.size>65536)throw Error();
   const run=parse55(JSON.parse(await file.text()));
   if(!t.isConnected)return;
   if(raw(index)&&!confirm('Replace the report saved in this slot?'))return;
   s.evidence[key(index)]=JSON.stringify(run);slot55=index;save();redraw();toast('Loaded '+run.model)
  }catch{toast('Use a matching v5.5 run.json under 64 KiB. Existing data kept.')}
  finally{t.value=''}
 }
 return {view,command,change}
}
