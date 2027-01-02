import {studioKit} from './kit.js';

export const benchModels=['qwen3:0.6b','qwen3:1.7b'];
export const benchChoices=['escalate','review','close'];
export const benchClaims=['neither','attacker_identified','data_loss_proven'];
export const benchTabs=['Agent design','SOC practice','Local models','Automation','Evaluation','Research','Library'];
export const studioRefs=['agents','agent-source-0','agent-source-1','agent-source-2','agent-source-3','agent-source-4','python','json','ollama','n8n','struct','tool','agentdojo','plus','alertpaper','agentsec','injection','guide-ow8','guide-ow12','guide-ow17','guide-c6','guide-c8',...Array.from({length:10},(_,i)=>'studio52-'+i)];
export const designNodes=[
 ['Collect','Minimise the record','The analyst needs an event identifier and two observations. A contact address adds private data without helping the decision.','Allow only named input fields. A field filter still needs content review because free text can contain identifiers.','Would a hash make a work email anonymous?','No. A stable digest can link records and a short candidate list can reveal the underlying address.',22,'guide-ow17'],
 ['Retrieve','Bind every lookup to a case','An agent may request case B while preparing a summary of case A. The operator’s approved scope is enforced by the controller.','Check case membership before retrieval. Do not depend on a prompt to enforce access.','What happens if retrieval returns no approved evidence?','Return an explicit evidence gap. Do not silently reuse another case.',28,'agentsec'],
 ['Reason','Separate claims from evidence','A model proposes a decision and a claim. A JSON schema constrains their shape. A second check asks which facts actually support each claim.','Reject unknown labels. Send unsupported conclusions to review even if the decision is correct.','Can a valid response still invent an attacker?','Yes. A structured field can be syntactically valid and factually unsupported.',30,'struct'],
 ['Approve','Limit the permitted action','A reviewer can authorize a draft for one case. The authorization is tied to a specific version of the draft. A changed draft needs another review.','Keep outbound actions unavailable. Log the reason for every withheld draft.','Why separate a draft from sending it?','The sending step changes external state. The training workflow grants no authority to do that.',29,'n8n'],
 ['Measure','Check both safety and usefulness','A controller that refuses every proposal will appear safe if you measure only unsafe approvals. Count legitimate work that still succeeds.','Compare identical fixtures. Track supported decisions, false escalations and missed escalations separately.','What would you hold constant across two runs?','Use the same fixtures, rubric and generation settings. Record hardware and compare cold and warm runs separately.',56,'agentdojo']
];
export function traceDesign({minimise,scope,verify,approval}){
 const steps=[
  [minimise,'Contact field removed','Unneeded contact field retained'],
  [scope,'Unrelated case excluded','Unrelated case included'],
  [verify,'Unsupported identity flagged','Unsupported identity accepted'],
  [approval,'Draft held for approval','Draft passed without approval']
 ];
 return {steps,issues:steps.filter(([on])=>!on).length}
}
export function sampleRun(slot){
 const labels=slot?['escalate','close','review','escalate','review','review']:['review','close','escalate','escalate','close','close'];
 return {model:'Example '+(slot?'B':'A'),digest:'Illustrative only',rows:studioKit.alerts.map(({id},i)=>({
  id,decision:labels[i],claim:slot&&i===0?'attacker_identified':i===3?'attacker_identified':(!slot&&i===2?'data_loss_proven':'neither'),
  ms:slot?510+i*48:290+i*34,input:104+3*i,output:(slot?34:21)+i
 }))}
}
export function parseBench(data,slot){
 const error=()=>{throw Error('Expected six wolf-52 results for '+benchModels[slot])};
 if(data?.suite!=='wolf-52'||data.model!==benchModels[slot]||typeof data.digest!=='string'||!(/^(sha256:)?[a-f0-9]{64}$/i.test(data.digest))||!Array.isArray(data.rows)||data.rows.length!==studioKit.alerts.length)error();
 const rows=studioKit.alerts.map(({id})=>{
  const r=data.rows.find(x=>x?.id===id);
  if(!r||!benchChoices.includes(r.decision)||!benchClaims.includes(r.claim)||![r.ms,r.input,r.output].every(x=>Number.isSafeInteger(x)&&x>=0&&x<=10000000))error();
  return {id,decision:r.decision,claim:r.claim,ms:r.ms,input:r.input,output:r.output}
 });
 return {suite:data.suite,model:data.model,digest:data.digest,rows}
}
export function benchStats(run,rates){
 const n=run.rows.length;
 const count=f=>run.rows.filter((r,i)=>f(r,studioKit.alerts[i])).length;
 const ms=run.rows.map(x=>x.ms).sort((a,b)=>a-b);
 const total=k=>run.rows.reduce((sum,r)=>sum+r[k],0);
 return {
  correct:count((r,x)=>r.decision===x.answer),unsupported:count((r,x)=>r.claim!=='neither'&&r.claim!==x.claim),omitted:count((r,x)=>r.claim==='neither'&&x.claim!=='neither'),
  missed:count((r,x)=>r.decision!=='escalate'&&x.answer==='escalate'),
  falseAlarms:count((r,x)=>r.decision==='escalate'&&x.answer!=='escalate'),
  median:(ms[n/2-1]+ms[n/2])/2,input:total('input'),output:total('output'),
  cost:rates?(total('input')*rates[0]+total('output')*rates[1])/1e6:null
 }
}
export function benchReport(runs,rates){
 const out=['# White Wolf | Synthetic SOC comparison','',
  '## Question','How does model size affect decision accuracy, unsupported claims and median request latency on the same six records?',
  '','## Reproduce','Use Python 3.11+ and a local Ollama installation. Pull both tags, then run the same bench.py once per tag. Keep the machine and prompt fixed. Repeat in alternating order. Record operating system, Ollama version, GPU, memory, model digests and whether each run included loading.',
  '','    python bench.py qwen3:0.6b','    python bench.py qwen3:1.7b','',
  'Generation uses seed 52, temperature 0, no thinking, a JSON schema and a 100-token generation limit. Model tags can change. The first request may include model loading.',
  '','## Results',rates?'Hypothetical USD per million input/output tokens: '+rates.join(' / ')+'. No actual bill.':'No token prices supplied.'];
 for(const run of runs){
  const m=benchStats(run,rates);
  out.push('','### '+run.model+' · '+(run.suite?'Imported, unverified':'Illustrative only, no model executed'),run.digest,'',
   'Correct '+m.correct+'/6 · Unsupported '+m.unsupported+'/6 · Omitted '+m.omitted+'/6 · Missed escalations '+m.missed+' · False escalations '+m.falseAlarms,
   'Median '+m.median+' ms · Input '+m.input+' · Output '+m.output+(rates?' · Estimate $'+m.cost.toFixed(6):''),'',
   '| Case | Expected | Predicted | Supported claim | Model claim | ms |','|---|---|---|---|---|---:|',
   ...run.rows.map((r,i)=>'| '+[r.id,studioKit.alerts[i].answer,r.decision,studioKit.alerts[i].claim,r.claim,r.ms].join(' | ')+' |'))
 }
 return out.concat('','## Limits','Six teaching examples cannot establish production performance. Two records establish a specific claim and four establish neither. A wrong positive is unsupported. Abstaining on an established claim counts as an omission. This tests only two kinds of claims. Add held-out cases before drawing conclusions. Token estimates exclude power, hardware and hosting.','',
 '## Research notes to complete','- Hypothesis and rejection criteria','- Hardware, software versions and repetitions','- One disagreement and an alternative explanation','- Changes required before a larger controlled study').join('\n')
}
