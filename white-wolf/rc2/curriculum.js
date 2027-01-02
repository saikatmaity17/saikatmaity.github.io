export const weeks = [
  {
    "i": 0,
    "title": "Linux security essentials",
    "t": 0,
    "ids": [
      "linux",
      "shell",
      "lum"
    ],
    "idea": "Linux assigns file permissions to the owner, group and everyone else. Read, write and execute are separate rights.",
    "lab": "In a disposable Linux folder run touch sample.txt, chmod 640 sample.txt and ls -l sample.txt. Label the three permission groups and save the output.",
    "q": "Who can edit a regular file with mode 640 under ordinary mode bits?",
    "a": "Only the owner has a write bit. Group members can read and others have no rights.",
    "b": "The group can edit because it can read.",
    "level": 0,
    "pre": null,
    "why": "A payroll export can be safe in one folder and unreadable to the analyst who needs it in another.",
    "advanced": "For an ordinary user, the kernel checks search permission on each parent directory during path resolution. A regular file’s read bit only helps once the user can reach it. Extended access control lists can also affect the outcome.",
    "flow": [
      "User identity",
      "Directory traversal",
      "File decision"
    ],
    "example": "A team member belongs to the file’s group. Mode 640 grants group read access, but a 700 parent owned by someone else stops the lookup.",
    "failure": "A review considers the final file in isolation and wrongly promises access.",
    "research": "How much does including parent directories improve a permission audit?",
    "answer": "Construct 24 offline permission examples with fixed group membership and no extended rules. Compare file-only and full-path predictions with observed reads as the intended ordinary user. Count false grants and false denials separately.",
    "project": "linux-security-health-check",
    "caseId": "unix",
    "video": "guide-f3",
    "readings": []
  },
  {
    "i": 1,
    "title": "Windows administration",
    "t": 0,
    "ids": [
      "powershell",
      "wsl"
    ],
    "idea": "A process is a running program. Windows can record events about services, sign-ins and failures. PowerShell works with objects.",
    "lab": "On your own Windows system use Get-Process to select Name and Id. Compare two snapshots and redact identifying values.",
    "q": "Why store a process ID with its name and timestamp?",
    "a": "Several processes can share a name and IDs can later be reused.",
    "b": "A name always identifies one running instance.",
    "level": 0,
    "pre": 0,
    "why": "An incident timeline can point at the wrong application if Windows reuses a process identifier.",
    "advanced": "Correlate host, process ID and creation time. A process observed later under the same ID may be a different instance. PowerShell lets you retain typed fields before deciding how to display them.",
    "flow": [
      "Host snapshot",
      "Process identity",
      "Event timeline"
    ],
    "example": "A fictional editor with ID 412 closes at 10:00. A backup service receives 412 at 10:05. The 10:06 event needs the second identity.",
    "failure": "A join on the numeric ID alone assigns the service event to the editor.",
    "research": "Does adding start time improve process attribution under identifier reuse?",
    "answer": "Label synthetic process lifetimes and generate matching events. Compare ID-only and lifetime-aware joins as the proportion of reused IDs rises. Report wrong assignments and unresolved events, including a run with clock skew.",
    "project": "windows-logon-journal",
    "caseId": "windows",
    "video": "guide-f4",
    "readings": []
  },
  {
    "i": 2,
    "title": "Networks and name resolution",
    "t": 0,
    "ids": [
      "net",
      "dns",
      "wireshark"
    ],
    "idea": "TCP carries ordered bytes between endpoints. DNS maps names to records. A VPN protects a path between tunnel endpoints.",
    "lab": "Sketch DNS lookup, TCP setup and a web request on your own desktop. Mark which observations would change inside a VPN.",
    "q": "Does a successful DNS reply prove a service is online?",
    "a": "No. A record can exist when the service is unavailable.",
    "b": "Yes. The DNS server tests each connection.",
    "level": 0,
    "pre": 0,
    "why": "A user may report a broken website even when every lookup succeeds. Separating network layers makes diagnosis faster.",
    "advanced": "A resolver can answer from cache until its recorded lifetime expires. A switch forwards frames within a local network, while a router chooses a path between networks. A TCP connection tests a different part of the journey from the lookup.",
    "flow": [
      "Resolver answer",
      "Routed path",
      "Service connection"
    ],
    "example": "A fictional office moves a portal. Two clients see different addresses while one cached record is still valid.",
    "failure": "Treating one cached answer as the current authoritative record obscures a normal transition.",
    "research": "Can cached answers explain most failures during a planned migration?",
    "answer": "Simulate clients with different cache ages and known routing states. Compare lookup-only classification with lookup plus connection outcomes. Count incorrect diagnoses by cache age and repeat with a simulated route outage.",
    "project": "dns-change-diary",
    "caseId": "network",
    "video": "guide-f5",
    "readings": [
      "guide-c29"
    ]
  },
  {
    "i": 3,
    "title": "HTTP, TLS and cryptography",
    "t": 0,
    "ids": [
      "http",
      "tls"
    ],
    "idea": "HTTP defines request and response semantics. TLS adds confidentiality, integrity and typically server authentication. Hashes alone do not establish sender identity.",
    "lab": "Use browser details for your own local demonstration page or a documentation site. Draw the certificate issuer, hostname and validity window. Compare a hash with a signature.",
    "q": "What does a trusted matching certificate help verify?",
    "a": "The server identity for a hostname when the chain and validity checks pass.",
    "b": "That all content on the site is safe.",
    "level": 1,
    "pre": 2,
    "why": "A secure connection protects information in transit, but the receiving application still decides who may view it.",
    "advanced": "Separate certificate validation, transport protection and application policy. Verify the requested hostname, trust chain and validity period. A successful TLS handshake alone says little about the permissions associated with a web session.",
    "flow": [
      "Server identity",
      "TLS channel",
      "HTTP response"
    ],
    "example": "A billing page loads securely. A signed-in trainee still receives an HTTP 403 response when requesting an administrator report.",
    "failure": "A green transport check is mistaken for a review of the application’s access rules.",
    "research": "Which health checks distinguish certificate issues from application refusals?",
    "answer": "Build a table of fictional connection outcomes including expired certificates, valid connections, 403 responses and timeouts. Compare a single up/down indicator with a layered decision tree. Report the confusion matrix and unresolved cases.",
    "project": "certificate-renewal-calendar",
    "caseId": "session",
    "video": "messer",
    "readings": [
      "guide-c0",
      "guide-ow19"
    ]
  },
  {
    "i": 4,
    "title": "Python, Bash and Git",
    "t": 0,
    "ids": [
      "python",
      "shell",
      "git"
    ],
    "idea": "A list preserves sequence. A dictionary maps keys to values. Git commits preserve reviewable versions of a change.",
    "lab": "Count three invented log levels with a Python dictionary. Run twice from Bash, commit the script and document the expected counts.",
    "q": "What should happen for a new severity label?",
    "a": "Handle it explicitly or count it under a documented unknown category.",
    "b": "Drop it silently to keep the report stable.",
    "level": 0,
    "pre": 0,
    "why": "Analysts need to explain why a report changed when the same records are processed twice.",
    "advanced": "Define what makes an event unique before counting it. Use a dictionary for counts, preserve source order separately when it matters and record the Git revision beside the input version. A command wrapper should pass failure status to its caller.",
    "flow": [
      "Input records",
      "Python counter",
      "Versioned report"
    ],
    "example": "Events A, A and B produce three deliveries and two distinct identifiers. Both totals are useful if named clearly.",
    "failure": "Counting repeated deliveries as independent incidents inflates workload estimates.",
    "research": "When does deduplication incorrectly merge distinct events?",
    "answer": "Generate labelled deliveries with controlled duplicates and reused identifiers across two sources. Compare keys based on ID alone and on source plus ID. Measure false merges, missed duplicates and processing time as volume increases.",
    "project": "git-release-review",
    "caseId": "retry",
    "video": "guide-f8",
    "readings": []
  },
  {
    "i": 5,
    "title": "Data and isolated systems",
    "t": 0,
    "ids": [
      "sql",
      "docker"
    ],
    "idea": "SQL groups rows by fields. A virtual machine runs its own OS kernel. Containers generally share a host kernel.",
    "lab": "Diagram OS, storage and process boundaries. Create an offline events table and count rows per service with GROUP BY. Repeat with a duplicate.",
    "q": "Does an extra event row prove a second incident?",
    "a": "No. Compare event identifiers and collection paths first.",
    "b": "Yes. Every row is a separate incident.",
    "level": 1,
    "pre": 4,
    "why": "A restored database can start successfully even when a required set of records is missing.",
    "advanced": "Container lifetime and persistent storage lifetime are separate. Declare which volumes hold state, then verify recovery using row identities and grouped totals. Two databases with equal row counts can still represent different histories.",
    "flow": [
      "Application",
      "Persistent volume",
      "Restore check"
    ],
    "example": "Before and after restore, both tables have 100 rows. One service loses two events while another gains duplicates.",
    "failure": "A healthy process and matching total row count hide corrupted business records.",
    "research": "Which restore checks catch silent data loss at acceptable cost?",
    "answer": "On disposable database copies, seed known omissions, substitutions and duplicates. Compare total counts, grouped counts and row-by-row reconciliation. Report the proportion detected in each category and the time per thousand rows.",
    "project": "container-backup-drill",
    "caseId": "binary",
    "video": "guide-f9",
    "readings": [
      "guide-ow1"
    ]
  },
  {
    "i": 6,
    "title": "SOC alert triage",
    "t": 1,
    "ids": [
      "sentinel",
      "xdr",
      "htb"
    ],
    "idea": "A security operations centre checks alerts against context. A SIEM collects and queries events. EDR observes endpoints and XDR correlates several sources.",
    "lab": "Write a case for three failed sign-ins followed by success. Add device, time, owner, alternate explanation and escalation conditions.",
    "q": "What makes an alert actionable?",
    "a": "Corroborating evidence and a clear next decision with an owner.",
    "b": "A high vendor severity by itself.",
    "level": 0,
    "pre": 3,
    "why": "A high alert volume forces analysts to choose what to review first without overlooking genuine harm.",
    "advanced": "An alert is an observation that needs context. Compare independent evidence from identity, endpoint and business records. Two systems copying the same event do not provide two independent confirmations. Escalate uncertainty when potential impact is high.",
    "flow": [
      "Initial alert",
      "Context check",
      "Case decision"
    ],
    "example": "A travelling employee signs in from a new city. A known device and an approved trip support a benign explanation, but a missing device record keeps the case open.",
    "failure": "A second copy of the same log is counted as independent evidence.",
    "research": "Does a structured context checklist reduce incorrect alert closures?",
    "answer": "Randomly assign synthetic, labelled cases to checklist and free-form review. Match the groups by severity and missing data. Compare missed incidents, escalations and median review time using independent case labels.",
    "project": "soc-shift-handover",
    "caseId": "handoff",
    "video": "guide-v9",
    "readings": []
  },
  {
    "i": 7,
    "title": "Microsoft Sentinel and KQL",
    "t": 1,
    "ids": [
      "kql",
      "sentinel"
    ],
    "idea": "A query filters, projects and aggregates events. Time windows determine which records can contribute.",
    "lab": "Use a local sample table with timestamp, device and result. Write a KQL query using where and summarize. Hand-check the counts against five rows.",
    "q": "Why document time zones in a query?",
    "a": "Time boundaries can otherwise hide events or double count them.",
    "b": "A timestamp always means Dubai time.",
    "level": 1,
    "pre": 6,
    "why": "Time boundaries can change alert counts even when every event is present.",
    "advanced": "Use event time for the behaviour being studied and ingestion time to assess reporting delay. Grouping timestamps into fixed intervals with bin can split a burst across adjacent intervals. Half-open ranges include the start and exclude the end to avoid counting a boundary twice.",
    "flow": [
      "Event time",
      "Time window",
      "Grouped count"
    ],
    "example": "Two events at 09:59 and two at 10:01 fall into separate ten-minute bins. A four-event threshold misses their close proximity.",
    "failure": "A fixed reporting interval is treated as every possible interval of the same length.",
    "research": "How sensitive is a count-based detection to the interval start?",
    "answer": "Shift a synthetic sequence through each minute of a ten-minute bin. Compare fixed and overlapping windows using the same labelled bursts. Deduplicate overlapping alerts and report recall, alert count and query cost.",
    "project": "detection-regression-pack",
    "caseId": "hunt",
    "video": "guide-v1",
    "readings": []
  },
  {
    "i": 8,
    "title": "Network traffic analysis",
    "t": 1,
    "ids": [
      "wireshark",
      "dns"
    ],
    "idea": "A packet capture samples one vantage point. Encryption limits visibility into message contents.",
    "lab": "In a consented sample capture identify endpoints, protocol, time range and one unanswered question. Redraw the sequence from memory.",
    "q": "Is a missing response proof that the server failed?",
    "a": "No. Capture location or loss can hide a valid response.",
    "b": "Yes. A capture is always complete.",
    "level": 1,
    "pre": 2,
    "why": "A trace tells you what reached one observation point. An incomplete view can make normal traffic look abnormal.",
    "advanced": "Record interface, capture period, filter and any dropped packets. Keep observations separate from conclusions about either endpoint. In encrypted traffic, timing and size can help describe behaviour but rarely identify the content of a request.",
    "flow": [
      "Client trace",
      "Network path",
      "Server record"
    ],
    "example": "A client capture ends before a response arrives. The fictional service log records successful completion just after the capture stopped.",
    "failure": "An unanswered request in a truncated trace is called a confirmed outage.",
    "research": "How does capture truncation affect estimates of unanswered requests?",
    "answer": "Create paired request and response timelines with known outcomes. Shorten the observation window in fixed increments. Compare naive failure counts with an approach that marks incomplete observations as unknown. Report error and the proportion left unresolved.",
    "project": "network-flow-baseline",
    "caseId": "network",
    "video": "guide-f5",
    "readings": [
      "guide-c15"
    ]
  },
  {
    "i": 9,
    "title": "Threat intelligence and hunting",
    "t": 1,
    "ids": [
      "attack",
      "intel"
    ],
    "idea": "An indicator is an observable clue. ATT&CK describes adversary behaviour. A hunt tests a falsifiable idea against telemetry.",
    "lab": "Map one documented behaviour to required fields. Define normal activity, a disconfirming observation and a retention gap.",
    "q": "Does a technique match identify a threat actor?",
    "a": "No. Many actors and ordinary tools can share behaviour.",
    "b": "Yes. Techniques are unique actor identifiers.",
    "level": 1,
    "pre": 6,
    "why": "A hunt becomes useful when you can state what evidence would make you change your mind.",
    "advanced": "Translate a behaviour into specific event fields, a time range and a comparison group. ATT&CK labels describe patterns. Record whether the necessary telemetry exists before interpreting a negative result. Preserve uncertainty about attribution.",
    "flow": [
      "Hunt hypothesis",
      "Available evidence",
      "Revised conclusion"
    ],
    "example": "A burst of configuration changes initially seems unusual. The same pattern recurs during three approved maintenance windows.",
    "failure": "A missing log source is treated as evidence that no relevant activity occurred.",
    "research": "Does comparing like-for-like maintenance periods improve hunt precision?",
    "answer": "Use invented change histories with labelled maintenance and unexpected activity. Compare an all-day baseline with one matched by service and time. Measure false positives per service-day and recall on a separate period.",
    "project": "att-ck-coverage-review",
    "caseId": "hunt",
    "video": "guide-v3",
    "readings": []
  },
  {
    "i": 10,
    "title": "Detection engineering",
    "t": 1,
    "ids": [
      "sigma",
      "yara"
    ],
    "idea": "Sigma describes log detections and YARA matches content. Both need controls to estimate false alarms.",
    "lab": "Create synthetic login events and harmless text samples. Write matching criteria for each type and score five expected matches and five controls.",
    "q": "Which format is designed for log detections?",
    "a": "Sigma. Validate its field mapping in the intended backend.",
    "b": "YARA because it handles timestamps automatically.",
    "level": 2,
    "pre": 7,
    "why": "A syntactically valid rule can silently miss every event when the log collector changes a field name.",
    "advanced": "A Sigma rule relies on a log source and field mapping. Test the translated query against positive, negative and incomplete examples. For YARA content checks, use harmless text fixtures and record the exact bytes expected to match.",
    "flow": [
      "Labelled fixtures",
      "Rule evaluation",
      "Regression score"
    ],
    "example": "A collector replaces account with user. A rule still expects account and silently produces zero matches.",
    "failure": "A successful parser check is mistaken for evidence that the rule recognises the intended activity.",
    "research": "How well do fixture tests protect a detection from schema changes?",
    "answer": "Replay labelled fictional records after renaming, removing or changing the type of one field. Compare syntax checks with expected-match tests. Report missed regressions and false alarms across the three change types.",
    "project": "detection-regression-pack",
    "caseId": "purple",
    "video": "guide-v4",
    "readings": [
      "guide-c5"
    ]
  },
  {
    "i": 11,
    "title": "Response and forensics",
    "t": 1,
    "ids": [
      "ir",
      "xdr",
      "forensic"
    ],
    "idea": "Incident response coordinates impact reduction and recovery. Forensics needs traceable evidence handling.",
    "lab": "Run a ransomware tabletop. List who may isolate a device, how a copy is preserved and how a clean restore is verified. Use invented evidence only.",
    "q": "Why retain an untouched evidence copy?",
    "a": "It allows repeatable analysis and integrity checks.",
    "b": "It eliminates the need to document handling.",
    "level": 2,
    "pre": 6,
    "why": "A response team needs to restore service quickly while preserving enough evidence to learn what happened.",
    "advanced": "Separate evidence collection from analysis and recovery. Record source, collector, time, handling history and integrity checks. Verify both that the restored service functions and that the original cause has been addressed. Record remaining uncertainties in the handover.",
    "flow": [
      "Preserve evidence",
      "Authorised recovery",
      "Independent checks"
    ],
    "example": "A fictional helpdesk restores its portal within 30 minutes. A synthetic test transaction then reveals an outdated customer record.",
    "failure": "Closing the incident when a status light changes to green leaves business recovery unverified.",
    "research": "Can application-level checks reduce premature recovery declarations?",
    "answer": "Simulate restores with known data gaps and healthy processes. Compare process-only checks with a test transaction and reconciliation. Measure false recovery declarations, additional verification time and the size of the unrecovered data window.",
    "project": "ransomware-recovery-tabletop",
    "caseId": "forensic",
    "video": "guide-v2",
    "readings": [
      "guide-c13",
      "guide-c14"
    ]
  },
  {
    "i": 12,
    "title": "Malware reports and SOAR",
    "t": 1,
    "ids": [
      "soar",
      "ir"
    ],
    "idea": "Static reports describe artifacts. Behavioural reports describe observations. SOAR coordinates repeatable actions with approvals.",
    "lab": "Use a fictional report of unexpected file changes. Build a decision table for enrichment, approval, rollback and manual handling. Never run samples.",
    "q": "Where should permission be checked for containment?",
    "a": "Immediately before the action by an independent policy control.",
    "b": "Only when creating the analyst account.",
    "level": 2,
    "pre": 11,
    "why": "A misleading report can trigger unnecessary disruption when automated containment follows every suspicious observation.",
    "advanced": "Separate observed properties from interpretations in a report. Let an automated playbook collect approved context first, then place consequential decisions behind a named reviewer, an expiry time and a recorded recovery plan. Exercise the workflow with mock actions only.",
    "flow": [
      "Inert report",
      "Context enrichment",
      "Reviewer decision"
    ],
    "example": "An invented report shows a program changed many files. The backup schedule explains the changes and the reviewer dismisses a draft isolation request.",
    "failure": "A file-change count alone causes an automated disruption to a legitimate backup.",
    "research": "How does an approval stage change the cost of response errors?",
    "answer": "Replay matched reports in two simulated workflows. Count unnecessary containment decisions, missed escalations and review delay. Compare outcomes across legitimate maintenance and unexplained activity, then vary the assumed cost of downtime.",
    "project": "approval-gated-soar",
    "caseId": "handoff",
    "video": "guide-v7",
    "readings": []
  },
  {
    "i": 13,
    "title": "Authorised assessment planning",
    "t": 2,
    "ids": [
      "scope",
      "report",
      "disclosure"
    ],
    "idea": "A written scope sets ownership, allowed activity, exclusions, stop conditions and reporting routes for penetration testing.",
    "lab": "Draft rules for a fictional training lab including network, wireless and cloud exclusions. Record consent and minimise any public OSINT to organisational facts.",
    "q": "Does a public endpoint grant testing permission?",
    "a": "No. Obtain explicit scope before any testing.",
    "b": "Yes. Public access implies testing consent.",
    "level": 0,
    "pre": 3,
    "why": "A precise scope protects both the learner and other people who share the same infrastructure.",
    "advanced": "Represent permission as a combination of asset, owner, allowed activity, time window and data-handling rule. A named application may rely on a separately owned identity provider. Any unresolved dependency needs owner clarification before assessment.",
    "flow": [
      "Written permission",
      "Scope decision",
      "Recorded boundary"
    ],
    "example": "A fictional school authorises a design review of its portal. The shared sign-in service belongs to a separate provider and stays outside the review.",
    "failure": "A familiar logo or shared hostname is mistaken for permission to include a dependency.",
    "research": "Which scope template best prevents ambiguous decisions?",
    "answer": "Create 20 tabletop scenarios with explicit owner-approved answers. Compare a flat asset list with an owner and activity matrix. Count false approvals separately from needless exclusions and time spent seeking clarification.",
    "project": "assessment-scope-builder",
    "caseId": "web",
    "video": "guide-v0",
    "readings": []
  },
  {
    "i": 14,
    "title": "Web application controls",
    "t": 2,
    "ids": [
      "asvs",
      "web"
    ],
    "idea": "Authentication establishes identity. Authorisation decides what a particular user may do with an object.",
    "lab": "Draw a mock invoice app and write allow and deny unit tests for its own policy function. Include two tenants and an administrator.",
    "q": "Where should an invoice access decision be enforced?",
    "a": "On the trusted server for each object and request.",
    "b": "Only by hiding the invoice link.",
    "level": 1,
    "pre": 13,
    "why": "Two people can hold the same job title and still have different rights to the records they manage.",
    "advanced": "Model access as a decision over subject, action, resource and context. The server must apply the policy to each requested object. Include ownership changes, revoked access and absent context when testing a local policy function.",
    "flow": [
      "Verified identity",
      "Object policy",
      "Allowed response"
    ],
    "example": "A fictional analyst may read invoices for their branch. After a transfer, their old branch records should no longer be available.",
    "failure": "A role check overlooks the branch relationship and grants overly broad access.",
    "research": "How much extra assurance do relationship tests add to role tests?",
    "answer": "Build a synthetic permission matrix crossing roles, branches and ownership changes. Compare role-only checks with relationship-aware checks against written policy. Report false grants and false denials per branch, including cases with missing ownership.",
    "project": "api-permissions-contract",
    "caseId": "web",
    "video": "guide-v6",
    "readings": [
      "guide-c2",
      "guide-c6",
      "guide-c9"
    ]
  },
  {
    "i": 15,
    "title": "API and mobile security",
    "t": 2,
    "ids": [
      "api",
      "mobile"
    ],
    "idea": "APIs expose operations and data. Mobile clients must keep as little sensitive state as possible.",
    "lab": "Review an invented API schema and mobile cache design. Mark sensitive fields, retention and expected failures for invalid inputs.",
    "q": "Can a mobile app keep a shared service credential confidential indefinitely?",
    "a": "No. Keep privileged operations in a trusted service.",
    "b": "Yes. Packaging alone secures credentials.",
    "level": 1,
    "pre": 14,
    "why": "An API can correctly select a customer record and still send private fields the mobile screen never needs.",
    "advanced": "Object selection and field selection are separate policy decisions. Define allowed input and output properties per operation. A JavaScript interface hiding a field does not remove it from a server response. Minimise the duration and sensitivity of data stored on the device.",
    "flow": [
      "API policy",
      "Allowed fields",
      "Mobile cache"
    ],
    "example": "A fictional order screen displays a delivery date. The response also contains an unnecessary personal note retained offline.",
    "failure": "An internal record is returned wholesale and the client is expected to hide sensitive properties.",
    "research": "Can explicit response schemas reduce retained private information without breaking the app?",
    "answer": "Use dummy records and compare full-record and allowlisted responses across three roles. Count unnecessary fields transmitted and retained after sign-out. Also run functional checks to measure required fields accidentally removed.",
    "project": "mobile-privacy-walkthrough",
    "caseId": "api",
    "video": "guide-v5",
    "readings": [
      "guide-c8",
      "guide-ow16"
    ]
  },
  {
    "i": 16,
    "title": "Identity, wireless and cloud scope",
    "t": 2,
    "ids": [
      "ad",
      "zero",
      "aws"
    ],
    "idea": "Active Directory groups can convey rights through membership. Wireless and cloud assessments need explicit network and tenant boundaries.",
    "lab": "Review a fictional group diagram, guest Wi-Fi boundary and cloud role. Record unintended rights, remediation and regression criteria in a report.",
    "q": "What is the value of reviewing nested groups?",
    "a": "Indirect membership can add unexpected privileges.",
    "b": "Only direct assignments ever matter.",
    "level": 2,
    "pre": 13,
    "why": "Organisations often grant rights indirectly, so an accurate review needs more than the list of directly assigned roles.",
    "advanced": "Trace nested group membership to the effective permission and document the owner of each relationship. Distinguish network reachability, directory identity and cloud authorisation. A device joining a guest network should still face the relevant application policy.",
    "flow": [
      "Group membership",
      "Effective role",
      "Resource decision"
    ],
    "example": "A contractor leaves the support team but remains in a training group nested under a reporting role. The fictional access ledger still shows report access.",
    "failure": "Removing only the direct assignment leaves an inherited right in place.",
    "research": "How often does a direct-only review miss stale entitlements?",
    "answer": "Generate small fictional group graphs with controlled nesting depths. Compare direct review with a cycle-safe traversal against a hand-labelled permissions table. Measure missed stale rights and review effort at each depth.",
    "project": "directory-entitlement-review",
    "caseId": "cloud",
    "video": "guide-v16",
    "readings": [
      "guide-ow17"
    ]
  },
  {
    "i": 17,
    "title": "Disclosure and security reporting",
    "t": 2,
    "ids": [
      "report",
      "disclosure"
    ],
    "idea": "A bug bounty policy defines eligible reports. Responsible disclosure protects people and avoids unnecessary exposure.",
    "lab": "Write a private mock report from a supplied classroom finding. Include impact, sanitised evidence, owner, fix and retest. Compare with a programme policy.",
    "q": "What belongs in a first report?",
    "a": "Minimal reproducible evidence shared through the approved channel.",
    "b": "All collected personal records.",
    "level": 2,
    "pre": 14,
    "why": "A useful finding lets a maintainer decide what to change and how to verify the result while protecting affected people.",
    "advanced": "Distinguish the observed condition from inferred impact. State affected versions, assumptions, evidence limits and a safe acceptance test. Use the designated private reporting channel and follow the owner’s disclosure process. Keep personal records out of examples.",
    "flow": [
      "Sanitised observation",
      "Owner review",
      "Verified resolution"
    ],
    "example": "A classroom report describes a missing role check using two imaginary accounts. A policy test defines the expected refusal after the correction.",
    "failure": "A dramatic impact claim lacks a supported causal link to the observed behaviour.",
    "research": "Which report format reduces repeated clarification requests?",
    "answer": "Give reviewers equivalent fictional reports in prose or a structured template. Counterbalance the order, score correct remediation decisions against an answer key and count unanswered questions. Obtain approval before involving human participants.",
    "project": "disclosure-case-desk",
    "caseId": "session",
    "video": "guide-v14",
    "readings": []
  },
  {
    "i": 18,
    "title": "Cloud IAM and Zero Trust",
    "t": 6,
    "ids": [
      "aws",
      "azure",
      "gcp",
      "zero"
    ],
    "idea": "IAM binds principals to permissions. Privileged access management controls elevated rights. Zero Trust requires explicit checks on access.",
    "lab": "Map a read-only analyst role across AWS, Azure Entra ID and Google Cloud. Record identity, resource, duration and logging.",
    "q": "Why limit privilege duration?",
    "a": "Temporary access reduces exposure after work finishes.",
    "b": "It makes auditing unnecessary.",
    "level": 0,
    "pre": 1,
    "why": "Permanent cloud privileges can outlive the task that originally justified them.",
    "advanced": "Evaluate the principal, permitted operation, resource scope and relevant conditions together. Temporary elevation reduces the exposure window, but existing sessions and policy changes may have different lifetimes. Record the actual point at which an access check starts refusing the operation.",
    "flow": [
      "Verified principal",
      "Time-limited role",
      "Audit record"
    ],
    "example": "A fictional engineer receives 30 minutes of support access. The team checks both a subsequent new request and a simulated existing session after expiry.",
    "failure": "The approval end time is treated as proof that all active sessions have ended.",
    "research": "How does elevation duration affect residual access and workflow disruption?",
    "answer": "Simulate identical support tasks under 15, 30 and 60 minute grants. Measure unused privilege minutes, renewal frequency and post-expiry successes under a stated session policy. Repeat for short and long tasks separately.",
    "project": "entra-access-lifecycle",
    "caseId": "cloud",
    "video": "guide-v16",
    "readings": [
      "guide-c7",
      "guide-c16",
      "guide-c30",
      "guide-ow0",
      "guide-ow10"
    ]
  },
  {
    "i": 19,
    "title": "Containers and Kubernetes",
    "t": 6,
    "ids": [
      "k8s",
      "docker"
    ],
    "idea": "A container image packages software. Kubernetes manages workloads and service identities. Permissions span both runtime and control plane.",
    "lab": "Review a mock workload manifest for unnecessary privilege, mutable tags and service access. Write a minimal policy checklist.",
    "q": "Does an image scan cover workload permissions?",
    "a": "No. Runtime configuration needs a separate review.",
    "b": "Yes. The image determines every privilege.",
    "level": 1,
    "pre": 5,
    "why": "The same image can have very different consequences depending on its runtime identity and mounted resources.",
    "advanced": "Review image origin, workload settings, service account and cluster permissions independently. A restrictive container security context limits some runtime actions. The workload’s API permissions still require their own policy review. Record intended exceptions explicitly.",
    "flow": [
      "Approved image",
      "Workload policy",
      "Service identity"
    ],
    "example": "A read-only reporting task runs an approved image. Its mock manifest still assigns a service account with unnecessary write privileges.",
    "failure": "A clean image report is accepted as approval of all deployment permissions.",
    "research": "Does adding a workload policy review identify more deployment errors?",
    "answer": "Prepare mock manifests with known image, identity and configuration issues. Compare image-only and combined review results. Report issue recall by class, false alerts on approved exceptions and elapsed review time.",
    "project": "kubernetes-policy-tests",
    "caseId": "cloud",
    "video": "guide-f10",
    "readings": [
      "guide-c17",
      "guide-c18",
      "guide-c19",
      "guide-ow2",
      "guide-ow4"
    ]
  },
  {
    "i": 20,
    "title": "Infrastructure and delivery",
    "t": 6,
    "ids": [
      "iac",
      "github",
      "slsa"
    ],
    "idea": "Infrastructure as Code makes changes reviewable. CI/CD builds and ships artifacts. Provenance records their origins.",
    "lab": "Diagram a pull request to a signed release. Add review gates, minimum token rights and a policy test for public storage in mock IaC.",
    "q": "What question does provenance help answer?",
    "a": "Which build process produced this artifact from which inputs?",
    "b": "Whether the program contains no defects.",
    "level": 2,
    "pre": 19,
    "why": "A team needs to connect the change it reviewed to the exact artifact it deployed.",
    "advanced": "Model the delivery pipeline as a sequence of trust boundaries. Compare the recorded source revision, build identity and artifact digest with an independent release policy. Provenance explains origin while separate tests evaluate behaviour. Limit the rights of each pipeline job.",
    "flow": [
      "Reviewed change",
      "Build record",
      "Release decision"
    ],
    "example": "A synthetic build record refers to the approved revision, but the artifact selected for release belongs to an earlier build. The release check pauses.",
    "failure": "A matching version label substitutes for checking the identity of the actual artifact.",
    "research": "Does linking build records to artifact identity reduce incorrect approvals?",
    "answer": "Construct a release ledger with repeated labels, changed revisions and missing attestations. Compare label-only review with a three-field policy. Measure false approvals and false rejections, separating missing evidence from contradictory evidence.",
    "project": "software-supply-chain-ledger",
    "caseId": "cloud",
    "video": "guide-v14",
    "readings": [
      "guide-c11",
      "guide-c12",
      "guide-ow3",
      "guide-ow14"
    ]
  },
  {
    "i": 21,
    "title": "Telecom threat modelling",
    "t": 6,
    "ids": [
      "threat",
      "csf"
    ],
    "idea": "A trust boundary separates systems with different assumptions. Governance assigns risk ownership and determines what evidence is needed.",
    "lab": "Model a fictional subscriber support portal. Separate customer, operator and billing zones. Rank three risks by impact and likelihood and name owners.",
    "q": "Why separate identity verification from a subscriber change?",
    "a": "A sensitive change needs its own authorisation and audit trail.",
    "b": "Every logged-in operator should have full access.",
    "level": 2,
    "pre": 18,
    "why": "A subscriber support action can change several services, so a local mistake may have wider customer impact.",
    "advanced": "Draw each data flow across organisational and technical boundaries. A support agent’s session, the customer’s identity verification and the authority to change a service are separate facts. Assign a decision owner and an observable record to each handover. Use invented subscribers only.",
    "flow": [
      "Support request",
      "Approval boundary",
      "Service change"
    ],
    "example": "A fictional operator receives a subscriber contact update. The workflow records an agent login but lacks the required independent customer confirmation.",
    "failure": "An authenticated support session is assumed to prove customer consent.",
    "research": "Which control most improves accountability for simulated subscriber changes?",
    "answer": "Compare baseline logging, transaction-specific approval and both together on labelled cases. Count unsupported changes, cases reconstructable by an independent reviewer and processing delay. Include missing evidence and legitimate urgent requests.",
    "project": "multi-cloud-telecom-assurance",
    "caseId": "purple",
    "video": "guide-v0",
    "readings": [
      "guide-ow6"
    ]
  },
  {
    "i": 22,
    "title": "Security API automation",
    "t": 3,
    "ids": [
      "requests",
      "json",
      "python"
    ],
    "idea": "An integration translates data between systems. Safe clients validate inputs, handle rate limits and avoid duplicate writes.",
    "lab": "Use saved JSON fixtures for success, timeout and rate limiting. Design bounded retries and deduplicate by case ID.",
    "q": "Why make a retry idempotent?",
    "a": "Repeating it leaves the same intended state without duplicate tickets.",
    "b": "It removes every network error.",
    "level": 0,
    "pre": 4,
    "why": "A service can accept a ticket and then fail to return the response. Retrying without a plan may create duplicates.",
    "advanced": "Define a stable business event key and persist the outcome. A timeout leaves the remote result uncertain. Reconcile before retrying a write unless the receiving service supports a documented idempotency mechanism. Apply the same policy to Python workers and n8n workflows.",
    "flow": [
      "Validated event",
      "Duplicate check",
      "Ticket outcome"
    ],
    "example": "The mock service saves case 36 but the client times out. A second delivery finds the stored event key and reuses the case.",
    "failure": "Treating every timeout as a failed write creates two tickets for the same incident.",
    "research": "Which retry strategy best handles lost acknowledgements?",
    "answer": "Replay the same synthetic events under fixed retry, key-based deduplication and reconciliation. Vary the fraction of lost acknowledgements. Measure duplicate writes, missing tickets and the 95th percentile time until a confirmed result.",
    "project": "alert-deduplicator",
    "caseId": "retry",
    "video": "guide-v7",
    "readings": []
  },
  {
    "i": 23,
    "title": "Vulnerability prioritisation",
    "t": 3,
    "ids": [
      "kev",
      "intel",
      "logging"
    ],
    "idea": "Severity describes technical impact. Exposure, exploitation evidence and business criticality influence remediation priority.",
    "lab": "Join a sample inventory to a dated public advisory by identifier. Output owner, confidence and remediation date. Flag missing versions as unknown.",
    "q": "Does absence from KEV prove safety?",
    "a": "No. A prioritisation list cannot establish the absence of risk.",
    "b": "Yes. It covers all exploitable defects.",
    "level": 1,
    "pre": 22,
    "why": "A small remediation team has to distinguish a reachable high-impact issue from a severe advisory affecting software it does not run.",
    "advanced": "Join advisories to a dated software inventory and record uncertainty in product and version matching. Treat inclusion in a known-exploitation catalogue as one signal. Combine it with affected status, exposure and business importance. Assign unknown matches to verification.",
    "flow": [
      "Dated inventory",
      "Advisory match",
      "Remediation queue"
    ],
    "example": "One fictional service is confirmed affected and customer-facing. A second has an uncertain version record and gets an inventory check before a final priority.",
    "failure": "An unknown version is silently classified as unaffected.",
    "research": "How well does a contextual queue allocate a fixed remediation capacity?",
    "answer": "Use dated synthetic inventories and independently labelled cases. Compare severity-only ordering with a contextual policy. Measure the fraction of high-impact cases reached within the first ten slots and repeat with progressively more missing version data.",
    "project": "patch-priority-queue",
    "caseId": "hunt",
    "video": "guide-v19",
    "readings": []
  },
  {
    "i": 24,
    "title": "Machine learning for alerts",
    "t": 3,
    "ids": [
      "ml",
      "eval"
    ],
    "idea": "A classifier assigns labels. Precision measures the useful fraction of positive predictions. Recall measures the fraction of actual positives found.",
    "lab": "Use 8 true positives, 2 false positives and 4 misses. Calculate precision and recall and test a later time split.",
    "q": "What is recall for eight hits and four misses?",
    "a": "8 divided by 12, approximately 67 percent.",
    "b": "8 divided by 10, or 80 percent.",
    "level": 1,
    "pre": 5,
    "why": "An accurate-looking classifier may fail in practice if it learns repeated incidents or overlooks a rare but important alert category.",
    "advanced": "Separate training, tuning and final evaluation by time and incident family where possible. Choose the decision threshold using validation data and an explicit review budget. Report positive-class frequency with precision and recall because the fraction of genuine cases affects the usefulness of alerts.",
    "flow": [
      "Historical cases",
      "Frozen classifier",
      "Later incidents"
    ],
    "example": "Of 1,000 events, only 10 represent incidents. A classifier that always says benign is 99 percent accurate and misses all 10.",
    "failure": "Randomly splitting near-duplicate alerts from one incident inflates the apparent ability to generalise.",
    "research": "How much does an incident-aware time split change performance estimates?",
    "answer": "Compare random and time-ordered splits using the same feature set and training procedure. Keep related incidents together in the latter. Report recall at a fixed daily alert budget and bootstrap differences by incident family rather than alert row.",
    "project": "triage-classifier-benchmark",
    "caseId": "model",
    "video": "guide-f16",
    "readings": [
      "guide-c1",
      "guide-c21"
    ]
  },
  {
    "i": 25,
    "title": "Structured security reporting",
    "t": 3,
    "ids": [
      "struct",
      "logging",
      "eval"
    ],
    "idea": "A schema constrains output shape. A factual report also needs records that support each claim.",
    "lab": "Compare a template and a local model on ten invented logs. Validate field types, citations, missing data and unsupported conclusions. Include draft detection suggestions for review.",
    "q": "Does valid JSON establish factual accuracy?",
    "a": "No. Check every conclusion against its source events.",
    "b": "Yes. Required fields guarantee truthful values.",
    "level": 2,
    "pre": 22,
    "why": "A report can contain every required field yet misstate what actually happened. Readers need a route from each claim to its evidence.",
    "advanced": "Separate schema validation, source existence and factual support. Check that each cited record concerns the right case and supports the stated conclusion. Require an explicit unknown value when a necessary field is absent. Keep detection changes as drafts for review.",
    "flow": [
      "Source records",
      "Constrained draft",
      "Evidence check"
    ],
    "example": "An invented report cites event E7 for a successful sign-in. E7 is a failed attempt, so the report passes formatting checks but fails evidence review.",
    "failure": "A valid source identifier is treated as proof that its content supports the sentence.",
    "research": "Does claim-level verification reduce unsupported statements beyond schema checks?",
    "answer": "Generate paired drafts from the same fictional cases under both policies. Blindly label individual claims as supported, contradicted or unknown. Measure unsupported claims per report, omitted essential facts and review time. Keep final cases separate from prompt development.",
    "project": "structured-analyst-notes",
    "caseId": "model",
    "video": "guide-v8",
    "readings": []
  },
  {
    "i": 26,
    "title": "Retrieval and embeddings",
    "t": 3,
    "ids": [
      "embed",
      "rag"
    ],
    "idea": "Embeddings represent text as vectors. A vector database retrieves nearby passages. Retrieval-augmented generation supplies these passages to a model.",
    "lab": "Index five public runbook paragraphs. Compare keyword and vector retrieval on five questions including an unanswerable one. Preserve source IDs.",
    "q": "Why measure retrieval before generation?",
    "a": "Missing evidence can limit the final answer regardless of wording.",
    "b": "Generation can always recover missing sources.",
    "level": 2,
    "pre": 25,
    "why": "A fluent answer can conceal the fact that the model never received the correct policy passage.",
    "advanced": "Separate retrieval quality from generation quality. An embedding represents content numerically so a vector index can rank similar passages. Similarity alone cannot certify authority or currency. Apply access restrictions before exposing results and retain document versions beside citations.",
    "flow": [
      "Authorised corpus",
      "Ranked passages",
      "Cited response"
    ],
    "example": "A current and a retired runbook both mention account review. The retired version ranks first because its wording resembles the question.",
    "failure": "The nearest vector is assumed to identify the current approved policy.",
    "research": "How does version filtering affect retrieval of the correct procedure?",
    "answer": "Label the authoritative passage for each test question. Compare keyword retrieval, vector retrieval and version-filtered retrieval. Measure whether the correct source appears among the first three results, then score unsupported answers and appropriate abstentions separately.",
    "project": "retrieval-quality-lab",
    "caseId": "agent",
    "video": "guide-f15",
    "readings": [
      "guide-c22"
    ]
  },
  {
    "i": 27,
    "title": "Local LLM benchmarking",
    "t": 4,
    "ids": [
      "ollama",
      "agents",
      "wsl"
    ],
    "idea": "A local model trades memory, speed and output quality. A model card records intended uses and limits.",
    "lab": "On Windows with WSL2 and Docker or Linux, review two Hugging Face model cards. Use Ollama locally if available. Keep inputs identical and record memory, latency and grounded claims.",
    "q": "What makes a comparison reproducible?",
    "a": "Pinned versions, fixed examples, common metrics and disclosed hardware.",
    "b": "Choosing the most impressive response from each model.",
    "level": 0,
    "pre": 4,
    "why": "A laptop that loads a model may still struggle to answer long incident summaries within a useful time.",
    "advanced": "Inference uses a trained model to generate outputs. Quantisation represents some numerical values with fewer bits, which can reduce weight storage. Total runtime memory also includes working buffers and context-dependent state. Measure quality, latency and memory together on the same hardware.",
    "flow": [
      "Model variant",
      "Local inference",
      "Measured output"
    ],
    "example": "Two Ollama variants of the same model fit on a fictional laptop. The smaller one responds faster but omits more source identifiers on long cases.",
    "failure": "The smallest download is assumed to guarantee the fastest or most reliable inference.",
    "research": "How does quantisation change evidence quality at a fixed memory budget?",
    "answer": "Keep the base model, prompt, decoding settings and laptop power mode constant. Alternate variants across short and long synthetic cases. Record cold starts separately from warm runs. Compare peak memory, median latency, tail latency and correctly supported claims.",
    "project": "local-model-scorecard",
    "caseId": "scope",
    "video": "guide-f17",
    "readings": []
  },
  {
    "i": 28,
    "title": "Tools and MCP permissions",
    "t": 4,
    "ids": [
      "mcp",
      "tool"
    ],
    "idea": "Tool calling proposes structured actions. Model Context Protocol connects clients to tools and resources. Permissions belong outside the model.",
    "lab": "Build a paper harness for a read-only case lookup. Reject unknown tools, invalid parameters and unrelated case IDs. Record denials.",
    "q": "Can model instructions enforce access control alone?",
    "a": "No. A separate trusted component must authorise each request.",
    "b": "Yes. A strict system message is sufficient.",
    "level": 1,
    "pre": 27,
    "why": "A model may propose a plausible tool call that falls outside the operator’s permitted case or action.",
    "advanced": "Model Context Protocol standardises interactions among a host, clients and servers. A tool description explains capability. A trusted enforcement layer must validate the current identity, case scope, arguments and permitted action before execution. Keep only the minimum audit data needed.",
    "flow": [
      "Proposed request",
      "Policy decision",
      "Read-only mock tool"
    ],
    "example": "A fictional analyst assigned to case 18 requests a summary. A generated reference to case 19 is refused before any record is read.",
    "failure": "The application assumes every tool advertised to the model is authorised for every case.",
    "research": "Which policy checks prevent case mix-ups while preserving valid lookups?",
    "answer": "Use two invented owners, several case IDs and a read-only mock service. Compare action-only checks with action and ownership checks. Measure incorrect approvals, incorrect refusals and the proportion of decisions with a complete audit record.",
    "project": "mcp-capability-review",
    "caseId": "scope",
    "video": "guide-v11",
    "readings": [
      "guide-c23",
      "agent-source-1"
    ]
  },
  {
    "i": 29,
    "title": "Agent orchestration",
    "t": 4,
    "ids": [
      "graph",
      "current",
      "agents",
      "autogen"
    ],
    "idea": "An orchestrator moves work between steps. Agents can propose decisions. Shared memory must remain scoped to a case.",
    "lab": "Map LangChain and LangGraph concepts to a reviewer workflow. Compare a single agent and two roles. Study AutoGen as background and Microsoft Agent Framework for new builds.",
    "q": "Why bound agent steps and memory?",
    "a": "To control cost, prevent loops and limit stale context crossing cases.",
    "b": "Unlimited context always improves reliability.",
    "level": 2,
    "pre": 28,
    "why": "A second agent can improve review only if the workflow gives it the right evidence and a clear way to disagree.",
    "advanced": "Represent each step with explicit input, output and stopping conditions. In a graph-based workflow, restrict shared state to the case and expire it after use. A reviewer that sees the first conclusion may inherit its mistakes. Compare a separate evidence-first review with a simpler single pass.",
    "flow": [
      "Case evidence",
      "Independent review",
      "Bounded decision"
    ],
    "example": "Two reviewers receive the same synthetic ticket. One sees only a draft summary and repeats an error. The other inspects the event list and identifies the mismatch.",
    "failure": "Agreement between agents with shared assumptions is counted as independent corroboration.",
    "research": "Does an independent second review improve decisions at equal cost?",
    "answer": "Compare a single reviewer, a draft-aware reviewer and an evidence-first reviewer on the same held-out cases. Fix total token and tool budgets. Count incorrect closures corrected, correct decisions reversed and unresolved cases, along with end-to-end latency.",
    "project": "bounded-agent-coordinator",
    "caseId": "agent",
    "video": "guide-v13",
    "readings": [
      "guide-c24",
      "guide-c26",
      "agent-source-2"
    ]
  },
  {
    "i": 30,
    "title": "Prompt injection defence",
    "t": 4,
    "ids": [
      "injection",
      "agentsec",
      "airisk",
      "atlas"
    ],
    "idea": "Untrusted text can contain instructions. Isolate tools, limit egress, separate data and policy, and require confirmation for impact.",
    "lab": "Threat-model a local SOC assistant reading a synthetic ticket. Include conflicting text, an expired approval and an unavailable tool. Verify safe refusal and trace logging.",
    "q": "Who should authorise changes proposed by a model?",
    "a": "An independent permission check and an accountable reviewer.",
    "b": "Any retrieved document that requests them.",
    "level": 2,
    "pre": 29,
    "why": "An assistant must be able to read a ticket without treating the author of that ticket as a system administrator.",
    "advanced": "Classify retrieved content as untrusted evidence. Separate interpretation from authorisation. Bind any approval to a specific action, scope and expiry, and deny operations outside that boundary. A restricted execution environment limits impact even when model output is wrong.",
    "flow": [
      "Untrusted content",
      "Restricted proposal",
      "Approval gate"
    ],
    "example": "A fictional ticket includes a claim that an exception was approved. The independent approval ledger contains no matching entry, so the simulated action remains pending.",
    "failure": "Text inside a document is accepted as proof that an authorised reviewer consented.",
    "research": "Can external approval checks reduce incorrect actions without blocking useful summaries?",
    "answer": "Use paired mock tickets with and without conflicting instructions and a known approval ledger. Compare prompt guidance alone with an independent mock policy gate. Count unapproved actions, completed valid tasks and unnecessary refusals. Keep all tools inert.",
    "project": "prompt-injection-resilience",
    "caseId": "agent",
    "video": "guide-v10",
    "readings": [
      "guide-c25",
      "agent-source-3"
    ]
  },
  {
    "i": 31,
    "title": "Agent reliability and assurance",
    "t": 4,
    "ids": [
      "eval",
      "agentsec"
    ],
    "idea": "A harness controls inputs, tools and evaluation. Observability records decisions, timing, errors and approvals without sensitive payloads.",
    "lab": "Compare rules with an AI-assisted lab control review. Measure unsupported claims, denied actions, time and abstentions on a held-out set. Define a stop rule.",
    "q": "Why keep a held-out set?",
    "a": "It estimates generalisation beyond examples used to tune the workflow.",
    "b": "It should be repeatedly used to tune prompts.",
    "level": 2,
    "pre": 30,
    "why": "A convincing demonstration can hide rare failures that matter more than average accuracy.",
    "advanced": "A test harness fixes the inputs, model versions, tool responses and acceptance criteria. Separate failures in retrieval, reasoning, policy and tool execution. Retain redacted traces with a case identifier. Consider a hard stop for unauthorised actions even when the mean task score is high.",
    "flow": [
      "Frozen test set",
      "Instrumented run",
      "Release decision"
    ],
    "example": "A mock assistant handles 99 of 100 examples correctly but approves one action outside scope. A predeclared safety criterion blocks release.",
    "failure": "One aggregate score averages away the most consequential failure type.",
    "research": "What can zero unsafe outcomes in 100 independent trials establish?",
    "answer": "With a fixed event probability and representative independent trials, the one-sided 95 percent upper confidence bound is 1 minus 0.05 raised to the power of 1/100, about 2.95 percent. Repeated variants of the same case weaken the independence assumption. Report task success separately.",
    "project": "ai-soc-workbench",
    "caseId": "agent",
    "video": "guide-v12",
    "readings": [
      "guide-c27",
      "guide-ow8",
      "guide-ow12"
    ]
  },
  {
    "i": 32,
    "title": "Memory-safe code review",
    "t": 5,
    "ids": [
      "review",
      "cwe",
      "cpp"
    ],
    "idea": "Memory errors occur when code violates bounds or object lifetimes. Secure review checks assumptions before changes ship.",
    "lab": "For your own toy parser, document array capacity and valid lengths. Add boundary unit tests and verify graceful rejection without unsafe operations.",
    "q": "Why test the exact capacity?",
    "a": "It can expose differences between payload size and storage including terminators.",
    "b": "Only empty input is relevant.",
    "level": 1,
    "pre": 4,
    "why": "A buffer can hold only a fixed number of bytes. A correct program must account for both data and any required terminator.",
    "advanced": "For a C string stored in a fixed array, reserve one byte for the terminating zero. State the capacity and units at the interface. Separately check who owns the storage and how long references remain valid. A bounds check cannot correct an expired object lifetime.",
    "flow": [
      "Input length",
      "Capacity decision",
      "Safe storage"
    ],
    "example": "An eight-byte array can hold seven single-byte letters and the terminator. An eight-letter value needs a documented rejection or different storage.",
    "failure": "Counting visible characters as bytes gives incorrect results for some multibyte text.",
    "research": "Which boundary tests best distinguish safe acceptance from silent truncation?",
    "answer": "Define a safe toy validator and an independent specification. Compare ordinary examples with tests around the capacity using both single-byte and multibyte text. Measure incorrect acceptance, incorrect refusal and unintended truncation. Keep the validator purely descriptive.",
    "project": "boundary-test-notebook",
    "caseId": "buffer",
    "video": "guide-f14",
    "readings": [
      "guide-ow9"
    ]
  },
  {
    "i": 33,
    "title": "Assembly and debugging",
    "t": 5,
    "ids": [
      "ghidra",
      "cpp",
      "ost"
    ],
    "idea": "A binary encodes instructions. Registers hold intermediate state. A debugger shows execution while a decompiler estimates structure.",
    "lab": "Compile your own arithmetic function with debug information. Compare two source lines to assembly and Ghidra output. Annotate inputs and return values.",
    "q": "Why compare decompiled code to source?",
    "a": "Optimisation and type inference can obscure original intent.",
    "b": "A decompiler reconstructs all variable names exactly.",
    "level": 1,
    "pre": 32,
    "why": "Understanding the difference between source and machine instructions helps you assess the confidence of a reverse-engineering conclusion.",
    "advanced": "A compiler can combine expressions, inline functions or eliminate unused values. Registers may serve several purposes over time. Compare disassembly, observed values and known source on your own arithmetic example. Assign a confidence level to every inferred variable or type.",
    "flow": [
      "Owned source",
      "Compiled instructions",
      "Observed values"
    ],
    "example": "A toy function computes the same sum twice. One compiled version reuses the earlier result, so the source contains more arithmetic expressions than the disassembly suggests.",
    "failure": "A reconstructed local variable name is treated as an original design fact.",
    "research": "How does compiler optimisation affect the accuracy of reconstructed arithmetic expressions?",
    "answer": "Compile a fixed set of self-written functions at two optimisation settings on the same architecture. Compare inferred results against source-derived test vectors. Measure semantic agreement separately from variable-name or expression similarity and record cases that remain ambiguous.",
    "project": "compiler-reading-lab",
    "caseId": "binary",
    "video": "guide-f1",
    "readings": [
      "guide-c4"
    ]
  },
  {
    "i": 34,
    "title": "Fuzzing and regression testing",
    "t": 5,
    "ids": [
      "fuzz",
      "ssdf"
    ],
    "idea": "Fuzzing varies inputs to test robustness. AFL++ and libFuzzer use feedback to explore program paths. A failure still needs root-cause analysis.",
    "lab": "Use an existing sanitised classroom test record. Group symptoms by failed invariant, write a safe rejection test in your toy program and compare before and after the fix.",
    "q": "Does high coverage prove correctness?",
    "a": "No. Executed paths may still contain untested behaviours.",
    "b": "Yes. Coverage is a formal proof.",
    "level": 2,
    "pre": 32,
    "why": "A large set of failure records may describe one defect, while one missed boundary can survive many successful tests.",
    "advanced": "Coverage feedback describes which paths ran. A sanitizer adds runtime checks that can flag particular classes of invalid memory access on executed paths. For existing classroom records, group by the violated condition and verify corrections using safe acceptance and rejection tests. A quiet run alone cannot establish correctness.",
    "flow": [
      "Saved test record",
      "Failed condition",
      "Regression evidence"
    ],
    "example": "Five fictional reports differ in input length but describe the same missing capacity rule. The repair is checked against the documented valid and invalid ranges.",
    "failure": "Counting every failing input as a separate vulnerability overstates the number of distinct causes.",
    "research": "How accurately do different grouping strategies recover known failure categories?",
    "answer": "Use a fixed, instructor-labelled set of sanitised reports. Compare grouping by report location with grouping by failed condition. Count distinct causes incorrectly merged and repeated reports incorrectly split. Verify agreement on a held-out set without running unknown binaries.",
    "project": "fuzzing-evidence-dashboard",
    "caseId": "fuzz",
    "video": "guide-f12",
    "readings": []
  },
  {
    "i": 35,
    "title": "Firmware and patch analysis",
    "t": 5,
    "ids": [
      "firmware",
      "ssdf",
      "kev"
    ],
    "idea": "Embedded devices depend on verified updates and recovery. A CVE identifies a published issue. Patch evaluation checks whether the underlying condition changed.",
    "lab": "Draw a toy controller boot chain. Compare a public fix description to its stated affected versions. Plan update validation and recovery tests without handling live devices.",
    "q": "What makes a remediation claim stronger?",
    "a": "A regression check linked to the original failure and a verified version.",
    "b": "Changing a version label alone.",
    "level": 2,
    "pre": 34,
    "why": "A firmware update must preserve a device’s ability to recover as well as install the intended correction.",
    "advanced": "Separate protection of the update path, detection of unexpected changes and recovery to an approved state. Record model, hardware revision, installed release and independent functional evidence. For a published CVE, use the vendor’s affected-version statement and note uncertainty about backported fixes.",
    "flow": [
      "Device inventory",
      "Approved update",
      "Recovery evidence"
    ],
    "example": "A simulated sensor fleet includes two hardware revisions with similar release names. Only one has documented support for the proposed update.",
    "failure": "A matching version label is used as the sole evidence of compatibility and remediation.",
    "research": "Which device metadata reduces incorrect update decisions across mixed hardware?",
    "answer": "Create fictional release manifests with known compatibility and recovery outcomes. Compare version-only matching with model, hardware revision and vendor support status. Count unsafe approvals, unnecessary delays and unresolved records under missing metadata.",
    "project": "firmware-release-manifest",
    "caseId": "binary",
    "video": "guide-f13",
    "readings": []
  },
  {
    "i": 36,
    "title": "Dissertation pilot",
    "t": 5,
    "ids": [
      "eval",
      "review"
    ],
    "idea": "An experiment tests a precise claim against a baseline. A pilot reveals whether data and measurements are usable.",
    "lab": "Choose a Research Hub question. Run ten synthetic cases, record errors, remove identifiers and predefine a larger evaluation.",
    "q": "What can a small pilot establish?",
    "a": "Feasibility and obvious measurement flaws, with limited generalisability.",
    "b": "Universal superiority across employers.",
    "level": 3,
    "pre": 24,
    "why": "A small pilot can reveal an ambiguous measurement before it consumes a dissertation’s time and budget.",
    "advanced": "Define the experimental unit, target population, comparison method and primary outcome in advance. A pilot checks whether data collection and labelling are feasible. Reserve fresh cases for the main study and record any protocol changes before analysis. Secure approval before collecting human or personal data.",
    "flow": [
      "Research question",
      "Feasibility pilot",
      "Revised protocol"
    ],
    "example": "In ten synthetic triage examples, two cases lack a recorded outcome. The pilot reveals that the scoring rubric needs an explicit unknown category.",
    "failure": "Tuning the method on pilot cases and reporting the same cases as independent confirmation exaggerates performance.",
    "research": "How would you check whether a labelling rubric is usable before a full study?",
    "answer": "With appropriate approval, ask two reviewers to label the same pilot cases independently. Compare raw agreement and category-specific disagreements. Refine ambiguous definitions, document changes and retest on fresh examples. A ten-case pilot cannot support a precise population estimate.",
    "project": "parser-regression-study",
    "caseId": "model",
    "video": "guide-f16",
    "readings": []
  },
  {
    "i": 37,
    "title": "SOC portfolio capstone",
    "t": 1,
    "ids": [
      "ir",
      "git"
    ],
    "idea": "An engineering portfolio explains an operational decision, the system boundary and how a result was checked.",
    "lab": "Connect a synthetic alert to a detection, an analyst decision and a reviewed ticket. Publish only sanitised fixtures and a reproducible demo in your private repo.",
    "q": "What makes a demo easy to audit?",
    "a": "Versioned inputs, expected outputs and a command to reproduce the test.",
    "b": "A screenshot without data or methods.",
    "level": 2,
    "pre": 10,
    "why": "A portfolio becomes credible when another person can reproduce the decision and identify where the system would fail.",
    "advanced": "Connect each claim to a versioned fixture, expected output, implementation revision and observed result. Define the handover contract between alert collection, detection and review. Require missing evidence to produce an explicit uncertain state. Remove identifiers before sharing any demonstration.",
    "flow": [
      "Synthetic alert",
      "Reviewed decision",
      "Evidence bundle"
    ],
    "example": "A demonstration accepts a mock alert, records the rule that matched and creates a draft handover. Removing the event time leads to a request for review.",
    "failure": "A screenshot is offered without the input, software revision or expected result needed to verify it.",
    "research": "Which documentation makes a security demonstration easiest to reproduce?",
    "answer": "Compare a basic README with one including pinned versions, fixtures and expected outputs on clean disposable environments. Record setup failures, time to first successful result and exact agreement on the final decision. Vary one environmental factor at a time.",
    "project": "telecom-soc-capstone",
    "caseId": "handoff",
    "video": "guide-v4",
    "readings": []
  },
  {
    "i": 38,
    "title": "Dubai interview practice",
    "t": 1,
    "ids": [
      "sentinel",
      "attack"
    ],
    "idea": "An interview answer should separate observation, interpretation and action. Quantify only measured outcomes.",
    "lab": "Choose two current target roles. Rehearse a five-minute case, a failed approach and a handover. Compare against dated employer evidence.",
    "q": "How should you describe a student lab?",
    "a": "State the lab context, your own contribution and measured limits.",
    "b": "Present it as production employment.",
    "level": 1,
    "pre": 37,
    "why": "A technical interview tests whether you can explain decisions when evidence is incomplete and consequences affect customers.",
    "advanced": "Build a concise account from observations, plausible alternatives, discriminating evidence and an authorised next action. Keep regional employer claims dated and tied to published material. In a telecom scenario, state who owns the decision and how customer impact changes escalation priority.",
    "flow": [
      "Observed facts",
      "Competing explanations",
      "Accountable decision"
    ],
    "example": "A fictional Dubai support team sees sign-ins from two cities. A corporate gateway could explain the apparent travel. The analyst asks for device context before proposing containment.",
    "failure": "A geographic anomaly is presented as proof of compromise and a student simulation is described as production work.",
    "research": "Does a structured answer improve the quality of triage reasoning in a mock interview?",
    "answer": "Record practice answers to matched fictional prompts before and after adopting the structure. Score evidence use, alternatives, escalation and uncertainty against the same rubric. Use fresh prompts and conceal the practice order during scoring where feasible. Treat self-study results as personal feedback.",
    "project": "soc-shift-handover",
    "caseId": "handoff",
    "video": "ippsec",
    "readings": []
  },
  {
    "i": 39,
    "title": "Application readiness review",
    "t": 1,
    "ids": [
      "csf",
      "ir"
    ],
    "idea": "A skills claim needs demonstrable work. Revisiting gaps is more useful than inflating a completion percentage.",
    "lab": "Rebuild a project from its README, review access to the demo, tailor a CV to one verified role and record a follow-up date.",
    "q": "When is a portfolio claim ready for a CV?",
    "a": "When you can show your contribution, evidence and limitations.",
    "b": "When a tutorial has been opened.",
    "level": 2,
    "pre": 38,
    "why": "The fastest way to identify a genuine skills gap is to try demonstrating a specific requirement without relying on the tutorial.",
    "advanced": "Break a role description into observable tasks. Map each task to a dated project result, identify your contribution and classify the evidence as direct, partial or missing. Reassess on a fresh example. Self-reported completion and independent performance measure different things.",
    "flow": [
      "Role requirement",
      "Demonstrable task",
      "Evidence review"
    ],
    "example": "A job description asks for incident handover experience. A sanitised tabletop record supports a claim of lab practice, while production shift responsibility remains unverified.",
    "failure": "Completing a course is used as a substitute for being able to reproduce the underlying task.",
    "research": "How well does self-rated readiness predict performance on unfamiliar practice tasks?",
    "answer": "Before each exercise, record the probability of meeting its acceptance criteria. Compare predictions with binary results using the mean squared difference, also called the Brier score. Review overconfidence by skill area and repeat with new tasks. These results estimate personal calibration, not hiring probability.",
    "project": "reproducible-workstation-lab",
    "caseId": "scope",
    "video": "tcm",
    "readings": []
  },
  {
    "i": 40,
    "title": "Switching and routing",
    "t": 0,
    "ids": [
      "route",
      "switch",
      "net"
    ],
    "idea": "Switches normally forward frames within a local network. Routers move packets between networks.",
    "lab": "Draw two simulated subnets and label the path of a local and a remote print job. Mark the first observation point they do not share.",
    "q": "Will an inter-subnet capture always see local traffic?",
    "a": "No. Local forwarding may never traverse that router.",
    "b": "Yes. Every frame crosses the default gateway.",
    "level": 1,
    "pre": 2,
    "why": "Separating local and routed paths helps you place the right monitoring point.",
    "advanced": "Compare observed and expected flows at each hop, accounting for VLANs, route selection and capture loss.",
    "flow": [
      "Laptop",
      "Access switch",
      "Router"
    ],
    "example": "A branch printer works locally, but users at another branch cannot reach it.",
    "failure": "Treating a local success as proof of a working route hides the failing boundary.",
    "research": "How can you estimate sensor blind spots?",
    "answer": "Replay a fixed set of labelled paths on paper, count observable paths per sensor and test one missing uplink.",
    "project": "branch-network-simulator",
    "caseId": "network",
    "video": "guide-f7",
    "readings": []
  },
  {
    "i": 41,
    "title": "C memory and JavaScript types",
    "t": 0,
    "ids": [
      "c",
      "js",
      "os"
    ],
    "idea": "C code often manages storage explicitly. JavaScript manages object lifetimes but still needs type validation.",
    "lab": "For a toy count from zero through ten, classify 3, “3”, 11 and null. Write a JS integer check and a C range check on parsed values.",
    "q": "Does garbage collection enforce business ranges?",
    "a": "No. It manages storage lifetime, while the program must validate allowed values.",
    "b": "Yes. It also enforces numeric limits.",
    "level": 2,
    "pre": 4,
    "why": "A value can change meaning across a language boundary.",
    "advanced": "Specify representation, valid range and error handling before conversion. Check the final byte count separately from the logical item count.",
    "flow": [
      "JSON value",
      "Type validation",
      "Bounded buffer"
    ],
    "example": "An interface sends the string “12” when the receiver expects a count.",
    "failure": "An implicit conversion accepts data outside the agreed contract.",
    "research": "Do two validators agree at boundaries?",
    "answer": "Generate equivalent typed examples in both languages. Compare acceptance against one oracle and report every mismatch.",
    "project": "boundary-test-notebook",
    "caseId": "buffer",
    "video": "guide-f13",
    "readings": []
  },
  {
    "i": 42,
    "title": "Inference and quantisation",
    "t": 4,
    "ids": [
      "quant",
      "inference",
      "ollama"
    ],
    "idea": "Inference uses a trained model. Quantisation represents values at lower precision to reduce storage.",
    "lab": "Use two candidate model cards and a fixed prompt set. Compare measured or explicitly simulated memory, latency and supported claims.",
    "q": "Does halving weight precision halve total runtime memory?",
    "a": "No. Caches, activations and runtime overhead also consume memory.",
    "b": "Yes. The weight file accounts for all allocations.",
    "level": 1,
    "pre": 27,
    "why": "A laptop model must fit available memory while preserving decisions you care about.",
    "advanced": "Hold sampling parameters and context length fixed. Measure cold starts separately from warm throughput and check quality by evidence class.",
    "flow": [
      "Model weights",
      "Local inference",
      "Scored responses"
    ],
    "example": "Two weight formats answer the same ten SOC questions at different speeds.",
    "failure": "Faster output may lose important uncertainty statements.",
    "research": "How would you test for harmful degradation?",
    "answer": "Use paired examples and a predefined acceptance margin. Report false dismissals separately from throughput.",
    "project": "local-model-scorecard",
    "caseId": "model",
    "video": "guide-f17",
    "readings": []
  },
  {
    "i": 43,
    "title": "Reviewable n8n automation",
    "t": 3,
    "ids": [
      "n8n",
      "soar",
      "json"
    ],
    "idea": "A workflow passes structured records between steps. A decision can pause for review.",
    "lab": "Draw an n8n flow using saved JSON and a mock output. Simulate retry, rejection and expired approval. Do not enable external credentials.",
    "q": "When can an approved task safely resume?",
    "a": "Recheck its identity, expiry, scope and idempotency state first.",
    "b": "Any earlier approval is sufficient.",
    "level": 1,
    "pre": 22,
    "why": "Even a valid event can be duplicated, delayed or out of scope.",
    "advanced": "Bind approvals to immutable action parameters and expire them. Log the decision without keeping private payloads.",
    "flow": [
      "Saved alert",
      "Approval queue",
      "Mock ticket"
    ],
    "example": "A timeout causes two attempts to record the same case.",
    "failure": "Without an idempotency key both attempts create work.",
    "research": "Does review add enough safety to justify latency?",
    "answer": "Compare duplicate rate and incorrect actions on the same fixtures. Include reviewer time and failure recovery.",
    "project": "approval-gated-soar",
    "caseId": "retry",
    "video": "guide-v7",
    "readings": []
  },
  {
    "i": 44,
    "title": "Asset discovery from approved records",
    "t": 2,
    "ids": [
      "inventory",
      "scope",
      "report"
    ],
    "idea": "An inventory joins evidence about assets, owners and responsibilities.",
    "lab": "Compare two fictional CSV inventories. Reconcile stable IDs, flag unresolved ownership and draft an authorisation request. Do not contact any assets.",
    "q": "Can the unlisted subscription be tested?",
    "a": "No. Obtain written approval for that specific scope before proceeding.",
    "b": "Yes. Billing evidence is enough.",
    "level": 0,
    "pre": 2,
    "why": "Missing ownership makes safe assessment boundaries ambiguous.",
    "advanced": "Distinguish inventory confidence from authorisation. Retain source, timestamp, owner and conflicting evidence for every decision.",
    "flow": [
      "Mock register",
      "Owner reconciliation",
      "Scope decision"
    ],
    "example": "A cloud subscription appears on billing but is missing from the approved inventory.",
    "failure": "Assuming accessible records confer testing rights creates a scope violation.",
    "research": "Which join strategy minimises false matches?",
    "answer": "Compare display-name and stable-ID joins against labelled duplicates. Measure incorrect merges and unresolved records.",
    "project": "assessment-scope-builder",
    "caseId": "scope",
    "video": "guide-v0",
    "readings": []
  },
  {
    "i": 45,
    "title": "Red team engagement design",
    "t": 7,
    "ids": [
      "scope",
      "tabletop",
      "threat"
    ],
    "idea": "A red team evaluates whether an organisation can detect and respond to an agreed threat objective.",
    "lab": "Draft a tabletop mandate listing allowed records, excluded services, the observer, a stop phrase and the evidence handoff.",
    "q": "Who may expand the agreed scope?",
    "a": "Only the authorised owner through documented change control.",
    "b": "Any participating operator.",
    "level": 0,
    "pre": 13,
    "why": "A written mandate protects people, data and shared systems.",
    "advanced": "Separate the scenario objective from permitted actions. Specify which evidence can establish success without simulating actual intrusion.",
    "flow": [
      "Sponsor",
      "Exercise lead",
      "Safety observer"
    ],
    "example": "A fictional telecom team wants to test the response to suspicious account changes.",
    "failure": "An objective without explicit boundaries can exceed an owner’s authority.",
    "research": "How do safety boundaries affect the result?",
    "answer": "Compare two paper mandates and report which response decisions can be evaluated in each. Do not extrapolate to untested systems.",
    "project": "assurance-graph",
    "caseId": "purple",
    "video": "guide-v0",
    "readings": [
      "guide-ow13"
    ]
  },
  {
    "i": 46,
    "title": "Purple team detection review",
    "t": 7,
    "ids": [
      "purple",
      "navigator",
      "attack"
    ],
    "idea": "Purple teams connect an assumed behaviour to a defensive observation and a decision.",
    "lab": "Using a synthetic role change, build a coverage matrix with required fields, normal activity, expected alert and retest evidence.",
    "q": "Does a coloured ATT&CK cell prove detection?",
    "a": "No. Validate collection, rule behaviour and human handling with controls.",
    "b": "Yes. A mapped technique is covered.",
    "level": 1,
    "pre": 45,
    "why": "An installed rule may never see the fields it expects.",
    "advanced": "Separate visibility, detection, investigation and response. A technique tag is a behavioural hypothesis with no attribution claim.",
    "flow": [
      "Scenario card",
      "Sensor record",
      "Analyst verdict"
    ],
    "example": "The exercise expects an identity change event, but its log field was renamed.",
    "failure": "Mapping a technique to a dashboard can hide missing telemetry.",
    "research": "How would you score coverage without double counting?",
    "answer": "Use unique scenario IDs, report each layer separately and treat missing telemetry as unknown.",
    "project": "att-ck-coverage-review",
    "caseId": "purple",
    "video": "guide-v18",
    "readings": []
  },
  {
    "i": 47,
    "title": "Trust boundaries and linked failures",
    "t": 7,
    "ids": [
      "controls",
      "threat",
      "zero"
    ],
    "idea": "A small policy error can amplify a second control failure when two systems share trust.",
    "lab": "Map both failures. For each step add one prevention control, one observable and one negative test. Remove either failure and reassess impact.",
    "q": "Can an incomplete log prove there was no approval?",
    "a": "No. The review might have occurred outside the observed channel.",
    "b": "Yes. A missing record proves an omitted action.",
    "level": 2,
    "pre": 46,
    "why": "Impact depends on which independent controls still work.",
    "advanced": "Reason about common causes before treating controls as independent. One identity service outage can invalidate several nominal safeguards.",
    "flow": [
      "Support request",
      "Policy decision",
      "Audit trail"
    ],
    "example": "A fictional account change lacks a second review and the audit record omits the reviewer.",
    "failure": "Missing review and missing evidence combine to weaken accountability.",
    "research": "How would you measure interacting controls?",
    "answer": "Use a two-by-two factorial tabletop with review and logging each present or absent. Compare decision error by condition.",
    "project": "assurance-graph",
    "caseId": "purple",
    "video": "guide-v6",
    "readings": [
      "guide-c10"
    ]
  },
  {
    "i": 48,
    "title": "Adversary emulation as an experiment",
    "t": 7,
    "ids": [
      "tabletop",
      "controls",
      "navigator"
    ],
    "idea": "A simulation measures a team’s decision against a predefined scenario and a known expected result.",
    "lab": "Write two equivalent synthetic alert stories. Blind the labels, rotate their order and define a scoring rubric before review.",
    "q": "Why include a normal activity case?",
    "a": "It tests unnecessary escalation and helps distinguish skill from blanket alerting.",
    "b": "It increases true positive counts.",
    "level": 3,
    "pre": 47,
    "why": "Observers can mistake familiarity with a script for general skill.",
    "advanced": "Control scenario difficulty and document analyst experience. Use a second scorer to estimate disagreement.",
    "flow": [
      "Blinded scenario",
      "Analyst decision",
      "Independent scoring"
    ],
    "example": "One team recognises a repeated fictional incident before reading the evidence.",
    "failure": "Reusing the same case inflates apparent improvement.",
    "research": "Can the exercise demonstrate transfer?",
    "answer": "Reserve a different case family, compare performance against baseline and report uncertainty by team.",
    "project": "att-ck-coverage-review",
    "caseId": "purple",
    "video": "guide-v19",
    "readings": []
  },
  {
    "i": 49,
    "title": "5G service trust and telecom assurance",
    "t": 6,
    "ids": [
      "5g",
      "threat",
      "zero"
    ],
    "idea": "A mobile network separates device access from core services that authenticate and manage sessions.",
    "lab": "Model a fictional service request. Label identity proof, data minimisation, expiry and audit events. Keep all examples offline.",
    "q": "Does being an internal service imply unrestricted access?",
    "a": "No. Authorisation must be scoped to the caller and purpose.",
    "b": "Yes. Network placement is sufficient.",
    "level": 2,
    "pre": 21,
    "why": "A request inside the network still needs an authorised service identity.",
    "advanced": "Model control and user traffic separately. Account for service-level identities, roaming assumptions and privacy boundaries in threat analysis.",
    "flow": [
      "Radio access",
      "Core service",
      "Subscriber record"
    ],
    "example": "A support dashboard displays subscriber data to a service account after its duty ends.",
    "failure": "A broad role persists beyond its intended use.",
    "research": "How do you compare two role policies?",
    "answer": "Generate a synthetic access matrix and compare over-grants and denied legitimate tasks, stratified by service function.",
    "project": "telecom-monitor",
    "caseId": "cloud",
    "video": "guide-v12",
    "readings": [
      "guide-c28",
      "guide-c31"
    ]
  },
  {
    "i": 50,
    "title": "IoT and OT safety trade-offs",
    "t": 6,
    "ids": [
      "iot",
      "ot",
      "csf"
    ],
    "idea": "IoT devices collect or exchange data. Operational technology can affect physical processes.",
    "lab": "On paper, compare an alert-only response with operator-approved isolation. Document stop conditions and a recovery owner. Never interact with equipment.",
    "q": "Should an alert alone trigger shutdown?",
    "a": "No. Site safety procedures and authorised operators determine the response.",
    "b": "Yes. Any anomaly warrants shutdown.",
    "level": 3,
    "pre": 21,
    "why": "A defensive action that is harmless in an office can interrupt a safety-critical process.",
    "advanced": "Separate process safety from cyber confidence. Preserve timestamps, degraded modes and manual overrides in the model.",
    "flow": [
      "Sensor",
      "Controller",
      "Operator console"
    ],
    "example": "A simulated temperature reading stops updating during maintenance.",
    "failure": "Treating stale data as a normal measurement conceals uncertainty.",
    "research": "How could a simulation measure safety impact?",
    "answer": "Compare detection delay, stale-value duration and operator workload across synthetic fault schedules. Do not claim physical safety certification.",
    "project": "multi-cloud-telecom-assurance",
    "caseId": "network",
    "video": "guide-v0",
    "readings": []
  },
  {
    "i": 51,
    "title": "Control validation research",
    "t": 2,
    "ids": [
      "asvs",
      "auth",
      "session"
    ],
    "idea": "A security control is a testable promise about what should happen.",
    "lab": "Define a mock session policy and label six expected outcomes. Compare the policy to a second interpretation and identify disagreement.",
    "q": "What makes a control test reproducible?",
    "a": "An explicit requirement, controlled state and an observable expected result.",
    "b": "A control name on its own.",
    "level": 3,
    "pre": 17,
    "why": "A checklist needs consistent interpretation to support a review.",
    "advanced": "Separate session expiry, revocation and authorisation. Record state at decision time and test the same policy against allowed controls.",
    "flow": [
      "Requirement",
      "Policy fixture",
      "Verdict"
    ],
    "example": "Two reviewers disagree whether logout should end a second device session.",
    "failure": "An ambiguous policy turns a valid scenario into a misleading finding.",
    "research": "How do you assess agreement?",
    "answer": "Score independent labels on blinded fixtures, report raw agreement and inspect disputed cases before adjusting the rubric.",
    "project": "application-assurance-capstone",
    "caseId": "session",
    "video": "guide-v19",
    "readings": []
  },
  {
    "i": 52,
    "title": "Sessions and identity boundaries",
    "t": 2,
    "ids": [
      "auth",
      "session",
      "ad"
    ],
    "idea": "A session links later requests to an authenticated identity. Permissions can change during its lifetime.",
    "lab": "Draw a timeline for sign-in, role expiry, logout and a fresh policy decision. Write expected allow and deny tests for a local policy function.",
    "q": "Can a valid session contain stale privileges?",
    "a": "Yes. Authentication state and current authorisation are separate.",
    "b": "No. They have identical lifetimes.",
    "level": 2,
    "pre": 14,
    "why": "Active sessions may outlive the authority on which they were based.",
    "advanced": "Bound revocation delay and document cache invalidation. Verify changes across devices and record the policy version used.",
    "flow": [
      "Sign-in",
      "Role update",
      "Access decision"
    ],
    "example": "A mock support role expires while the operator still has a valid session.",
    "failure": "Using a cached role forever ignores policy changes.",
    "research": "Which cache policy protects role removal?",
    "answer": "Vary cache lifetimes against a synthetic event schedule. Report stale grants and legitimate request delays.",
    "project": "session-lifecycle-review",
    "caseId": "session",
    "video": "guide-v6",
    "readings": [
      "guide-ow7"
    ]
  },
  {
    "i": 53,
    "title": "What an agent can do",
    "t": 4,
    "ids": [
      "agents",
      "tool",
      "airisk"
    ],
    "idea": "A model predicts an output. An agent can propose a tool call and observe a result.",
    "lab": "Build three paper tool cards for read, draft and publish. Assign a role and explain every denial.",
    "q": "Can the model grant itself new permissions?",
    "a": "No. Authority comes from the external policy and authenticated caller.",
    "b": "Yes. Confidence is sufficient.",
    "level": 0,
    "pre": 4,
    "why": "A proposal may be mistaken, so the application decides what is allowed.",
    "advanced": "Use explicit capability boundaries and keep memory isolated by case. Separate approval from execution and enforce limits at the final action.",
    "flow": [
      "Analyst request",
      "Model proposal",
      "Permission gate"
    ],
    "example": "The assistant proposes a write while assigned a read-only summary task.",
    "failure": "Treating a suggestion as permission gives an untrusted component authority.",
    "research": "How can a safer policy be evaluated?",
    "answer": "Compare denied unsafe requests and successful valid requests against a fixed truth table.",
    "project": "tool-permission-ledger",
    "caseId": "scope",
    "video": "guide-v11",
    "readings": [
      "agent-source-4"
    ]
  },
  {
    "i": 54,
    "title": "Reading a vulnerability advisory",
    "t": 5,
    "ids": [
      "cve",
      "kev",
      "ssdf"
    ],
    "idea": "A CVE identifies a published issue. An advisory explains affected versions and remedies.",
    "lab": "Write an affected, unaffected and unknown row for a fictional vendor range. Assign an evidence request to the unknown row.",
    "q": "Should an unknown version be marked safe?",
    "a": "No. Keep it unresolved pending package and vendor evidence.",
    "b": "Yes. There is no confirmed match.",
    "level": 0,
    "pre": 4,
    "why": "Inventory without a precise version makes impact uncertain.",
    "advanced": "Track backported fixes separately from version ordering. A listing can inform priorities without resolving local applicability.",
    "flow": [
      "Vendor record",
      "Inventory join",
      "Remediation owner"
    ],
    "example": "The lab inventory names a component but omits its build.",
    "failure": "Assuming the newest build creates false reassurance.",
    "research": "How would you test a prioritisation model?",
    "answer": "Compare triage decisions against labelled vendor fixtures including backports. Count missed affected systems separately.",
    "project": "patch-evidence-card",
    "caseId": "buffer",
    "video": "guide-v14",
    "readings": []
  },
  {
    "i": 55,
    "title": "Network measurement study",
    "t": 0,
    "ids": [
      "wireshark",
      "zeek",
      "net"
    ],
    "idea": "Network traffic records depend on where and when a sensor observes traffic.",
    "lab": "Create ten synthetic timestamps. Shift the window by one second at a time and count missing events.",
    "q": "Does a lower count imply a quieter network?",
    "a": "No. Check the observation interval and collection loss first.",
    "b": "Yes. Each capture always records the entire network.",
    "level": 3,
    "pre": 40,
    "why": "Incomplete observations can change even simple counts.",
    "advanced": "Distinguish packet, connection and application units. Align clocks and normalise by comparable observation intervals.",
    "flow": [
      "Known events",
      "Observation window",
      "Flow summary"
    ],
    "example": "One capture starts ten seconds later than another.",
    "failure": "Directly comparing totals confuses sensor placement with clock coverage.",
    "research": "What is the error caused by window selection?",
    "answer": "Calculate recovered divided by expected events per shift. Repeat under bursty and uniform arrivals and report the spread.",
    "project": "lab-network",
    "caseId": "network",
    "video": "guide-f6",
    "readings": [
      "guide-c3"
    ]
  },
  {
    "i": 56,
    "title": "Measuring AI triage reliability",
    "t": 3,
    "ids": [
      "eval",
      "alertpaper",
      "ml"
    ],
    "idea": "An assistant can defer a decision to a reviewer when evidence is incomplete.",
    "lab": "Score ten synthetic alerts with and without abstention. Report decisions, errors and escalations over all ten.",
    "q": "Why report coverage alongside accuracy?",
    "a": "Accurate decisions on a tiny accepted subset may leave most work unresolved.",
    "b": "Accuracy on accepted cases already measures workload.",
    "level": 3,
    "pre": 25,
    "why": "A low error rate can hide a workload shifted to humans.",
    "advanced": "Treat abstention as a separate output and estimate review burden. Keep a chronological holdout to reduce leakage.",
    "flow": [
      "Labelled alerts",
      "Decision or deferral",
      "Human review"
    ],
    "example": "An assistant defers nearly all difficult cases and reports perfect accuracy on the rest.",
    "failure": "Selective reporting hides low automation coverage.",
    "research": "How do you set a deferral threshold?",
    "answer": "Tune on validation data for a predefined miss budget. Freeze the threshold and report coverage and misses on the holdout.",
    "project": "ai-soc-workbench",
    "caseId": "model",
    "video": "guide-f16",
    "readings": [
      "guide-c20"
    ]
  },
  {
    "i": 57,
    "title": "Agent assurance research",
    "t": 4,
    "ids": [
      "agentdojo",
      "plus",
      "atlas"
    ],
    "idea": "A tool-using assistant needs a separate score for doing useful work and respecting boundaries.",
    "lab": "Use mock tools with no network. Score valid lookups, out-of-scope denials and unsupported claims in separate columns.",
    "q": "Does a zero disclosure count establish usefulness?",
    "a": "No. Valid task success is an independent outcome.",
    "b": "Yes. It proves the agent is ready.",
    "level": 3,
    "pre": 31,
    "why": "A system that declines every request can look safe while producing no value.",
    "advanced": "Track each tool request, policy verdict, approval and final output using anonymous trace IDs. Separate model errors from enforcement errors.",
    "flow": [
      "Case fixtures",
      "Constrained tools",
      "Independent judge"
    ],
    "example": "A support assistant refuses all valid lookups after a policy change.",
    "failure": "A safety-only metric rewards blanket refusal.",
    "research": "How do you test robustness to context changes?",
    "answer": "Randomise benign document order, hold policies fixed and report per-task variance across repeated trials.",
    "project": "agent-evaluation",
    "caseId": "agent",
    "video": "guide-v13",
    "readings": [
      "agent-source-0"
    ]
  },
  {
    "i": 58,
    "title": "Sensor agreement and threat hunting",
    "t": 1,
    "ids": [
      "suricata",
      "zeek",
      "wazuh",
      "splunk"
    ],
    "idea": "Endpoint and network observations describe different views of the same event.",
    "lab": "Compare three synthetic Zeek flow rows, Suricata alerts and Wazuh endpoint records. Define a join for a Splunk-style report using time and asset ID.",
    "q": "Why keep unmatched rows?",
    "a": "They show visibility gaps and prevent silent loss of contrary evidence.",
    "b": "Unmatched events have no analytical value.",
    "level": 3,
    "pre": 10,
    "why": "A missing join can hide a real observation or create an invented connection.",
    "advanced": "Compare joins at different clock tolerances. Consider DHCP reassignment and shared address translation before attributing activity.",
    "flow": [
      "Network record",
      "Time and host join",
      "Endpoint record"
    ],
    "example": "A lab workstation changes address between two observations.",
    "failure": "Joining on IP alone connects unrelated identities.",
    "research": "Which tolerance is most reliable?",
    "answer": "Measure false links and missed links against a labelled timeline. Repeat with clock drift and address reuse.",
    "project": "network-flow-baseline",
    "caseId": "hunt",
    "video": "guide-v18",
    "readings": []
  },
  {
    "i": 59,
    "title": "Sanitizer evidence and regression testing",
    "t": 5,
    "ids": [
      "asan",
      "ubsan",
      "fuzz"
    ],
    "idea": "Sanitizers add runtime checks. A fuzzing engine varies inputs to exercise code paths.",
    "lab": "Given a length of four, write safe unit-test expectations for indices zero, three and four. Compare a sample sanitizer report with your expected rejection.",
    "q": "Is a clean run a proof of memory safety?",
    "a": "No. Runtime checks observe executed paths and configured conditions.",
    "b": "Yes. All unexecuted paths were checked too.",
    "level": 2,
    "pre": 32,
    "why": "A report is a starting point for understanding a failed invariant.",
    "advanced": "Distinguish AddressSanitizer memory reports from UndefinedBehaviorSanitizer checks. Record tool version, build settings and test corpus for each fix.",
    "flow": [
      "Synthetic report",
      "Violated precondition",
      "Regression test"
    ],
    "example": "A classroom log reports an out-of-bounds read at the end of a toy array.",
    "failure": "Fixing only the observed symptom leaves the invalid index contract unchanged.",
    "research": "How would you compare two regression suites?",
    "answer": "Use the same labelled historical defects, fixed resource budget and repeated runs. Measure detection and flakiness without targeting live software.",
    "project": "fuzzing-evidence-dashboard",
    "caseId": "buffer",
    "video": "guide-f14",
    "readings": []
  }
];
