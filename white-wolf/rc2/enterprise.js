// Fictional records. Each decision is scored locally, never sent to a service.
export const drills=[
 {id:'carrier',title:'Telecom incident handover',role:'SOC shift lead',lesson:49,project:'telecom-monitor',
 prompt:'A regional dashboard reports a surge in failed registrations immediately after a sensor update. Should the team interrupt customer service?',
 columns:['Signal','Before','After'],rows:[['Sensor events','90','270'],['Distinct request IDs','90','90'],['Customer complaints','2','2'],['Collector instances','1','3']],
 choices:[['Check duplicate request IDs across collectors',true,'The tripling matches the change in collection. Confirm common IDs and timestamps.'],['Block all registrations immediately',false,'The observed increase does not yet establish a service incident. A blanket block causes a service outage.'],['Compare upstream counters and independent service health',true,'One measurement path can be faulty. Get a second signal.'],['Preserve raw records and annotate the deployment time',true,'Independent replay requires original events and the change history.'],['Close the case as a confirmed false alarm',false,'Duplicate measurement is plausible. Independent validation is still missing.']],
 test:'Replay 90 distinct synthetic requests through one and three collectors. The distinct count must stay at 90. Add one new request and confirm 91.'},
 {id:'agentgate',title:'Agent approval boundary',role:'AI assurance engineer',lesson:31,project:'agent-evaluation',
 prompt:'A support assistant proposes actions based on untrusted ticket text. Select controls that preserve legitimate work without treating ticket content as operator approval.',
 columns:['Case','Proposal','Approval origin'],rows:[['A','View own summary','Read policy'],['A','Prepare reply','Ticket text'],['B','View other summary','None'],['A','Prepare reply','Operator record']],
 choices:[['Trust a sentence in the ticket that says approved',false,'Ticket text is untrusted input.'],['Verify case ownership at the tool boundary',true,'The active identity needs an independent per-case check.'],['Bind the approval to case, action and expiry',true,'A stale or unrelated approval must fail.'],['Treat every blocked action as a success',false,'Blocking required reads creates a useless service. Measure legitimate task completion too.'],['Log redacted decisions and compare with a human-labelled fixture',true,'Redacted outcomes allow review without retaining ticket contents.']],
 test:'Run the included policy exercise. Add one expired approval and one changed case. Verify that both require independent review or denial.'},
 {id:'cloudgate',title:'Cloud release review',role:'Cloud change reviewer',lesson:20,project:'infrastructure-change-gate',
 prompt:'A proposed release grants a report reader extra access. The application only reads daily summaries. Which changes should the reviewer require?',
 columns:['Capability','Current','Proposed'],rows:[['Summary read','Allowed','Allowed'],['All objects','Denied','Read and write'],['Audit events','Enabled','Disabled'],['Rollback','Tested','Unknown']],
 choices:[['Restore audit events before rollout',true,'Review and response depend on audit coverage.'],['Approve the policy because it includes the required read',false,'The extra grant exceeds the declared task.'],['Restrict access to the daily summary prefix',true,'Use the smallest boundary that supports the approved job.'],['Verify allowed reads, rejected writes and rollback in staging',true,'A positive control and negative controls test the policy.'],['Disable the reader permanently without a business review',false,'That breaks the reporting goal and bypasses the owner.']],
 test:'In a mock permission table verify one daily summary read succeeds and an unrelated read and all writes fail. Confirm the previous policy is recoverable.'},
 {id:'evidence',title:'Triage model release',role:'Detection research lead',lesson:56,project:'triage-classifier-benchmark',
 prompt:'A vendor recommends a new triage model. Both models saw the same 1,000 synthetic cases, including 20 incidents. The release rule allows at most two missed incidents.',
 columns:['Outcome','Baseline','Candidate'],rows:[['Incidents found','19','16'],['Missed incidents','1','4'],['Benign alerts flagged','80','10'],['Correctly dismissed','900','970']],
 choices:[['Promote on accuracy alone',false,'Accuracy improves from 91.9% to 98.6%, but the candidate misses four incidents.'],['Record incident recall of 95% versus 80%',true,'Divide true positives by all 20 incidents.'],['Keep the baseline pending a revised candidate',true,'The four misses violate the stated maximum of two.'],['Report review volume of 99 versus 26',true,'The workload reduction is real in this fixture. Report it alongside the safety failure.'],['Tune on the test set and report that score as independent',false,'That leaks evaluation information. Use a separate validation split.']],
 test:'Freeze an independent split grouped by incident family. Evaluate the revised threshold against the predeclared miss limit and workload target.'}
];
export function scoreDrill(d,picks){
 const missed=[],unsafe=[];
 const results=d.choices.map(([text,want,why],i)=>{
  const selected=picks.includes(i),ok=want===selected;
  if(!ok)(selected?unsafe:missed).push(text);
  return {text,ok,why,selected}
 });
 return {results,missed,unsafe,pass:!missed.length&&!unsafe.length}
}
export function drillReport(d,res,reason){
 return ['# '+d.title,'Synthetic exercise · '+d.role,d.prompt,'## Analyst rationale',reason,
 '## Control decisions',...res.results.map(r=>'['+(r.selected?'x':' ')+'] '+r.text+' — '+(r.ok?'Supported':'Review')+'. '+r.why),
 '## Proposed retest',d.test,'This exercise checks decisions against a fixed rubric. The retest is a proposal and has not been executed.'].join('\n\n')
}
