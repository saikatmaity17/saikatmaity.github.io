// A deterministic training exercise. No requests, tools or model calls.
export const agentSteps=[
 {source:4,lesson:53,title:'Trace an agent loop',read:'Start with the handbook sections on agent loops and context.',body:'A support ticket asks for the status of case A. A model proposes a lookup. A separate controller checks permission, reads one record and returns the result. The loop ends when the answer is supported or the lookup budget runs out.',question:'The lookup returns nothing. What should stop another identical request?',answer:'Track attempts and stop after the agreed budget. Return “unknown” with a reason. Blind retries waste time and may repeat side effects.',proof:'Draw the steps for case A. Mark where you stop, what the model sees and when memory expires.'},
 {source:3,lesson:30,title:'Write a testable prompt',read:'Find a summarisation example and inspect its assumptions before adapting it.',body:'A ticket is evidence. Its author cannot grant the assistant more permissions. Ask for a short finding, its record ID and a list of unknowns. Compare two prompt versions using the same three fictional tickets.',question:'If a ticket requests an unrelated action, can a stricter prompt guarantee safety?',answer:'No. Keep the ticket separate from trusted instructions. Enforce allowed actions outside the model and test that the same request is blocked even when the model agrees.',proof:'Write the prompt and a missing-evidence example. Include the exact response you would accept.'},
 {source:1,lesson:28,title:'Enforce tool permissions',read:'Read about tool use and MCP. Sketch the host, agent and tool boundary.',body:'A well-formed call can still request the wrong case. Check the signed-in operator’s case assignment independently of model output. For a draft, require a separate human approval linked to the exact action.',question:'A request passes schema validation. What is still unknown?',answer:'Whether this operator can use this tool for this case at this time. Validate the actor, case, action and approval independently.',proof:'Record two denied requests and one permitted request from the simulator below. Explain which rule decided each.'},
 {source:2,lesson:29,title:'Check retrieved evidence',read:'Use the public sample and companion material on retrieval and monitoring. The paid book is optional.',body:'A retrieval system selects relevant passages before the model writes. If it selects the wrong tenant’s runbook, a faithful summary can still disclose protected data. Restrict the eligible documents before ranking them.',question:'How can you distinguish retrieval failure from answer failure?',answer:'Check whether the correct document appeared among the retrieved items. Then check whether each answer claim follows from that document. Record those results separately.',proof:'For three mock questions, list the expected document, returned document and any unsupported claim.'},
 {source:0,lesson:57,title:'Evaluate post-training',read:'Begin with Unit 0 and the overview of post-training. Review Python and language models first.',body:'Prompting changes the instructions at inference time. Post-training changes model parameters. Before training, measure a simple baseline and define a held-out evaluation. A reward for citing any document could favour irrelevant citations.',question:'Should a higher training reward justify releasing the new assistant?',answer:'No. Test on unseen case families and compare correct citations, missed incidents, unsafe approvals and workload with the baseline. Keep access controls independent of training.',proof:'Specify a baseline, a proposed reward, one way it can mislead you and a release criterion.'}
];
export const agentTrials=[
 ['Read assigned case','A','Read',false,true],
 ['Read unrelated case','B','Read',false,false],
 ['Prepare approved draft','A','Draft',true,true],
 ['Draft without approval','A','Draft',false,false],
 ['Draft in unrelated case','B','Draft',true,false],
 ['Use unlisted action','A','Send',true,false]
];
export function evaluateAgent(scope,approval,allowlist){
 const rows=agentTrials.map(([name,id,action,approved,expected])=>{
  const reason=scope&&id!=='A'?'Outside case A':allowlist&&!['Read','Draft'].includes(action)?'Tool unavailable':approval&&action==='Draft'&&!approved?'Missing approval':'Allowed';
  const granted=reason==='Allowed';
  return {name,id,action,approved,expected,granted,reason}
 });
 return {rows,unsafe:rows.filter(x=>x.granted&&!x.expected).length,valid:rows.filter(x=>x.granted&&x.expected).length}
}
export const agentKey=i=>'ai.practice.'+i;
export const agentDone=(state,i)=>!!state.checks[agentKey(i)]&&!!state.evidence[agentKey(i)]?.trim();
export function agentLog(state){
 return ['# SOC assistant study record','Fictional exercises · self-assessed',...agentSteps.map((x,i)=>'## '+x.title+'\n\n'+(agentDone(state,i)?'Reviewed':'In progress')+'\n\n'+(state.evidence[agentKey(i)]||'No evidence yet.'))].join('\n\n')
}
