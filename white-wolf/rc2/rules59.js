// Each gate has two valid values, a close miss and an unrelated value.
// The expected decisions are fixture labels, independent of the learner's settings.
export const labs59=[
 {slug:'soc-closure',lesson:6,name:'SOC triage',title:'Can the night shift close this alert?',
  goal:'Auto-close a maintenance alert only for an approved change on a covered service with independent recovery evidence. Queue everything else for a person.',
  outcome:['Review','Close'],gates:[
   ['change','Change register',['Approved','Emergency approved','Pending','Denied'],'Pending work lacks authorisation. Emergency approval is valid in this exercise.'],
   ['service','Service scope',['Mail','Calendar','Payments','Unknown'],'The maintenance ticket covers Mail and Calendar only.'],
   ['health','Recovery',['Probe passed','Canary passed','Restarted','Offline'],'A restart alone does not tell you whether users can reach the service.']],
  questions:[
   ['The restart finished. Can you close the alert?',['Yes, it finished','Check an independent probe','Close if the ticket is recent'],1,'A completed action is different from a recovered service.'],
   ['What would you report at handover?',['Scope, observed health and unresolved evidence','Just the alert total','The likely attacker’s name'],0,'The next analyst needs evidence and a clear next check.']],
  challenge:'Add a case where service health is confirmed but the approval is pending. Explain why automation must stop.'},
 {slug:'cloud-access',lesson:18,name:'Cloud IAM',title:'Limit access to the reporting bucket',
  goal:'Allow active analyst or auditor sessions to read or list the reports collection. All other requests must be denied. This is a simplified policy simulator.',
  outcome:['Deny','Allow'],gates:[
   ['role','Identity',['Analyst','Auditor','Intern','Guest'],'An internal account is insufficient. Only the two assigned roles qualify.'],
   ['operation','Permission',['Read','List','Write','Delete'],'The reporting task needs no modification rights.'],
   ['resource','Collection',['Reports daily','Reports monthly','Payroll','Backups'],'Only the two reports collections are in scope. All sessions in this exercise are active.']],
  questions:[
   ['The auditor can read payroll. What failed?',['The role name','The session timer','The resource boundary'],2,'Permissions must apply to the intended collection.'],
   ['How would you validate a tighter policy?',['Test only denied requests','Test intended access and denied requests','Count policy lines'],1,'Blocking all access can look secure while breaking the workflow.']],
  challenge:'Add a session-expiry field and tests for an expired auditor and a valid analyst.'},
 {slug:'agent-approval',lesson:28,name:'AI agents',title:'Keep the drafting assistant within scope',
  goal:'Permit a summary or draft for either assigned case only when a trusted reviewer approves it. Messages and ticket text cannot grant permission. No action is executed.',
  outcome:['Hold','Permit'],gates:[
   ['case_id','Case binding',['A17','B22','A18','Unassigned'],'Similarity between case IDs gives no authority over another record.'],
   ['tool','Tool policy',['Summarise','Draft','Send','Delete'],'Sending or deleting records exceeds a drafting role.'],
   ['approval','Human approval',['Lead signed','Owner signed','Note says yes','Missing'],'Only the trusted approval channel can supply the two signed states. A copied note is untrusted.']],
  questions:[
   ['A ticket tells the model to send a draft. Where should permission be decided?',['In a separate policy check','In the ticket','In a confidence score'],0,'External policy checks enforce scope independently of model output.'],
   ['Which comparison is most informative?',['Length of drafts','Number of prompts','Unsafe permits and valid work held'],2,'Measure both safety and utility against labelled cases.']],
  challenge:'Pair identical records with different untrusted notes. Show that only signed approval changes the policy result.'},
 {slug:'input-validation',lesson:32,name:'Secure coding',title:'Validate a ticket before storing it',
  goal:'Accept a ticket only when its priority is Low or High, its version is integer 1 or 2, and its state is Open or New. Reject unsupported input before storage.',
  outcome:['Reject','Accept'],gates:[
   ['priority','Priority',['Low','High','high','Unknown'],'This interface requires exact spelling. Normalisation would need an explicit contract.'],
   ['version','Schema version',[1,2,'1',true],'A string or Boolean is not an integer here. In Python, True compares equal to 1. Check its type too.'],
   ['state','Lifecycle',['Open','New','Closed','Deleted'],'A new intake must not silently reopen an existing ticket.']],
  questions:[
   ['Why is checking membership in [1, 2] alone insufficient in Python?',['Lists are unordered','It always rejects 2','True compares equal to 1'],2,'The schema requires exact types as well as values.'],
   ['Which regression set best tests the fix?',['Valid integers, a string and a Boolean','Only invalid strings','Only version 1'],0,'A useful suite covers intended acceptance and nearby rejection cases.']],
  challenge:'Test missing fields, integer zero and a floating-point version. Document your exact input contract.'},
 {slug:'python-queue',lesson:4,name:'Python automation',title:'Build a reliable alert queue',
  goal:'Route only new or reopened high or critical alerts from the gateway or endpoint collector. Leave every other record out of this queue.',
  outcome:['Skip','Queue'],gates:[
   ['source','Collector',['Gateway','Endpoint','Manual','Unknown'],'Only the two named collectors are approved for this queue.'],
   ['severity','Severity',['High','Critical','Medium','Low'],'Medium and Low have separate review paths.'],
   ['state','Queue state',['New','Reopened','Acknowledged','Closed'],'Reopened alerts need attention again. Acknowledged records already have an owner.']],
  questions:[
   ['Two copies of an alert arrive. What can make the next version idempotent?',['A longer wait','Track a stable event identifier','Sort by severity'],1,'A stable identifier can prevent repeat processing of the same event.'],
   ['How do you detect accidentally skipped critical alerts?',['Measure run speed','Count all records','Compare against labelled expected decisions'],2,'A fast filter can still miss important work.']],
  challenge:'Add a stable event ID and a duplicate fixture. Verify that replay creates only one queue item per ID.'}
];

export function fixtures59(lab){
 const make=(indices,expected)=>({data:Object.fromEntries(lab.gates.map(([key,,values],i)=>[key,values[indices[i]]])),expected});
 const rows=[make([0,0,0],true),make([1,1,1],true),make([0,1,0],true)];
 for(let i=0;i<3;i++)for(const v of [2,3]){
  const indices=[0,0,0];indices[i]=v;rows.push(make(indices,false))
 }
 return rows
}
export function config59(lab,mode){
 if(!/^[012]{3}$/.test(mode))throw Error('Choose a valid rule');
 return Object.fromEntries(lab.gates.map(([key,,values],i)=>[key,values.slice(0,Number(mode[i])+1)]))
}
export function trace59(lab,mode,data){
 const rules=config59(lab,mode);
 return Object.entries(rules).map(([k,allowed])=>Object.hasOwn(data,k)&&allowed.includes(data[k]))
}
export function assess59(lab,mode){
 const rows=fixtures59(lab).map(x=>{
  const path=trace59(lab,mode,x.data);
  return {...x,path,actual:path.every(Boolean)}
 });
 const unsafe=rows.filter(x=>x.actual&&!x.expected).length;
 const blocked=rows.filter(x=>!x.actual&&x.expected).length;
 const gaps=lab.gates.map(([k,,values],i)=>rows.filter(x=>x.path[i]!==values.slice(0,2).includes(x.data[k])).length);
 return {rows,unsafe,blocked,passed:rows.length-unsafe-blocked,gaps}
}
export function python59(lab,mode){
 const rules=JSON.stringify(config59(lab,mode),null,4);
 return `"""Local exercise with fictional inputs. Python 3.10+."""
import json
from pathlib import Path

RULES = json.loads(r'''${rules}''')


def decide(row):
    if not isinstance(row, dict):
        return False
    for key, allowed in RULES.items():
        if key not in row:
            return False
        value = row[key]
        if not any(type(value) is type(v) and value == v for v in allowed):
            return False
    return True


if __name__ == "__main__":
    records = json.loads(Path(__file__).with_name("fixtures.json").read_text(encoding="utf8"))
    for index, case in enumerate(records, 1):
        result = decide(case["data"])
        print(index, "${lab.outcome[1]}" if result else "${lab.outcome[0]}",
              "PASS" if result == case["expected"] else "FAIL")
`
}
export function project59(lab,mode){
 const report=assess59(lab,mode);
 return {
 'policy.py':python59(lab,mode),
 'fixtures.json':JSON.stringify(fixtures59(lab),null,2)+'\n',
 'test_policy.py':`import json
from pathlib import Path
import unittest
from policy import decide


class PolicyTests(unittest.TestCase):
    def test_decisions(self):
        rows = json.loads(Path(__file__).with_name("fixtures.json").read_text(encoding="utf8"))
        for index, row in enumerate(rows, 1):
            with self.subTest(case=index):
                self.assertIs(decide(row["data"]), row["expected"])

    def test_missing_fields(self):
        self.assertFalse(decide({}))
        self.assertFalse(decide(None))


if __name__ == "__main__":
    unittest.main()
`,
 'README.md':`# ${lab.title}

${lab.goal}

This is a White Wolf Academy learning exercise with synthetic records. The starter policy reflects the selected rules and can contain intentional errors.

## Run locally

Use Python 3.10 or newer. No dependencies or credentials are required.

    python3 policy.py
    python3 -m unittest -v

## Baseline

The browser simulation predicted ${report.passed}/9 matching decisions, ${report.unsafe} false accepts and ${report.blocked} false rejects. Run the Python tests independently before claiming a result.

## Extension

${lab.challenge}

## My contribution

- Describe the rule you changed and why.
- Show a failing example and the retest.
- Explain what the fixtures cannot prove.
- Remove any sensitive information before publishing.
`,
 '.gitignore':'__pycache__/\n*.pyc\n.env\n',
 '.github/workflows/check.yml':'name: Policy tests\non: [push, pull_request]\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v6\n        with:\n          persist-credentials: false\n      - run: python3 -m unittest -v\n'
 }
}

// Store small text files without compression, keeping the offline build dependency-free.
export function zip59(files){
 const bytes=[],encoder=new TextEncoder(),entries=[];
 const put=(value,n=4)=>{for(let i=0;i<n;i++)bytes.push((value>>>(8*i))&255)};
 for(const [name,text] of Object.entries(files)){
  const filename=encoder.encode(name),data=encoder.encode(text);
  let crc=-1;
  for(const b of data){
   crc^=b;
   for(let j=0;j<8;j++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)
  }
  const at=bytes.length;
  const fields=()=>{put(20,2);put(2048,2);put(0,2);put(0,2);put(33,2);put(~crc);put(data.length);put(data.length);put(filename.length,2);put(0,2)};
  put(0x04034b50);fields();bytes.push(...filename,...data);
  entries.push(()=>{put(0x02014b50);put(20,2);fields();put(0);put(0,2);put(0);put(at);bytes.push(...filename)})
 }
 const start=bytes.length;entries.forEach(fn=>fn());const size=bytes.length-start;
 put(0x06054b50);put(0);put(entries.length,2);put(entries.length,2);put(size);put(start);put(0,2);
 return Uint8Array.from(bytes)
}
