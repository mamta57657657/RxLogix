export type ModuleGroup = 'PV Case Management' | 'PV Reports' | 'PV Signal' | 'Shared data';

export type Module = {
  slug: string;
  name: string;
  group: ModuleGroup;
  core?: boolean;
  tagline: string;
  problem: string;
  benefit: string;
  capabilities: string[];
  workflow: string[];
  ai: string;
  exampleTitle: string;
  exampleRows: { label: string; value: string; tone?: 'orange' | 'green' | 'blue' }[];
  nextAction: string;
  domains: string[];
  related: string[];
};

export const modules: Module[] = [
  {
    slug: 'pv-case-management', name: 'PV Case Management', group: 'PV Case Management', core: true,
    tagline: 'Move every case from receipt to submission with less re-keying.',
    problem: 'Safety teams lose time reconciling source documents, duplicate entries and follow-up across disconnected tools.',
    benefit: 'One reviewed case record, one audit trail and a clear next action for every user.',
    capabilities: ['Multi-source case intake', 'Medical coding and assessment', 'Expedited submission tracking'],
    workflow: ['Receive source', 'Check duplicates', 'Assess and code', 'Submit and archive'],
    ai: 'PVOne.AI suggests coding and a follow-up question; a qualified reviewer approves both.',
    exampleTitle: 'Case RX-2048 · Initial + follow-up',
    exampleRows: [
      { label: 'Report', value: 'Suspected hepatic injury · Serious', tone: 'orange' },
      { label: 'Missing detail', value: 'Patient medical history' },
      { label: 'Follow-up response', value: 'Received 14 May · source attached', tone: 'blue' },
      { label: 'Review', value: 'Medically reviewed · version 3', tone: 'green' },
    ],
    nextAction: 'Reviewer confirms the updated narrative before regulatory submission.',
    domains: ['human-health', 'animal-health', 'medical-inquiries'], related: ['pv-triage', 'pv-portal', 'pv-gateway'],
  },
  {
    slug: 'pv-triage', name: 'PV Triage', group: 'PV Case Management',
    tagline: 'See what needs attention first—and why.',
    problem: 'Incoming reports arrive with different urgency, formats and clocks, making manual prioritization inconsistent.',
    benefit: 'Transparent priority rules route work without hiding the reason from the reviewer.',
    capabilities: ['Configurable priority rules', 'Seriousness and validity checks', 'Ownership and due-time routing'],
    workflow: ['Ingest report', 'Check minimum criteria', 'Score urgency', 'Route to owner'],
    ai: 'PVOne.AI classifies the report and explains the features behind its suggested priority.',
    exampleTitle: 'Two reports · Same intake queue',
    exampleRows: [
      { label: 'RX-2051 · Priority 1', value: 'Serious, valid · expedited clock active', tone: 'orange' },
      { label: 'Next action', value: 'Assign to medical reviewer now' },
      { label: 'RX-2052 · Priority 3', value: 'Non-serious · reporter identity missing', tone: 'blue' },
      { label: 'Next action', value: 'Request valid reporter details' },
    ],
    nextAction: 'A triage lead can override priority; the original reason and override remain visible.',
    domains: ['human-health', 'medical-devices', 'medication-errors'], related: ['pv-case-management', 'pv-central'],
  },
  {
    slug: 'pv-gateway', name: 'PV Gateway', group: 'PV Case Management',
    tagline: 'Exchange safety data electronically, with acknowledgement in view.',
    problem: 'Partners and regulators need reliable E2B exchange without manual file handling or uncertain delivery status.',
    benefit: 'A traceable exchange connects sender, recipient, message and acknowledgement.',
    capabilities: ['E2B(R3) message exchange', 'Partner profile management', 'Acknowledgement reconciliation'],
    workflow: ['Validate message', 'Transmit securely', 'Receive ACK', 'Resolve exceptions'],
    ai: 'PVOne.AI flags malformed fields for review; it never transmits without configured controls.',
    exampleTitle: 'Exchange MSG-8841 · E2B(R3)',
    exampleRows: [
      { label: 'Sender', value: 'Example Marketing Authorization Holder' },
      { label: 'Recipient', value: 'Example Regional Authority' },
      { label: 'Message', value: 'ICSR 2026-00482 · checksum verified' },
      { label: 'Acknowledgement', value: 'ACK 01 received · 09:42 UTC', tone: 'green' },
    ],
    nextAction: 'No action required; the case and acknowledgement are reconciled automatically.',
    domains: ['human-health', 'animal-health', 'cosmetovigilance'], related: ['pv-case-management', 'pv-datahub'],
  },
  {
    slug: 'pv-portal', name: 'PV Portal', group: 'PV Case Management',
    tagline: 'Make the next follow-up easy to answer.',
    problem: 'Email follow-up creates incomplete replies, detached source documents and repeated outreach.',
    benefit: 'A secure, guided request collects exactly what the case reviewer needs.',
    capabilities: ['Secure reporter access', 'Structured follow-up forms', 'Source document return'],
    workflow: ['Select missing items', 'Issue secure request', 'Reporter responds', 'Reconcile to case'],
    ai: 'PVOne.AI drafts plain-language questions from missing case fields for reviewer approval.',
    exampleTitle: 'Follow-up FU-311 · Synthetic reporter view',
    exampleRows: [
      { label: 'Requested item', value: 'Concomitant medication start date' },
      { label: 'Response', value: '03 April 2026', tone: 'blue' },
      { label: 'Attachment', value: 'redacted-source-example.pdf · synthetic' },
      { label: 'Return to case', value: 'Matched to RX-2048 · ready to review', tone: 'green' },
    ],
    nextAction: 'The reviewer accepts or rejects the returned value before the case is updated.',
    domains: ['human-health', 'medical-inquiries', 'product-safety-complaints'], related: ['pv-case-management', 'pv-quality'],
  },
  {
    slug: 'pv-reports', name: 'PV Reports', group: 'PV Reports', core: true,
    tagline: 'Turn safety data into periodic and one-off answers.',
    problem: 'Aggregate reporting and urgent queries often depend on separate extracts, spreadsheets and repeated validation.',
    benefit: 'Governed queries, reusable outputs and consistent lineage support both reporting modes.',
    capabilities: ['Aggregate reporting', 'Self-service ad hoc queries', 'Reusable templates and scheduling'],
    workflow: ['Define population', 'Run governed query', 'Review output', 'Publish or schedule'],
    ai: 'PVOne.AI suggests a narrative summary from reviewed tables; source numbers stay linked.',
    exampleTitle: 'Two reporting tasks · One data foundation',
    exampleRows: [
      { label: 'Periodic summary', value: 'PBRER · Q1 2026 · locked population' },
      { label: 'Result', value: '42 cases in scope · 6 serious · synthetic', tone: 'blue' },
      { label: 'One-off query', value: 'Hepatic events · Product A · Q1 2026' },
      { label: 'Result', value: '8 cases · query RXQ-118 · validated', tone: 'green' },
    ],
    nextAction: 'Open PV Publisher to place the reviewed table into a report section.',
    domains: ['human-health', 'medical-affairs', 'animal-health'], related: ['pv-publisher', 'pv-datahub', 'pv-analytics'],
  },
  {
    slug: 'pv-central', name: 'PV Central', group: 'PV Reports',
    tagline: 'Run safety operations from one workload view.',
    problem: 'Operational risk is hidden across mailboxes, spreadsheets and individual task lists.',
    benefit: 'Teams see pending workload, due dates and exceptions before compliance is affected.',
    capabilities: ['Workload dashboards', 'Late-case monitoring', 'Operational task ownership'],
    workflow: ['Consolidate tasks', 'Monitor due times', 'Escalate exceptions', 'Confirm completion'],
    ai: 'PVOne.AI highlights unusual backlog movement; managers decide whether to escalate.',
    exampleTitle: 'Operations board · Japan region',
    exampleRows: [
      { label: 'Pending workload', value: '18 cases · 6 awaiting medical review' },
      { label: 'Needs attention', value: 'RX-2031 · submission due in 3 hours', tone: 'orange' },
      { label: 'Owner', value: 'Medical Review Group B' },
      { label: 'Other work', value: '17 cases within expected timeline', tone: 'green' },
    ],
    nextAction: 'Assign a reviewer to RX-2031 and record the operational escalation.',
    domains: ['human-health', 'medical-devices', 'medication-errors'], related: ['pv-triage', 'pv-quality'],
  },
  {
    slug: 'pv-quality', name: 'PV Quality', group: 'PV Reports',
    tagline: 'Trace a quality finding all the way to resolution.',
    problem: 'Sampling results and corrective actions lose context when managed outside the safety workflow.',
    benefit: 'Every finding keeps its evidence, accountable role and verified resolution together.',
    capabilities: ['Quality sampling', 'Findings and CAPA tracking', 'Effectiveness review'],
    workflow: ['Sample case', 'Record finding', 'Assign correction', 'Verify resolution'],
    ai: 'PVOne.AI groups similar findings to support review; quality staff determine root cause.',
    exampleTitle: 'Quality finding QF-076',
    exampleRows: [
      { label: 'Initial finding', value: 'Event term coded to less specific PT', tone: 'orange' },
      { label: 'Responsible role', value: 'Coding Quality Lead' },
      { label: 'Correction', value: 'Recoded and coder coaching completed' },
      { label: 'Resolution', value: 'Effectiveness check passed · closed', tone: 'green' },
    ],
    nextAction: 'The finding is closed; its audit trail remains available for inspection.',
    domains: ['human-health', 'product-safety-complaints', 'cosmetovigilance'], related: ['pv-central', 'pv-case-management'],
  },
  {
    slug: 'pv-publisher', name: 'PV Publisher', group: 'PV Reports',
    tagline: 'Connect reviewed tables to a publishable safety report.',
    problem: 'Manual document assembly breaks lineage and makes late data changes difficult to control.',
    benefit: 'Approved content flows from input table to report section to controlled final output.',
    capabilities: ['Controlled authoring', 'Table and figure reuse', 'Review and publishing workflow'],
    workflow: ['Select reviewed input', 'Draft section', 'Approve content', 'Publish output'],
    ai: 'PVOne.AI drafts narrative with citations to source tables; authors retain editorial control.',
    exampleTitle: 'PBRER · Section 6.2',
    exampleRows: [
      { label: 'Input table', value: 'T-06 Hepatic events · approved v2' },
      { label: 'Report section', value: '6.2 Evaluation of risks · draft v4', tone: 'blue' },
      { label: 'Review', value: 'Medical and QC approvals recorded' },
      { label: 'Final output', value: 'PBRER_ProductA_Q1.pdf · published', tone: 'green' },
    ],
    nextAction: 'Download the synthetic publication package with its source-link manifest.',
    domains: ['human-health', 'animal-health', 'medical-affairs'], related: ['pv-reports', 'pv-agreements'],
  },
  {
    slug: 'pv-agreements', name: 'PV Agreements', group: 'PV Reports',
    tagline: 'Know which partner owes what, and when.',
    problem: 'Safety obligations sit inside long agreements while operational teams track deadlines elsewhere.',
    benefit: 'Structured obligations connect each partner, due date and accountable role.',
    capabilities: ['Agreement repository', 'Obligation extraction and review', 'Compliance calendars'],
    workflow: ['Register agreement', 'Confirm obligations', 'Schedule tasks', 'Evidence completion'],
    ai: 'PVOne.AI proposes obligation candidates with clause references for legal and PV review.',
    exampleTitle: 'Agreement SDEA-014 · Obligation 7',
    exampleRows: [
      { label: 'Parties', value: 'Example Pharma / Example Distribution Partner' },
      { label: 'Obligation', value: 'Monthly reconciliation of cases' },
      { label: 'Due date', value: '30 June 2026', tone: 'orange' },
      { label: 'Responsible role', value: 'Partner Safety Operations', tone: 'blue' },
    ],
    nextAction: 'Upload the reviewed reconciliation record to complete the obligation.',
    domains: ['human-health', 'animal-health', 'medical-devices'], related: ['pv-central', 'pv-gateway'],
  },
  {
    slug: 'pv-signal', name: 'PV Signal', group: 'PV Signal', core: true,
    tagline: 'Move from a statistical alert to a documented decision.',
    problem: 'Detection, supporting cases, medical assessment and final disposition are often separated.',
    benefit: 'One signal record preserves the evidence and the reasoning behind every decision.',
    capabilities: ['Multi-source signal detection', 'Validated assessment workflow', 'Signal tracking and disposition'],
    workflow: ['Detect alert', 'Review supporting cases', 'Assess evidence', 'Record disposition'],
    ai: 'PVOne.AI prioritizes review and summarizes evidence; safety scientists make the decision.',
    exampleTitle: 'Signal SIG-042 · Product A / Hepatic injury',
    exampleRows: [
      { label: 'Alert', value: 'Disproportionality threshold crossed', tone: 'orange' },
      { label: 'Supporting cases', value: '8 in-house · 23 public database · synthetic' },
      { label: 'Assessment', value: 'Confounding reviewed · literature appended' },
      { label: 'Disposition', value: 'Validated signal · continue evaluation', tone: 'green' },
    ],
    nextAction: 'Open a risk assessment and schedule the next evidence review.',
    domains: ['human-health', 'cosmetovigilance', 'medical-affairs'], related: ['pv-analytics', 'pv-risk-manager', 'pv-datahub'],
  },
  {
    slug: 'pv-risk-manager', name: 'PV Risk Manager', group: 'PV Signal',
    tagline: 'Keep risk, mitigation and follow-up connected.',
    problem: 'Risk plans lose effectiveness when actions and evidence of completion sit in separate trackers.',
    benefit: 'Each important risk has an owner, mitigation action and measurable follow-up.',
    capabilities: ['Risk register', 'Mitigation planning', 'Effectiveness monitoring'],
    workflow: ['Confirm risk', 'Plan mitigation', 'Assign action', 'Measure effectiveness'],
    ai: 'PVOne.AI surfaces related signals and prior actions for reviewer consideration.',
    exampleTitle: 'Important identified risk RSK-019',
    exampleRows: [
      { label: 'Risk', value: 'Hepatic injury · Product A' },
      { label: 'Mitigation action', value: 'Update prescriber guide and label', tone: 'blue' },
      { label: 'Owner / due', value: 'Risk Management Lead / 15 July' },
      { label: 'Follow-up measure', value: 'Prescriber guide acknowledgement rate', tone: 'green' },
    ],
    nextAction: 'Review acknowledgement data at the scheduled effectiveness checkpoint.',
    domains: ['human-health', 'animal-health', 'medical-devices'], related: ['pv-signal', 'pv-publisher'],
  },
  {
    slug: 'pv-analytics', name: 'PV Analytics', group: 'PV Signal',
    tagline: 'Compare the same population, period and question.',
    problem: 'Scientific comparisons become unreliable when filters and denominators are invisible.',
    benefit: 'Charts and summaries carry their population, time window and data source with them.',
    capabilities: ['Interactive safety analytics', 'Standardized comparison cohorts', 'Exportable scientific summaries'],
    workflow: ['Define cohort', 'Lock comparison', 'Explore results', 'Document interpretation'],
    ai: 'PVOne.AI suggests patterns to investigate without changing the underlying cohort.',
    exampleTitle: 'Comparison AN-114 · Q1 vs Q2 2026',
    exampleRows: [
      { label: 'Population', value: 'Product A · spontaneous valid cases' },
      { label: 'Periods', value: 'Q1: 42 cases / Q2: 51 cases · synthetic' },
      { label: 'Hepatic injury rate', value: '19.0% → 15.7% · same denominator rule', tone: 'blue' },
      { label: 'Result', value: 'No causal conclusion · explore exposure change', tone: 'green' },
    ],
    nextAction: 'Open the case listing and assess exposure before scientific interpretation.',
    domains: ['medical-affairs', 'human-health', 'cosmetovigilance'], related: ['pv-signal', 'pv-reports', 'pv-datahub'],
  },
  {
    slug: 'pv-clinical', name: 'PV Clinical', group: 'PV Signal',
    tagline: 'Review clinical safety in the context of the study.',
    problem: 'Trial events require study group, protocol and review-question context that general case views omit.',
    benefit: 'Clinical reviewers see the event, treatment group and exact question together.',
    capabilities: ['Study-aware safety review', 'Treatment group comparison', 'Clinical review workflow'],
    workflow: ['Select study', 'Review event', 'Compare study groups', 'Answer review question'],
    ai: 'PVOne.AI summarizes relevant event history with source links for the clinical reviewer.',
    exampleTitle: 'Study EX-201 · Event review',
    exampleRows: [
      { label: 'Event', value: 'ALT elevation · Grade 3 · synthetic', tone: 'orange' },
      { label: 'Study group', value: 'Product A 50 mg · blinded review copy' },
      { label: 'Context', value: 'Cycle 2, Day 8 · concomitant medication recorded' },
      { label: 'Review question', value: 'Does event meet protocol DILI criteria?', tone: 'blue' },
    ],
    nextAction: 'The clinical safety physician records the assessment and requested labs.',
    domains: ['human-health', 'medical-affairs'], related: ['pv-case-management', 'pv-analytics'],
  },
  {
    slug: 'pv-datahub', name: 'PV DataHub', group: 'Shared data',
    tagline: 'One governed safety data foundation for reporting and analysis.',
    problem: 'Repeated extracts create inconsistent numbers and make lineage difficult to prove.',
    benefit: 'Two or more sources become one versioned, analysis-ready safety dataset.',
    capabilities: ['E2B(R3) data model', 'Multi-source ETL and versioning', 'Secure APIs and BI connectivity'],
    workflow: ['Connect sources', 'Transform and validate', 'Version safety data', 'Serve downstream products'],
    ai: 'PVOne.AI uses governed data with product-level access controls; PVOne.AI is not a separate data store.',
    exampleTitle: 'Data lineage · Synthetic source map',
    exampleRows: [
      { label: 'Source 1', value: 'Safety system cases · E2B(R3)' },
      { label: 'Source 2', value: 'Public safety dataset · de-identified' },
      { label: 'Shared output', value: 'Versioned Product A cohort', tone: 'blue' },
      { label: 'Used by', value: 'PV Reports + PV Signal', tone: 'green' },
    ],
    nextAction: 'Open either downstream product to inspect the same governed population.',
    domains: ['human-health', 'medical-affairs', 'medical-devices'], related: ['pv-reports', 'pv-signal', 'pv-analytics'],
  },
];

export type Domain = {
  slug: string; name: string; icon: string; summary: string; problem: string;
  event: string; details: { label: string; value: string }[]; action: string; product: string;
};

export const domains: Domain[] = [
  { slug: 'human-health', name: 'Human Health', icon: 'heart', summary: 'From adverse event intake to benefit–risk decisions.', problem: 'Global teams must act quickly without losing medical context.', event: 'Suspected adverse event after Product A', details: [{ label: 'Event report', value: 'Dyspnoea · serious · hospitalization' }, { label: 'Follow-up question', value: 'Confirm onset relative to first dose' }, { label: 'Case state', value: 'Valid initial report · synthetic' }], action: 'A medical reviewer assesses the updated chronology and reporting clock.', product: 'pv-case-management' },
  { slug: 'animal-health', name: 'Animal Health', icon: 'paw', summary: 'Veterinary safety with species and product context intact.', problem: 'Veterinary reports combine animal, owner and product-use details.', event: 'Suspected veterinary adverse reaction', details: [{ label: 'Species', value: 'Canine · 4-year-old retriever' }, { label: 'Suspected reaction', value: 'Lethargy after first dose' }, { label: 'Report state', value: 'Valid · synthetic example' }], action: 'The veterinary reviewer confirms concomitant treatments and outcome.', product: 'pv-case-management' },
  { slug: 'medical-devices', name: 'Medical Devices', icon: 'device', summary: 'Connect device incidents to investigation and reporting.', problem: 'Device model and incident chronology determine the next step.', event: 'Infusion device stopped during use', details: [{ label: 'Device model', value: 'InfuFlow X2 · synthetic model' }, { label: 'Incident', value: 'Unexpected occlusion alarm and stop' }, { label: 'Patient impact', value: 'No injury reported' }], action: 'PV Triage prioritizes the incident for device investigation.', product: 'pv-triage' },
  { slug: 'cosmetovigilance', name: 'Cosmetovigilance', icon: 'sparkles', summary: 'Structure cosmetic reactions without forcing a drug workflow.', problem: 'Product, application site and reaction need consistent review.', event: 'Skin reaction after cosmetic use', details: [{ label: 'Product', value: 'Example daily moisturizer · batch C26' }, { label: 'Reaction', value: 'Erythema at application site' }, { label: 'Exposure', value: 'First use · face and neck' }], action: 'PV Signal groups compatible reactions for scientific assessment.', product: 'pv-signal' },
  { slug: 'product-safety-complaints', name: 'Product Safety & Complaints', icon: 'shield', summary: 'Join the quality complaint to its potential safety concern.', problem: 'A product defect and an adverse event may enter through different teams.', event: 'Packaging defect with possible safety impact', details: [{ label: 'Quality complaint', value: 'Seal integrity failure · lot EX-44' }, { label: 'Safety concern', value: 'Possible contamination exposure' }, { label: 'Reporter', value: 'Pharmacist · synthetic' }], action: 'PV Quality links the complaint and safety assessment without duplication.', product: 'pv-quality' },
  { slug: 'medical-affairs', name: 'Medical Affairs', icon: 'flask', summary: 'Answer scientific questions with traceable safety evidence.', problem: 'Evidence requests need reproducible cohorts, not disconnected charts.', event: 'Scientific inquiry on hepatic risk', details: [{ label: 'Evidence question', value: 'How does event frequency vary by exposure?' }, { label: 'Analysis', value: 'Same population and denominator across periods' }, { label: 'Output', value: 'Reviewed table with case-level drilldown' }], action: 'PV Analytics supports the response with a governed comparison.', product: 'pv-analytics' },
  { slug: 'medical-inquiries', name: 'Medical Inquiries', icon: 'message', summary: 'Turn a request for information into safe, complete follow-up.', problem: 'A routine inquiry can contain a potential safety report.', event: 'Request for administration information', details: [{ label: 'Inquiry', value: 'Can Product A be taken with food?' }, { label: 'Potential safety follow-up', value: 'Reporter mentions nausea after dose' }, { label: 'Next state', value: 'Safety relevance needs confirmation' }], action: 'PV Portal collects the missing safety details through a secure request.', product: 'pv-portal' },
  { slug: 'medication-errors', name: 'Medication Errors', icon: 'alert', summary: 'See intended dose, reported dose and preventability context.', problem: 'Dosing discrepancies require precise reconstruction before assessment.', event: 'Reported dosing error', details: [{ label: 'Intended dose', value: '50 mg once daily' }, { label: 'Reported dose', value: '100 mg once daily for two days' }, { label: 'Outcome', value: 'Dizziness · recovering · synthetic' }], action: 'PV Case Management captures the error and prompts targeted follow-up.', product: 'pv-case-management' },
];

export const agents = [
  { name: 'Intake Classifier', workflow: 'Case intake', purpose: 'Classify source and report type', input: 'Redacted source document', output: 'Suggested report type + rationale', reviewer: 'Intake specialist', status: 'Available', module: 'pv-triage' },
  { name: 'Follow-up Composer', workflow: 'Case processing', purpose: 'Draft targeted missing-information requests', input: 'Approved case fields and gaps', output: 'Editable follow-up questions', reviewer: 'Case processor', status: 'Available', module: 'pv-portal' },
  { name: 'Narrative Assistant', workflow: 'Case processing', purpose: 'Draft a source-linked case narrative', input: 'Reviewed case chronology', output: 'Draft narrative with citations', reviewer: 'Medical reviewer', status: 'Available', module: 'pv-case-management' },
  { name: 'Aggregate Author', workflow: 'Reporting', purpose: 'Draft narrative for reviewed tables', input: 'Approved tables and report section', output: 'Editable section with source links', reviewer: 'Report author', status: 'Available', module: 'pv-publisher' },
  { name: 'Signal Evidence Scout', workflow: 'Signal review', purpose: 'Group potentially relevant evidence', input: 'Defined product–event cohort', output: 'Ranked evidence for assessment', reviewer: 'Safety scientist', status: 'Limited release', module: 'pv-signal' },
  { name: 'Risk Action Monitor', workflow: 'Risk management', purpose: 'Surface due and incomplete actions', input: 'Approved risk plan', output: 'Action reminders and exceptions', reviewer: 'Risk management lead', status: 'Planned', module: 'pv-risk-manager' },
];

export type ResourceKind = 'Case studies' | 'Webinars' | 'Events' | 'Podcasts' | 'Insights' | 'Publications' | 'News';
export type Resource = {
  slug: string; kind: ResourceKind; title: string; summary: string; date: string;
  product: string; domain: string; duration?: string; speaker?: string; location?: string;
  outcome?: string; fileSize?: string; source?: string; body: string[]; transcript?: string[]; video?: string;
};

const film = 'https://videos.pexels.com/video-files/8381442/8381442-uhd_3840_2160_25fps.mp4';
export const resources: Resource[] = [
  { slug: 'global-pv-platform-consolidation', kind: 'Case studies', title: 'Consolidating a global PV landscape', summary: 'How a top-15 pharmaceutical company planned one platform across case, reporting and signal work.', date: '2024-01-08', product: 'PV Case Management', domain: 'Human Health', outcome: 'Envisioned reduction of up to 75% in manual intake tasks; program target, not guaranteed result.', body: ['The starting landscape included more than 100 business systems and repeated manual intervention. The future-state program connected intake, processing, aggregate reporting, signal management and risk oversight.', 'The published account distinguishes envisioned benefits from measured outcomes. Read the source for scope and assumptions.'], source: 'https://rxlogix.com/revolutionizing-global-pharmacovigilance-at-a-top-15-pharmaceutical-company/' },
  { slug: 'mid-market-biotech-audit-readiness', kind: 'Case studies', title: 'Building quality into case processing', summary: 'A practical view of review checkpoints, coding quality and inspection-ready history.', date: '2025-11-12', product: 'PV Quality', domain: 'Human Health', outcome: 'RxLogix publishes a 53% audit-score improvement example; see the linked product evidence for scope.', body: ['A mid-market biotech focused on repeatable quality checks rather than adding another end-of-process review.', 'The workflow links findings, responsible roles and effectiveness checks so teams can explain not only what changed, but why.'], source: 'https://rxlogix.com/platform/pv-case-management/' },
  { slug: 'signal-detection-practice', kind: 'Webinars', title: 'Signal detection in practice: alert to assessment', summary: 'A 30-minute recorded walkthrough using a synthetic product–event cohort.', date: '2026-04-16', product: 'PV Signal', domain: 'Human Health', duration: '30 min', speaker: 'Amit Aggarwal · VP, PV Products', video: film, body: ['See how supporting cases, literature and a documented disposition remain connected.', 'The product walkthrough is accompanied by a laboratory film from Pexels; no customer or patient data is shown.'], transcript: ['Welcome. In this session we follow a synthetic signal from initial alert to documented assessment.', 'First, we lock the product, event and period so every supporting case belongs to the same review population.', 'Next, a safety scientist evaluates confounding and literature. The system records the decision; it does not replace scientific judgement.', 'Finally, a validated signal moves to risk evaluation with its evidence history intact.'] },
  { slug: 'aggregate-reporting-without-rework', kind: 'Webinars', title: 'Aggregate reporting without the rework', summary: 'Live clinic: governed queries, reviewed tables and controlled authoring.', date: '2026-09-17', product: 'PV Reports', domain: 'Human Health', duration: '45 min', speaker: 'Awais Ali · VP, Product & Solutions Innovation', video: film, body: ['Bring your reporting questions to a live working session.', 'Register directly on this page while the session is upcoming. After it ends, registration closes and the captioned replay remains available.'], transcript: ['Welcome to the aggregate reporting clinic. We begin with one governed population for both periodic and ad hoc questions.', 'A reviewed table keeps its query, period and approval state before it enters a report section.', 'PV Publisher connects that table to controlled authoring, so late changes remain visible.', 'The final output retains its review history and source-link manifest.'] },
  { slug: 'human-ai-case-review', kind: 'Webinars', title: 'Human + AI: designing the case review checkpoint', summary: 'Recorded discussion on suggestions, confidence and accountable decisions.', date: '2026-02-19', product: 'PV Case Management', domain: 'Human Health', duration: '28 min', speaker: 'Raj More · Chief Architect & CEO', video: film, body: ['A practical governance discussion for safety and quality leaders.', 'Illustrative media; transcript contains the complete session summary.'], transcript: ['AI can suggest a classification, a question or a draft narrative. Each suggestion needs a clear reviewer and a visible source.', 'Confidence is not a decision. Reviewers must be able to edit, reject and record the final outcome.', 'That decision history is the foundation of useful oversight and continuous improvement.'] },
  { slug: 'dia-japan-2026', kind: 'Events', title: 'DIA Japan 2026 · Safety innovation exchange', summary: 'Meet the team for focused discussions on unified safety operations.', date: '2026-10-12', product: 'PVOne.AI', domain: 'Human Health', location: 'Tokyo, Japan · 09:00 JST', body: ['Join RxLogix for a working conversation on case, reporting and signal orchestration.', 'Request a meeting through the demo form and select the Japan region.'] },
  { slug: 'pv-risk-workshop-boston', kind: 'Events', title: 'PV Risk Workshop', summary: 'A past working session on risk actions and effectiveness measures.', date: '2026-03-10', product: 'PV Risk Manager', domain: 'Human Health', location: 'Boston, MA · past event', body: ['This event has ended. Its archived summary remains available.', 'Explore PV Risk Manager or request a tailored risk-management walkthrough.'] },
  { slug: 'five-minutes-case-triage', kind: 'Podcasts', title: 'Five minutes: what good triage explains', summary: 'Why priority without a reason creates more work, not less.', date: '2026-05-06', product: 'PV Triage', domain: 'Human Health', duration: '5 min', speaker: 'RxLogix Product Team', body: ['A short audio brief on transparent priority and accountable override.'], transcript: ['A priority label is only useful when the reviewer can see the reason. Seriousness, validity and the active reporting clock each play a different role.', 'Good triage also names the next action. A valid serious report may need immediate medical review. An invalid report may need reporter follow-up.', 'Finally, an override should be easy to make and impossible to hide. That keeps the operation both flexible and auditable.'] },
  { slug: 'five-minutes-data-lineage', kind: 'Podcasts', title: 'Five minutes: lineage is a product feature', summary: 'A concise explanation of why reporting starts with governed data.', date: '2026-01-21', product: 'PV DataHub', domain: 'Medical Affairs', duration: '6 min', speaker: 'RxLogix Product Team', body: ['An audio brief on sources, versions and reproducible analysis.'], transcript: ['Lineage answers a simple question: where did this number come from? The answer should include source, transformation, population and version.', 'When reporting and signal review use the same governed data foundation, teams spend less time reconciling extracts.', 'That consistency is not only an IT benefit. It gives scientific reviewers more time to interpret evidence.'] },
  { slug: 'three-questions-ai-governance', kind: 'Insights', title: 'Three questions to ask before deploying PV AI', summary: 'Start with reviewer, evidence and decision history.', date: '2026-06-03', product: 'PVOne.AI', domain: 'Human Health', body: ['Who is accountable for the final decision? If the answer is unclear, the workflow is not ready.', 'Which source supports the suggestion? A useful interface keeps the evidence close enough to inspect.', 'Can a reviewer edit or reject the output, and can the team reconstruct that history later? Governance should be part of the ordinary workflow, not a separate report.'] },
  { slug: 'periodic-vs-adhoc-reporting', kind: 'Insights', title: 'Periodic vs ad hoc reporting: what should stay the same?', summary: 'Different questions can still share definitions, access and lineage.', date: '2026-03-25', product: 'PV Reports', domain: 'Medical Affairs', body: ['A scheduled aggregate report and an urgent medical query have different cadences. They should not have different definitions of a valid case.', 'Reusable populations, versioned data and review states reduce avoidable reconciliation.', 'Self-service works best when flexibility is paired with clear governance.'] },
  { slug: 'unified-not-monolithic', kind: 'Insights', title: 'Unified does not have to mean monolithic', summary: 'How modular products can still share a common operating picture.', date: '2025-12-04', product: 'PV DataHub', domain: 'Human Health', body: ['Teams adopt capabilities at different speeds. A modular platform respects that reality.', 'Unity comes from shared data, identity, audit and workflow conventions—not from forcing every team into the same screen.', 'Start with the most urgent workflow and add connected modules without rebuilding the foundation.'] },
  { slug: 'ai-decision-history-guide', kind: 'Publications', title: 'A practical guide to AI decision history', summary: 'Fields and review checkpoints for a reconstructable human–AI workflow.', date: '2026-05-20', product: 'PVOne.AI', domain: 'Human Health', fileSize: 'Web publication · 8 min read', body: ['Record the input context, suggested field and value, model version, confidence where available, reviewer edit and final outcome.', 'Keep the original suggestion beside the final decision. Replacing one with the other removes useful oversight.', 'This guide is informational and does not replace your quality or regulatory procedures.'] },
  { slug: 'signal-review-checklist', kind: 'Publications', title: 'Signal review checklist', summary: 'A compact review aid covering cohort, cases, confounding and disposition.', date: '2026-02-05', product: 'PV Signal', domain: 'Human Health', fileSize: 'Web checklist · 6 items', body: ['Confirm product–event definition and review period.', 'Reconcile supporting cases and data sources.', 'Document confounding, literature and alternative explanations.', 'Record assessment, disposition, owner and next review date.'] },
  { slug: 'pvone-ai-fourth-generation', kind: 'News', title: 'RxLogix launches fourth-generation PVOne.AI', summary: 'Agentic orchestration expands across safety workflows with human-in-the-loop controls.', date: '2026-04-23', product: 'PVOne.AI', domain: 'Human Health', body: ['The announcement describes domain-trained models and intelligent orchestration across case, reporting and signal workflows.', 'Published performance figures are “up to” estimates with workflow-specific scope; they are not universal guarantees.'], source: 'https://rxlogix.com/rxlogix-launches-pvone-ai-fourth-generation-agentic-ai-solution-for-monitoring-drug-safety-and-tracking-adverse-events/' } as Resource,
  { slug: 'global-signal-go-live', kind: 'News', title: 'Unified PV Signal and PV Analytics go-live announced', summary: 'A global deployment brings detection, surveillance and tracking into one platform.', date: '2026-02-10', product: 'PV Signal', domain: 'Human Health', body: ['The published release lists EVDAS, FAERS, VigiBase and analytics integrations alongside migration from legacy tools.', 'Read the original announcement for the full deployment scope.'], source: 'https://rxlogix.com/the-worlds-top-largest-most-valuable-and-strongest-pharmaceutical-healthcare-company-is-now-live-on-rxlogix-pv-signal-and-pv-analytics/' } as Resource,
];

export const releases = [
  { version: 'PVOne.AI', date: '2026-04-23', title: 'Fourth-generation agentic orchestration', note: 'Human-in-the-loop coordination across case, reporting and signal workflows.', module: 'PVOne.AI' },
  { version: 'PV Signal 6.1.1.1', date: '2026-02-10', title: 'Unified surveillance deployment', note: 'Published go-live included FAERS, EVDAS and VigiBase integrations.', module: 'PV Signal' },
  { version: 'PV Analytics 6.1.1', date: '2026-02-10', title: 'Connected signal drilldowns', note: 'Operational, compliance and scientific analysis alongside signal tracking.', module: 'PV Analytics' },
];

export const leaders = [
  { name: 'Raj More', role: 'Co-founder, Chief Architect & CEO', initials: 'RM', bio: 'Raj founded RxLogix in 2010 after senior pharmacovigilance roles at Relsys and Oracle. He leads the platform vision across case management, reporting, signal detection and agentic AI.' },
  { name: 'James Sterling', role: 'Chief Financial Officer', initials: 'JS', bio: 'James leads finance operations, reporting and planning. His background spans corporate finance, capital markets and strategic advisory, including prior CFO leadership at bluebird bio.' },
  { name: 'Stefan Rupp', role: 'VP, Business Development', initials: 'SR', bio: 'Stefan leads strategic growth for global accounts with a focus on EMEA. He brings more than 25 years of software industry experience to long-term customer partnerships.' },
  { name: 'Amit Aggarwal', role: 'VP, PV Products', initials: 'AA', bio: 'Amit is responsible for PV Signal and works across product strategy, scientific review workflows and customer adoption of connected signal capabilities.' },
];

export const offices = [
  { country: 'United States', region: 'Americas', city: 'Princeton, New Jersey', focus: 'Global headquarters, product and customer operations', email: 'sales@rxlogix.com' },
  { country: 'Japan', region: 'Japan & Asia Pacific', city: 'Tokyo', focus: 'Regional customer operations and professional services', email: 'sales@rxlogix.com' },
  { country: 'United Kingdom', region: 'EMEA', city: 'London', focus: 'Business development and customer engagement', email: 'sales@rxlogix.com' },
  { country: 'India', region: 'Asia Pacific', city: 'Bengaluru', focus: 'Engineering, professional services and support', email: 'info@rxlogix.com' },
];

export const jobs = [
  { title: 'Senior PV Business Analyst', team: 'Product', location: 'Bengaluru, India · Hybrid', type: 'Full-time', summary: 'Translate case-processing and regulatory workflows into clear, testable product capabilities.' },
  { title: 'Signal Detection Product Specialist', team: 'Product', location: 'United States · Remote', type: 'Full-time', summary: 'Guide scientific workflow design and customer adoption for PV Signal and PV Analytics.' },
  { title: 'PV Implementation Consultant', team: 'Professional Services', location: 'Tokyo, Japan · Hybrid', type: 'Full-time', summary: 'Lead discovery, configuration and validation with Japanese and global safety teams.' },
  { title: 'Cloud Security Engineer', team: 'Cloud Operations', location: 'Bengaluru, India · Hybrid', type: 'Full-time', summary: 'Strengthen secure cloud operations, monitoring and access controls for regulated workloads.' },
  { title: 'Safety Solutions Director', team: 'Business Development', location: 'London, UK · Hybrid', type: 'Full-time', summary: 'Help EMEA safety leaders scope pragmatic, phased platform modernization programs.' },
];

export const filmUrl = film;
export const filmPoster = 'https://images.pexels.com/videos/8381442/pexels-photo-8381442.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=630&w=1200';
export const evidenceUrl = 'https://rxlogix.com/platform/pv-case-management/';
export const moduleBySlug = (slug: string) => modules.find((item) => item.slug === slug);
export const domainBySlug = (slug: string) => domains.find((item) => item.slug === slug);
export const resourceBySlug = (slug: string) => resources.find((item) => item.slug === slug);
