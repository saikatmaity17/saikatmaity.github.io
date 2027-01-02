import {zip59} from './rules59.js';
import {studyPaths,protocol53,bib53} from './scholar.js';

// The reference policy is intentionally independent of the two decision functions.
export const axesNet=[
 ['Staff','Lab','Operations','Guest'],
 ['Portal','Research store','Management'],
 ['HTTPS','SSH'],['Member','Visitor']
];
const goldNet=new Set(['Staff|Portal|HTTPS|Member','Lab|Research store|HTTPS|Member','Operations|Management|SSH|Member']);
export function simulateNet(loss){
 if(!Number.isInteger(loss)||loss<0||loss>4)throw Error('Choose zero to four missing windows');
 const rows=[];
 for(let window=1;window<=4;window++)
 for(const zone of axesNet[0])for(const resource of axesNet[1])
 for(const service of axesNet[2])for(const role of axesNet[3]){
  const observed=window<=loss?'Unknown':role;
  const expected=goldNet.has([zone,resource,service,role].join('|'));
  const baseline=({Staff:'Portal',Lab:'Research store',Operations:'Management'})[zone]===resource&&service===(resource==='Management'?'SSH':'HTTPS');
  const strict=baseline&&observed==='Member';
  rows.push({id:rows.length+1,window,zone,resource,service,role,observed,expected,baseline,strict})
 }
 function count(k){
  const allowed=rows.filter(x=>x.expected).length;
  return {allowed,prohibited:rows.length-allowed,unsafe:rows.filter(x=>x[k]&&!x.expected).length,blocked:rows.filter(x=>!x[k]&&x.expected).length}
 }
 return {rows,baseline:count('baseline'),strict:count('strict')}
}
export function csvNet(rows){
 return [Object.keys(rows[0]).join(','),...rows.map(x=>Object.values(x).join(','))].join('\n')+'\n'
}
const replayNet=`"""White Wolf network pilot. Local synthetic data only. Python 3.10+."""
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
VALID = {("Staff", "Portal", "HTTPS", "Member"),
         ("Lab", "Research store", "HTTPS", "Member"),
         ("Operations", "Management", "SSH", "Member")}


def replay():
    with (ROOT / "flows.csv").open(encoding="utf8", newline="") as source:
        rows = list(csv.DictReader(source))
    with (ROOT / "settings.json").open(encoding="utf8") as source:
        settings = json.load(source)
    missing = settings["missing_windows"]
    if type(missing) is not int or not 0 <= missing <= 4:
        raise ValueError("Bad loss level")
    if len(rows) != 192 or len({r["id"] for r in rows}) != 192:
        raise ValueError("Expected 192 unique IDs")
    scores = {key: dict(allowed=0, prohibited=0, unsafe=0, blocked=0)
              for key in ("baseline", "strict")}
    for r in rows:
        link = (r["zone"], r["resource"], r["service"])
        truth = (*link, r["role"]) in VALID
        role = "Unknown" if int(r["window"]) <= missing else r["role"]
        base = link in {v[:3] for v in VALID}
        decisions = dict(expected=truth, baseline=base, strict=base and role == "Member")
        if role != r["observed"] or any(str(v).lower() != r[k] for k, v in decisions.items()):
            raise ValueError("Decision mismatch on row " + r["id"])
        for name, counts in scores.items():
            counts["allowed" if truth else "prohibited"] += 1
            counts["unsafe"] += int(decisions[name] and not truth)
            counts["blocked"] += int(not decisions[name] and truth)
    if scores != settings["scores"]:
        raise ValueError("Aggregate mismatch")
    return scores


if __name__ == "__main__":
    print(json.dumps(replay(), indent=2))
`;
export function kitNet(loss,papers){
 const {rows,baseline,strict}=simulateNet(loss),p=studyPaths[3];
 const refs=p.refs.map(id=>papers.find(x=>x.id===id));
 return zip59({
 'README.md':`# Network segmentation pilot

This exercise checks a designed rule table. No packets or credentials are used. It does not measure effectiveness on a deployed network.

Run in this folder with Python 3.10 or newer.

    python3 replay.py

On Windows use py -3 replay.py. A mismatch stops the replay. The script reads flows.csv and checks each decision against a separate Python implementation, then compares totals with settings.json.

## Reference matrix

Only these three member requests should pass in each window.

| Zone | Destination | Service |
| --- | --- | --- |
| Staff | Portal | HTTPS |
| Lab | Research store | HTTPS |
| Operations | Management | SSH |

All other combinations are prohibited. The baseline checks zone, destination and service. The stricter rule also requires an observed Member role. The true role never changes. Only the observed role is masked in the first ${loss} of four windows.

## Results for this export

| Policy | Prohibited allowed / 180 | Legitimate denied / 12 |
| --- | --- | --- |
| Baseline | ${baseline.unsafe} | ${baseline.blocked} |
| Role required | ${strict.unsafe} | ${strict.blocked} |

These are repeated fictional conditions, not 192 independent people. Revisit Network security in the Academy and export different loss levels to compare. The design guarantees that the policy with a role check cannot grant extra requests. Report this constraint. Use a separate independently labelled population for research beyond a logic check.

See protocol.md for a proposed extension and references.bib for the starting literature. No private notes are included.
`,
 'flows.csv':csvNet(rows),'replay.py':replayNet,'settings.json':JSON.stringify({missing_windows:loss,scores:{baseline,strict}},null,2),
 'references.bib':bib53(refs),'protocol.md':protocol53(p.fields,refs)
 })
}
