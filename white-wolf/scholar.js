// All comparisons and exports use local copies of reviewed metadata or user records.
export const studyPaths=[
 {name:'SOC triage',refs:['yang','alahmadi','kersten'],gap:'The meaning of a false alarm varies across studies. How does missing context affect a decision to close an alert?',query:'SOC analyst abstention missing evidence alert triage',fields:[
 'When does a missing-evidence check reduce unsafe alert closures?',
 'With the same fictional cases, requiring two independent observations will reduce incorrect closures but increase referrals.',
 'Compare the same classifier with and without an evidence check. Keep the decision rubric, prompts and model version fixed.',
 'Pilot six synthetic alerts in AI studio. Create a separate set of incident families for the final test. Balance decisions, mask one field at a time and preserve case IDs across both conditions.',
 'Count incorrect closures among cases requiring review or escalation. Also report referral fraction, decision accuracy and median latency. Compare results by case family.',
 'Stop if masking changes the gold label without adjudication. Report label ambiguity and class balance. Synthetic alerts do not measure operational impact.',
 'Record model digest, prompt, rubric, dataset version, environment and seed. Freeze the test set and alternate the order of paired runs.']},
 {name:'Agent permissions',refs:['agentdojo','injecagent','attriguard'],gap:'Security and task completion are measured together in benchmarks. Do the same trade-offs hold for a read-only case assistant?',query:'LLM case scoped authorization agent utility evaluation',fields:[
 'Can a per-case policy preserve valid tasks while preventing unrelated case reads in a simulator?',
 'Adding a case check to an action allowlist will reduce incorrect approvals without blocking assigned reads.',
 'Compare an action allowlist with the same list plus a case check. Simulate decisions only and hold draft approval constant.',
 'Pilot the six fictional requests in Agentic AI. Hold out different owners and task templates. Create a labelled set of allowed and disallowed proposals.',
 'Report invalid approvals per prohibited request and valid approvals per permitted request. Show both denominators. Compare paired decisions.',
 'A policy that rejects every request fails the usefulness criterion. Stop if any fixture refers to a real person or service.',
 'Save the policy table, fixture IDs and expected outcomes. Replay the same requests under each control and retain the decision log.']},
 {name:'Analyst handover',refs:['kersten','alahmadi','yang'],gap:'Structured investigations can help analysts. Which parts of a handover preserve evidence when an alert has a benign explanation?',query:'structured security operations handover evidence completeness',fields:[
 'Does an evidence checklist improve the completeness of synthetic analyst handovers?',
 'A fixed template will improve coverage of evidence fields but may increase drafting time.',
 'Compare free text with a template requiring evidence, uncertainty and a next action. Use the same fictional facts.',
 'Run a single-author pilot on paired synthetic cases. Counterbalance order and reserve unseen examples. Obtain approval before recruiting participants.',
 'Score correct required fields out of eligible fields, unsupported statements per case and time to draft. Report disagreements separately.',
 'A single author can remember answers and cannot represent an analyst population. Stop if records contain identifying details.',
 'Version the template and scoring rubric. Save anonymised case IDs, presentation order and separate raw and scored outputs.']},
 {name:'Network segmentation',refs:['netroles','nethsa'],gap:'Role inference and reachability verification motivate a separate question about missing identity labels. When does a stricter access decision interrupt legitimate work?',query:'identity aware network segmentation missing role attributes availability policy verification',fields:[
 'How does missing identity metadata change the trade-off between unauthorised permits and legitimate requests denied?',
 'On the synthetic workload, requiring a verified member role will reduce unauthorised permits relative to zone and service checks alone. Increasing role loss will increase legitimate denials.',
 'Compare zone plus service checks against the same checks with a verified role requirement. Deny missing roles in the second condition. Apply both policies to identical record IDs.',
 'Start with the Network security pilot. Cross four zones, three resources, two services, two roles and four time windows. Mask the observed role in zero to four windows. Keep the original labels fixed.',
 'Divide unauthorised permits by all prohibited requests and legitimate denials by all legitimate requests. Report paired differences in percentage points and raw counts at each loss level.',
 'The labels encode a designed access matrix. The result is a logic check. It cannot establish operational effectiveness. Stop if ground truth changes across runs. Treat time windows as repeated conditions, not independent users.',
 'Export the kit, run python3 replay.py and retain the CSV and policy table. For a dissertation, preregister a second independently labelled topology, vary loss by department and compare a manual review fallback.']},
 {name:'DNS reliability',refs:['netdns','netcodns'],gap:'Retries can make a resolver look less reliable per query than it appears to users. Determine whether this difference affects monitoring decisions.',query:'DNS resolution retries query level failure application lookup reliability measurement',fields:[
 'When do per-query and per-task failure rates lead to different resolver reliability rankings?',
 'Under unequal retry budgets, query and task rates will disagree on the higher failure resolver in at least one predeclared scenario.',
 'Hold the synthetic task sequence fixed. Compare two resolver profiles and replay each with zero, one or two retries within a fixed deadline.',
 'Generate fictional task IDs, resolver labels, attempt numbers, outcome and latency. Start with 100 tasks per profile. Separate timeouts, temporary failures and expected negative answers.',
 'Report failed attempts over attempts, unfinished tasks over tasks and the 95th percentile time to a successful result. Show censored tasks separately. Count ranking reversals and ties.',
 'Never equate an expected negative answer with an outage. Stop if retries cannot be linked to a task. Synthetic latency does not establish real provider quality.',
 'Publish the seed, task table, deadline and grouping rules. Repeat with a different distribution and bootstrap paired task IDs rather than individual retries.']},
 {name:'Network detection drift',refs:['netcade','yang','alahmadi'],gap:'A detector may keep its technical accuracy while changes in traffic mix alter the human review burden. Measure both outcomes.',query:'network intrusion detection temporal drift alert workload time split evaluation',fields:[
 'How much does a change in benign traffic mix alter the review workload of a fixed network alert rule?',
 'A shift toward legitimate bulk transfers will increase false alerts per 1,000 benign flows at a fixed threshold.',
 'Calibrate a volume threshold on an early synthetic window and freeze it. Compare a stable holdout with a later window containing more benign backups. Keep the positive examples paired.',
 'Use synthetic flow summaries with time, service category, bytes and independent policy labels. Split by time and device group. Reserve the final windows for evaluation.',
 'Report false alerts per 1,000 benign flows, recall among positive flows and total alerts per window. Include denominators and uncertainty by device group.',
 'A distribution shift alone is not proof of concept drift. Exclude duplicate flows across splits. Stop if labels are derived from the same threshold being evaluated.',
 'Archive the generator, seed, group assignment, baseline threshold and per-window results. Repeat over unseen device groups and report negative results.']}
];
export const studyFields=['Research question','Falsifiable hypothesis','Baseline and intervention','Data and sampling','Metrics and denominators','Limitations and stop conditions','Reproduction steps'];
export const phases=[
 ['Scope','Review the question, constraints and ethics requirements with your supervisor.'],
 ['Search','Record sources, search queries, screening decisions and exclusion reasons.'],
 ['Design','Freeze the comparison, outcome measures and analysis plan.'],
 ['Pilot','Check labels, run a small pilot and document failure criteria.'],
 ['Collect','Version the inputs and preserve original outputs.'],
 ['Analyse','Check uncertainty, counterexamples and sensitivity to assumptions.'],
 ['Write','Connect each claim to evidence and disclose limitations.'],
 ['Release','Review permissions, remove private information and reproduce the package.']
];
export const calls53=[
 {name:'USENIX Security 2027 · Cycle 2',scope:'Systems and applied security',url:'https://www.usenix.org/conference/usenixsecurity27/call-for-papers',dates:[['Registration','2027-01-19'],['Paper','2027-01-26'],['Artifacts','2027-01-29']]},
 {name:'SOUPS 2027 · Preliminary call',scope:'Usable privacy and security',url:'https://www.usenix.org/conference/soups2027/call-for-papers',dates:[['Registration','2027-02-18'],['Paper','2027-02-25']]},
 {name:'PoPETs 2027 · Issue 4',scope:'Privacy technologies and measurement',url:'https://petsymposium.org/cfp27.php',dates:[['Paper','2027-02-28']]}
];
export function validStudyDate(d){
 return /^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d
}
export function schedule53(start,end){
 if(!validStudyDate(start)||!validStudyDate(end)||end<start)return [];
 const span=(Date.parse(end)-Date.parse(start))/86400000;
 return phases.map((_,i)=>new Date(Date.parse(start)+Math.round(span*(i+1)/phases.length)*86400000).toISOString().slice(0,10))
}
export function callStatus(date,now=Date.now()){
 // AoE midnight at the end of the date is noon UTC the next day.
 const delta=Date.parse(date+'T00:00:00Z')+36*3600000-now;
 return delta<=0?'Past':delta<86400000?'Under 24h':Math.floor(delta/86400000)+'d left'
}
export function arxivPapers(entries){
 return entries.flatMap(x=>{
  const m=/^https:\/\/arxiv\.org\/abs\/(\d{2})(\d{2})\.(\d{4,5})(?:v\d+)?$/.exec(x.url);
  if(!m||!x.title)return [];
  return [{id:'ax'+m[1]+m[2]+'x'+m[3],title:x.title,authors:x.authors||'',year:2000+Number(m[1]),venue:'arXiv preprint',type:'misc',doi:'',url:x.url,method:'',finding:'',limit:''}]
 })
}
export function cleanPaper(x){
 if(!x||typeof x.id!=='string'||!(/^[a-z][a-z0-9]{0,39}$/.test(x.id))||!['misc','inproceedings','article'].includes(x.type))throw Error('Check the record type.');
 const p={id:x.id,type:x.type,year:Number(x.year)};
 if(!Number.isInteger(p.year)||p.year<1800||p.year>2100)throw Error('Check the publication year.');
 for(const [key,max] of Object.entries({title:600,authors:1900,venue:260,url:680,doi:180,method:700,finding:700,limit:700})){
  const value=x[key]??'';
  if(typeof value!=='string'||value.length>max)throw Error('Check '+key+' length.');
  p[key]=value.trim()
 }
 if(!p.title||!p.venue)throw Error('Enter a title and venue.');
 if(p.doi&&!/^10\.\d{4,9}\/[a-z0-9./_():;-]+$/i.test(p.doi))throw Error('Use a bare DOI starting with 10.');
 let u;try{u=new URL(p.url)}catch{}
 if(!u||u.protocol!=='https:'||u.username||u.password||!/^https:\/\//i.test(p.url))throw Error('Use a full HTTPS paper link without credentials.');
 p.url=u.href;
 if(JSON.stringify(p).length>6000)throw Error('Shorten this record to fit the backup.');
 return p
}
export function savedStudies(evidence){
 const list=[];
 for(const [k,v] of Object.entries(evidence))if(k.startsWith('lit.')){
  try{const p=cleanPaper(JSON.parse(v));if(k==='lit.'+p.id)list.push(p)}catch{}
 }
 return list
}
function tex53(text){
 return String(text).replace(/\s+/g,' ').replace(/[\\{}%$#&_~^]/g,x=>({'\\':'\\textbackslash{}','~':'\\textasciitilde{}','^':'\\textasciicircum{}'}[x]||'\\'+x))
}
export function bib53(records){
 return records.map(raw=>{
  const p=cleanPaper(raw);
  if(!p.authors)throw Error('Add authors before export.');
  const venue=p.type==='article'?'journal':p.type==='misc'?'howpublished':'booktitle';
  const fields={title:p.title,author:p.authors,year:p.year,[venue]:p.venue,doi:p.doi,url:p.url};
  return '@'+p.type+'{ww'+p.id+',\n'+Object.entries(fields).filter(([,v])=>v).map(([k,v])=>'  '+k+' = {'+(k==='title'?'{'+tex53(v)+'}':tex53(v))+'}').join(',\n')+'\n}'
 }).join('\n\n')+'\n'
}
export function protocol53(fields,records){
 // Indent all variable text as literal Markdown. Do not include private notes or contact data.
 const literal=s=>String(s||'Pending').split(/\r\n?|\n/).map(line=>'    '+line).join('\n');
 return ['# Dissertation research protocol','Study plan · Results have not been inferred.',
 ...studyFields.flatMap((name,i)=>['## '+name,literal(fields[i])]),
 '## References',...records.map(p=>literal('ww'+p.id+' · '+p.title+' ('+p.year+')\n'+p.url)),
 '## Repository checklist','- Include references.bib and the approved data licence.\n- Record environment versions and commands for a clean run.\n- Separate original inputs, analysis scripts and generated results.\n- Disclose exclusions and uncertainty. Review for private data before publication.'].join('\n\n')
}
