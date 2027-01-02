import {experiment68,labs68} from './engine68.js';
import {engineSource68,license68} from './engine-source68.js';
import {zip59} from './rules59.js';
import {today} from './plan.js';

const slot68=(id,v)=>'lab68.'+id+'.'+v+'.';
const index68=(n,size)=>Array.from({length:size},(_,j)=>j).find(j=>String(j)===n)??0;
export function readRun68(e,id,v){
 try{
  const record=JSON.parse(e[slot68(id,v)+'run']);
  if(typeof record.date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(record.date)||!new Date(record.date).toISOString().startsWith(record.date)||!Array.isArray(record.choices)||!Number.isInteger(record.attempt)||record.attempt<1||record.attempt>1000000)return null;
  return {date:record.date,attempt:record.attempt,result:experiment68(id,v,record.choices)};
 }catch{return null}
}
export function evidence68(run){
 const x=run.result;
 const rows=x.tests.map(t=>[t.label,String(t.actual),String(t.expected),t.pass?'Pass':'Revise'].join(' | '));
 const report=['# '+x.title+' · Case '+(x.variant+1),'White Wolf Academy v6.8 · '+run.date+' · Attempt '+run.attempt,
 '## Objective',x.mission,'## Configuration',x.controls.map(([name,...values],j)=>'- '+name+' — '+values[x.choices[j]]).join('\n'),
 '## Results',x.passed+' of '+x.tests.length+' checks passed.',
 ['Check | Actual | Expected | Status','--- | --- | --- | ---',...rows].join('\n'),
 '## Reproduce','Run `node replay.mjs` from the extracted directory with Node.js 24. No packages or network are required.',
 '## Limitations','These are deterministic synthetic exercises. Agreement with the recorded output is a reproducibility check only. The results do not establish production readiness or independent certification.'].join('\n\n');
 const replay=[
 "import fs from 'node:fs';",
 "import assert from 'node:assert/strict';",
 "import {experiment68} from './engine.mjs';",
 "const run=JSON.parse(fs.readFileSync(new URL('./evidence.json',import.meta.url),'utf8'));",
 "const x=run.result;",
 "const computed=experiment68(x.id,x.variant,x.choices);",
 "assert.deepStrictEqual(computed,x);",
 "console.log('Reproduced',computed.passed,'of',computed.tests.length,'checks passed');"
 ].join('\n');
 return {'LICENSE':license68,'README.md':report,'engine.mjs':engineSource68,'evidence.json':JSON.stringify(run,null,2),'replay.mjs':replay};
}
function topology68(rows){
 const nodes=[[14,12,'Staff'],[14,84,'Research'],[14,156,'Guest'],[204,84,'Portal'],[400,84,'Database']];
 const edges=['M122 34 L204 106','M122 106 L204 106','M122 178 L204 106','M312 106 H400','M129 230 H454 V128'];
 return `<svg viewBox="0 0 522 258" role="img" aria-label="Selected zone connections. All routes are also listed below.">
 ${edges.map((path,j)=>`<path d="${path}" fill="none" stroke="${rows[j][2]==='Allowed'?'#21b79c':'#e19654'}" stroke-width="3" stroke-dasharray="${rows[j][2]==='Allowed'?'none':'7 5'}"/>`).join('')}
 ${nodes.map(([x,y,t])=>`<rect x="${x}" y="${y}" width="108" height="44" rx="10" fill="var(--layer)" stroke="currentColor"/><text x="${x+54}" y="${y+27}" text-anchor="middle" fill="currentColor" font-size="17">${t}</text>`).join('')}
 <text x="69" y="235" fill="currentColor" text-anchor="middle" font-size="16">All clients</text><text x="260" y="251" fill="currentColor" text-anchor="middle" font-size="15">Direct client access</text></svg><small>Solid green · allowed &nbsp; Dashed orange · blocked</small>`;
}
export function laboratory68({s,esc,btn,go,evidence,save,redraw,download,toast}){
 const e=s.evidence,id=index68(e['lab68.lab'],6),v=index68(e['lab68.variant.'+id],2),key=slot68(id,v);
 const draft=experiment68(id,v);
 const choices=draft.controls.map((r,j)=>index68(e[key+j],r.length-1));
 const x=experiment68(id,v,choices);
 const run=readRun68(e,id,v),latest=run?.result;
 const stale=run&&choices.some((n,j)=>n!==latest.choices[j]);
 const totals=labs68.map((_,i)=>[0,1].filter(n=>{const t=readRun68(e,i,n)?.result;return t&&t.passed===t.tests.length}).length);
 const heads=[['From','To','Path'],['Clock','Time','Event'],['Request','Layer','Result'],['Resource','Validity','Decision'],['Input','Type','Result'],['Request','Approval','Decision']][id];
 const stringify=value=>typeof value==='boolean'?(value?'Yes':'No'):esc(value);
 function view(){
  return `<div class="stack l68"><section class="card"><div class="between"><div><div class="eyebrow">Simulation workspace · ${totals.reduce((a,b)=>a+b,0)}/12 cases passed</div>
  <h2>Defensive labs</h2></div>${go(39,'Assessments')}</div>
  <div class="tabs68">${labs68.map(([label],j)=>`<button type="button" data-do="labSwitch:${j}" aria-pressed="${id===j}"><b>${label}</b><small>${totals[j]} / 2 passed</small></button>`).join('')}</div>
  <small>Synthetic data · Runs locally · No live systems or external tools</small></section>
  <section class="card"><div class="between"><h2>${x.title}</h2><div class="actions">${[0,1].map(n=>btn('labCase:'+n,'Case '+(n+1),v===n?'primary':'btn')).join('')}</div></div>
  <p>${esc(x.mission)}</p></section>
  <div class="coachPair"><section class="card"><div class="eyebrow">Live preview</div>
  ${id===0?topology68(x.observations):''}
  <div class="grid68">${heads.map(h=>'<b>'+h+'</b>').join('')}${x.observations.flatMap(row=>row.map(value=>'<span>'+esc(value)+'</span>')).join('')}</div>
  ${id===4?'<pre>'+esc(x.preview)+'</pre>':'<p>'+esc(x.preview)+'</p>'}
  ${btn('week:'+labs68[id][1],'Review related lesson','link')}</section>
  <section class="card"><div class="eyebrow">Your configuration</div>
  ${x.controls.map(([title,...values],j)=>`<label>${esc(title)}<select data-lab68="${j}">${values.map((t,k)=>`<option value="${k}" ${choices[j]===k?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`).join('')}
  <div class="actions">${btn('labRun','Run checks','primary')}${btn('labReset','Reset controls')}</div>
  <p role="status">${stale?'Settings changed. Run checks to update the saved result.':run?'The preview matches the last run.':'Run checks to record your first attempt.'}</p>
  ${run?btn('labRestore','Restore last run','link'):''}</section></div>
  <section class="card" id="result68" tabindex="-1">
  ${run?`<div class="eyebrow">Last recorded run · ${run.date} · Attempt ${run.attempt}</div>
  <h2>${latest.passed}/${latest.tests.length} checks passed</h2>
  <p>${latest.controls.map(([name,...opts],j)=>esc(name+' · '+opts[latest.choices[j]])).join(' / ')}</p>
  ${latest.tests.map(t=>`<div class="row68"><b class="${t.pass?'pass68':'revise68'}">${t.pass?'Pass':'Revise'}</b><div><strong>${esc(t.label)}</strong><small>Observed · ${stringify(t.actual)} &nbsp; Expected · ${stringify(t.expected)}</small>${t.pass?'':'<p>'+esc(t.why)+'</p>'}</div></div>`).join('')}
  <div class="actions">${btn('labZip','GitHub project ZIP','primary')}${btn('labJSON','Evidence JSON')}${btn('labReport','Markdown report')}</div>
  <small>Exports contain the last graded settings and results only. A failed check remains visible in the report. Extract the ZIP and run <code>node replay.mjs</code> to reproduce it.</small>`:'<h3>Results will appear here</h3>'}
  ${evidence(key+'note','Private lab notebook','Explain your decision, remaining uncertainty and next validation step.')}
  </section></div>`;
 }
 function action(act,a){
  if(['labZip','labJSON','labReport'].includes(act)){
   if(!run)return;
   const files=evidence68(run),name='white-wolf-'+labs68[id][2]+'-'+(v+1);
   if(act==='labZip')return download(name+'.zip',zip59(files),'application/zip');
   if(act==='labJSON')return download(name+'.json',files['evidence.json']);
   return download(name+'.md',files['README.md'],'text/markdown');
  }
  if(act==='labSwitch')e['lab68.lab']=String(index68(a,6));
  else if(act==='labCase')e['lab68.variant.'+id]=String(index68(a,2));
  else if(act==='labRun')e[key+'run']=JSON.stringify({date:today(),choices,attempt:Math.min(1000000,(run?.attempt||0)+1)});
  else if(act==='labReset')choices.forEach((_,j)=>delete e[key+j]);
  else if(act==='labRestore'&&latest)latest.choices.forEach((value,j)=>e[key+j]=String(value));
  else return;
  save();redraw();
  if(act==='labRun'&&typeof document!=='undefined')document.querySelector('#result68')?.focus();
 }
 function change(t){
  const j=t.dataset.lab68;
  if(!/^[012]$/.test(j))return;
  e[key+j]=String(index68(t.value,x.controls[j].length-1));
  save();redraw();
  if(typeof document!=='undefined')document.querySelector('[data-lab68="'+j+'"]')?.focus({preventScroll:true});
 }
 return {view,action,change};
}
