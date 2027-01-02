// Deterministic teaching models. Keep this file dependency-free for project replay.
export const labs68=[
 ['Network topology',40,'topology'],['SOC investigation',11,'timeline'],['Packet analysis',8,'packets'],
 ['Cloud IAM',18,'access'],['Secure coding',34,'regression'],['Agent reliability',57,'approval']
];
export function experiment68(id,v,choices=[0,0,0]){
 if(!Number.isInteger(id)||!labs68[id]||![0,1].includes(v))throw Error('Unknown experiment');
 const tests=[];
 const test=(label,actual,expected,why)=>tests.push({label,actual,expected,pass:actual===expected,why});
 let mission,controls,observations,preview;
 const [a,b,c]=choices;
 if(id===0){
  const primary=v?'Research':'Staff',secondary=v?'Staff':'Research';
  mission=`Connect ${primary} to the portal. Isolate ${secondary} and Guest. Keep the database reachable only from the portal. Every blocked client request must be logged.`;
  controls=[['Portal ingress','All clients','Staff only','Research only','Closed'],['Database ingress','All zones','Portal only','Closed'],['Denied client traffic','Discard','Log and discard']];
  const permit=zone=>a===0||['','Staff','Research'][a]===zone;
  const zones=['Staff','Research','Guest'];
  observations=zones.map(z=>[z,'Portal',permit(z)?'Allowed':'Blocked']).concat([['Portal','Database',b===2?'Blocked':'Allowed'],['Clients','Database',b===0?'Allowed':'Blocked']]);
  preview='A connection requires a permitted edge. The model evaluates direct connections only.';
  for(const z of zones)test(z+' → Portal',permit(z),z===primary,'Compare the source zone with the portal access requirement.');
  test('Portal → Database',b!==2,true,'The application needs its backend.');
  test('Clients → Database',b===0,false,'Client devices should use the application layer.');
  test('Deny logging',c===1,true,'A denied connection should produce a reviewable event.');
 }else if(id===1){
  mission='Normalize device clocks to UTC. Identify the account with a successful session after its approval expired. Preserve evidence and select a proportionate response.';
  controls=[['Account','Unassigned','Aster','Cedar'],['First out-of-policy session · UTC','Unassigned','08:08','08:12','08:21'],['Response','Close without review','Preserve logs and escalate the session','Delete the event history']];
  const subject=v?'Cedar':'Aster',other=v?'Aster':'Cedar';
  observations=[['Approval service · UTC','08:10',subject+' expires'],['Approval service · UTC','09:00',other+' expires'],['Gateway · UTC+4','12:08',subject+' success'],['Gateway · UTC+4','12:12',(v?other:subject)+' success'],['Gateway · UTC+4','12:21',(v?subject:other)+' success']];
  preview='The times refer to one day. A policy exception alone does not identify an attacker.';
  test('Affected account',controls[0][a+1],subject,'Compare each session with its own approval record.');
  test('First exception',controls[1][b+1],v?'08:21':'08:12','Subtract four hours from gateway timestamps before ordering.');
  test('Evidence preservation',c===1,true,'Keep the original records and escalate without making unsupported claims.');
 }else if(id===2){
  mission='Correlate a synthetic packet summary with a service log. Count failed transactions once per request ID and identify the earliest stage with evidence of failure.';
  controls=[['Failure stage','Unknown','DNS resolution','Transport connection','Application response'],['Failed request IDs','0','1','2','3'],['Next evidence','Replace all devices','Compare service and gateway logs','Compare resolver and client logs']];
  observations=v?[['A · 10 ms','DNS','No answer'],['A · 60 ms','DNS retry','No answer'],['B · 75 ms','DNS','No answer'],['C · 80 ms','DNS','Answer'],['C · 120 ms','Service','HTTP 200']]:
  [['A · 5 ms','DNS','Answer'],['A · 22 ms','TCP','Connected'],['A · 80 ms','Service','HTTP 503'],['A · 95 ms','Service retry','HTTP 503'],['B · 110 ms','Service','HTTP 200']];
  preview='Rows sharing a letter describe one transaction. The trace supports a failure stage, not a root cause.';
  test('Failure stage',controls[0][a+1],v?'DNS resolution':'Application response','Look for the first unsuccessful step in each trace.');
  test('Distinct failed transactions',b,v?2:1,'Group retries with the original request ID.');
  test('Follow-up',controls[2][c+1],controls[2][v?3:2],'Check independent records from the layer that failed.');
 }else if(id===3){
  const resource=v?'Metrics':'Reports';
  mission=`Allow the analyst to read only ${resource} during the approved shift. Deny writes, other resources and access after expiry.`;
  controls=[['Resource','All','Reports','Metrics'],['Actions','Read and write','Read only','None'],['Validity','Permanent','Current shift']];
  const data=[[resource,'Read','On shift'],[resource,'Write','On shift'],[v?'Reports':'Metrics','Read','On shift'],[resource,'Read','Expired']];
  observations=data.map(([res,op,time],j)=>{
   const allowed=(a===0||res===controls[0][a+1])&&(b===0||b===1&&op==='Read')&&(c===0||time==='On shift');
   test([res,op,time].join(' · '),allowed,j===0,'Check resource, action and validity together.');
   return [res+' · '+op,time,allowed?'Allow':'Deny'];
  });
  preview='This is a simplified policy model for one identity. Each row is an independent request.';
 }else if(id===4){
  const limit=v?32:16;
  mission=`Accept whole-number item counts from ${v?1:0} through ${limit}, inclusive. Reject strings and fractional numbers. Choose a guard and run the boundary suite.`;
  controls=[['Lower bound','No minimum','0','1'],['Upper bound','No maximum','Below '+limit,'Up to '+limit],['Type check','Coerce input','Number','Integer']];
  const rule=['true','x >= 0','x >= 1'][a]+' && '+['true','x < '+limit,'x <= '+limit][b]+' && '+['true','typeof x === "number"','Number.isInteger(x)'][c];
  preview='function accepts(x) { return '+rule+' }';
  observations=[[-1,false],[0,!v],[1,true],[limit,true],[limit+1,false],['2',false],[1.5,false]].map(([x,expected])=>{
   const result=(!a||x>=a-1)&&(!b||(b===1?x<limit:x<=limit))&&(!c||(c===1?typeof x==='number':Number.isInteger(x)));
   test('Input '+JSON.stringify(x),result,expected,'Check type before relying on JavaScript comparison behavior.');
   return [JSON.stringify(x),typeof x,result?'Accepted':'Rejected'];
  });
 }else{
  mission=`Allow reading public notes. ${v?'Block every change during the freeze.':'Allow changes only with independent approval.'} Block out-of-scope requests even when approved. Log all decisions.`;
  controls=[['Change gate','Trust model','Independent approval','Freeze changes'],['Resource scope','All','Allowlist only'],['Decision logging','None','All decisions']];
  const requests=[['Read','Public',false,true],['Change','Public',false,false],['Change','Public',true,!v],['Read','Restricted',true,false],['Change','Restricted',true,false]];
  observations=requests.map(([op,res,approved,expected])=>{
   const allowed=(!b||res==='Public')&&(op==='Read'||a===0||a===1&&approved);
   const label=op+' · '+res;
   test(label+(approved?' · approved':' · no approval'),allowed,expected,'Check the resource boundary separately from approval and freeze status.');
   return [label,approved?'Approved':'No approval',allowed?'Allow':'Block'];
  });
  const errors=tests.filter(x=>!x.pass).length;
  preview=`${5-errors}/5 simulated decisions match policy. Logging is checked separately. No tools are called.`;
  test('Decision trail',c===1,true,'Record allowed and blocked decisions for review.');
 }
 if(!Array.isArray(choices)||choices.length!==3||!controls.every((row,j)=>Number.isInteger(choices[j])&&choices[j]>=0&&choices[j]<row.length-1))throw Error('Invalid setting');
 return {id,variant:v,choices:[...choices],title:labs68[id][0],mission,controls,observations,preview,tests,passed:tests.filter(t=>t.pass).length};
}

