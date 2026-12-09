/**
 * Transparent planning rules behind the Solution Studio.
 * Every recommendation is derived from these static rules — no model call,
 * telemetry or invented live metric is involved.
 */

export type ChallengeId =
  | 'fragmented-experience'
  | 'manual-operations'
  | 'legacy-platform'
  | 'data-blindspots'
  | 'risk-controls'
  | 'distributed-ops'

export type DiagnosticOption = { id: string; label: string; weights: ChallengeId[] }

export type DiagnosticQuestion = {
  id: string
  prompt: string
  hint: string
  options: DiagnosticOption[]
}

export type Challenge = {
  id: ChallengeId
  label: string
  short: string
  description: string
  services: string[]
  stack: string[]
  measures: string[]
  guardrails: string[]
  focus: string
}

export type IndustryOption = { label: string; services: string[]; note: string }

export type OutcomeOption = {
  id: string
  label: string
  note: string
  services: string[]
  measurement: string
}

export type ArchitectureLayer = {
  id: string
  label: string
  summary: string
  items: { name: string; note: string }[]
  guardrail: string
}

export type ProjectType = {
  id: string
  label: string
  blurb: string
  layers: ArchitectureLayer[]
}

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: 'friction',
    prompt: 'Where does the friction show up first?',
    hint: 'Pick the place where people feel the problem most often.',
    options: [
      { id: 'customer', label: 'In the customer experience', weights: ['fragmented-experience', 'data-blindspots'] },
      { id: 'operations', label: 'In day-to-day operations', weights: ['manual-operations', 'distributed-ops'] },
      { id: 'change', label: 'In how fast we can change systems', weights: ['legacy-platform', 'manual-operations'] },
      { id: 'assurance', label: 'In risk, audit and assurance work', weights: ['risk-controls', 'data-blindspots'] },
    ],
  },
  {
    id: 'blocker',
    prompt: 'What is slowing the next step?',
    hint: 'Choose the constraint that keeps returning in planning conversations.',
    options: [
      { id: 'integration', label: 'Systems that do not share a view', weights: ['legacy-platform', 'distributed-ops'] },
      { id: 'manual', label: 'Work that depends on manual handoffs', weights: ['manual-operations', 'distributed-ops'] },
      { id: 'evidence', label: 'Evidence that is slow or disputed', weights: ['data-blindspots', 'risk-controls'] },
      { id: 'ownership', label: 'Unclear ownership of the change', weights: ['legacy-platform', 'risk-controls'] },
    ],
  },
  {
    id: 'outcome',
    prompt: 'What should be different in six months?',
    hint: 'This sets the emphasis — it does not guarantee a measured outcome.',
    options: [
      { id: 'faster', label: 'A simpler, faster experience', weights: ['fragmented-experience', 'manual-operations'] },
      { id: 'effort', label: 'Less repetitive effort for the team', weights: ['manual-operations', 'distributed-ops'] },
      { id: 'decisions', label: 'Decisions backed by trusted evidence', weights: ['data-blindspots', 'fragmented-experience'] },
      { id: 'trust', label: 'Stronger control and traceability', weights: ['risk-controls', 'legacy-platform'] },
    ],
  },
]

export const challenges: Challenge[] = [
  {
    id: 'fragmented-experience',
    label: 'Fragmented customer experience',
    short: 'A simple task is spread across too many touchpoints and teams.',
    description:
      'Customers move between surfaces that do not share context, so the journey depends on people remembering what happened elsewhere.',
    services: ['ui-ux-design', 'web-development', 'custom-software', 'data-analytics'],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    measures: ['Completion of one end-to-end journey', 'Drop-off and re-entry points', 'Support contacts caused by missing context'],
    guardrails: ['Shared design tokens across surfaces', 'Accessible interaction patterns', 'Consent-aware analytics'],
    focus: 'Journey discovery and a testable prototype',
  },
  {
    id: 'manual-operations',
    label: 'Manual, repetitive operations',
    short: 'Skilled people spend their day moving information between tools.',
    description:
      'Work is coordinated by hand: copying records, chasing exceptions and re-entering data. Volume grows faster than capacity.',
    services: ['artificial-intelligence', 'custom-software', 'cloud-devops', 'data-analytics'],
    stack: ['Node.js', 'Python', 'PostgreSQL', 'Queues', 'OpenAI API'],
    measures: ['Manual touches per case', 'Cycle time from request to resolution', 'Exception rate and rework'],
    guardrails: ['Deterministic rules before any model', 'Human review for exceptions', 'Audit trail and idempotent retries'],
    focus: 'Workflow mapping and one automated path',
  },
  {
    id: 'legacy-platform',
    label: 'Legacy systems slowing change',
    short: 'Every release carries risk because the platform is hard to reason about.',
    description:
      'Knowledge sits with a few people, integration is brittle, and small changes need long regression cycles. The team wants to modernise without a big-bang rewrite.',
    services: ['digital-transformation', 'cloud-devops', 'custom-software', 'cybersecurity'],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Kubernetes'],
    measures: ['Lead time for a change', 'Deployment frequency', 'Change failure and recovery time'],
    guardrails: ['Strangler pattern with parallel running', 'Reversible releases', 'Observability before migration'],
    focus: 'System mapping and one safe seam to modernise',
  },
  {
    id: 'data-blindspots',
    label: 'Data exists but decisions are slow',
    short: 'Reporting takes too long and numbers are still argued about.',
    description:
      'Data lives in several systems with different definitions. People ask for reports instead of answers, and confidence in the numbers is uneven.',
    services: ['data-analytics', 'artificial-intelligence', 'custom-software'],
    stack: ['Python', 'SQL', 'PostgreSQL', 'dbt', 'Power BI'],
    measures: ['Time to answer a recurring question', 'Agreed metric definitions', 'Coverage of trusted sources'],
    guardrails: ['Documented lineage and provenance', 'Access rules at row level', 'Freshness visible in the interface'],
    focus: 'Decision mapping and a governed metric layer',
  },
  {
    id: 'risk-controls',
    label: 'Risk, compliance and audit pressure',
    short: 'Controls exist, but evidence is assembled manually when it matters.',
    description:
      'The product needs clearer boundaries, stronger auditability and faster answers for risk partners — without stopping delivery.',
    services: ['cybersecurity', 'fintech-solutions', 'digital-transformation'],
    stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'AWS', 'Terraform'],
    measures: ['Control evidence coverage', 'Time to answer an audit request', 'Access review completion'],
    guardrails: ['Least-privilege access by default', 'Immutable audit events', 'Encryption and secrets management'],
    focus: 'Control mapping and secure-by-default foundations',
  },
  {
    id: 'distributed-ops',
    label: 'Distributed teams without a shared view',
    short: 'Handoffs depend on status meetings and messages.',
    description:
      'Field, operations and support teams each keep their own version of progress. Exceptions surface late and coordination eats the day.',
    services: ['custom-software', 'cloud-devops', 'ui-ux-design'],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'WebSockets'],
    measures: ['Handoff time between teams', 'Exception resolution time', 'Use of the shared operational view'],
    guardrails: ['Role-aware views of the same event', 'Tolerant of poor connectivity', 'Notification preferences respected'],
    focus: 'Event model and one shared operational view',
  },
]

export const industries: IndustryOption[] = [
  { label: 'Banking & Finance', services: ['fintech-solutions', 'cybersecurity'], note: 'Controls, auditability and regulatory review shape the architecture from the start.' },
  { label: 'Healthcare', services: ['custom-software', 'data-analytics', 'cybersecurity'], note: 'Consent, accessibility and clinician review are design constraints, not later additions.' },
  { label: 'Education', services: ['ui-ux-design', 'web-development'], note: 'Mixed devices, intermittent connectivity and varied digital confidence set the bar.' },
  { label: 'Retail & E-commerce', services: ['web-development', 'data-analytics'], note: 'Seasonal load, conversion journeys and operational tooling need to move together.' },
  { label: 'Manufacturing', services: ['cloud-devops', 'data-analytics'], note: 'Operational technology boundaries and shift-based workflows influence every decision.' },
  { label: 'Logistics & Transportation', services: ['custom-software', 'cloud-devops'], note: 'Field conditions and event ordering matter more than interface novelty.' },
  { label: 'Real Estate', services: ['ui-ux-design', 'web-development'], note: 'Long, document-heavy journeys benefit from clarity and visible progress.' },
  { label: 'Media & Entertainment', services: ['generative-ai', 'cloud-devops'], note: 'Rights, asset volume and publishing cadence shape the platform design.' },
]

export const outcomes: OutcomeOption[] = [
  {
    id: 'faster-service',
    label: 'Serve customers faster',
    note: 'Remove waiting and repeated context gathering from the journey.',
    services: ['artificial-intelligence', 'custom-software'],
    measurement: 'Time to resolution and first-contact resolution, reviewed with your team.',
  },
  {
    id: 'lower-effort',
    label: 'Reduce manual effort',
    note: 'Automate the repeatable path and surface only the exceptions.',
    services: ['cloud-devops', 'artificial-intelligence'],
    measurement: 'Manual touches per case and cycle time, compared before and after.',
  },
  {
    id: 'clearer-decisions',
    label: 'Make decisions with clearer evidence',
    note: 'Agree definitions, expose provenance and shorten the path to an answer.',
    services: ['data-analytics'],
    measurement: 'Time to answer recurring questions and coverage of agreed metrics.',
  },
  {
    id: 'stronger-trust',
    label: 'Strengthen trust and control',
    note: 'Make permissions, evidence and audit history part of the product.',
    services: ['cybersecurity', 'fintech-solutions'],
    measurement: 'Control evidence coverage and time to respond to an audit request.',
  },
  {
    id: 'scale-safely',
    label: 'Scale without adding complexity',
    note: 'Create headroom in the platform and keep the operating model legible.',
    services: ['cloud-devops', 'custom-software'],
    measurement: 'Lead time for change and modelled cost per unit of work.',
  },
]

export function scoreChallenges(answers: Record<string, string>) {
  return challenges
    .map((challenge) => {
      let score = 0
      for (const question of diagnosticQuestions) {
        const option = question.options.find((item) => item.id === answers[question.id])
        if (!option) continue
        option.weights.forEach((id, index) => {
          if (id === challenge.id) score += index === 0 ? 3 : 2
        })
      }
      return { challenge, score }
    })
    .sort((a, b) => b.score - a.score)
}

const layer = (
  id: string,
  label: string,
  summary: string,
  items: [string, string][],
  guardrail: string,
): ArchitectureLayer => ({
  id,
  label,
  summary,
  items: items.map(([name, note]) => ({ name, note })),
  guardrail,
})

export const projectTypes: ProjectType[] = [
  {
    id: 'customer-portal',
    label: 'Customer portal',
    blurb: 'A signed-in space where customers can act, track and self-serve.',
    layers: [
      layer('frontend', 'Frontend', 'A small, accessible component system with clear states.', [
        ['React', 'Composable interface and shared patterns'],
        ['Next.js', 'Routing, rendering and edge delivery'],
        ['TypeScript', 'One contract shared with the API'],
      ], 'Keyboard paths, focus handling and reduced-motion support are part of each component.'),
      layer('api', 'API', 'Resource endpoints that validate before anything else happens.', [
        ['REST / JSON', 'Explicit resource contracts'],
        ['Edge cache', 'Safe responses close to the user'],
        ['Schemas', 'Request and response validation'],
      ], 'Authentication, rate limits and payload validation run before business logic.'),
      layer('backend', 'Backend', 'Service logic kept small enough to test and replace.', [
        ['Node.js', 'Request handling and orchestration'],
        ['Session service', 'Server-side auth and expiry'],
        ['Jobs', 'Queued work for slow operations'],
      ], 'Secrets stay server-side; authorisation is checked per record, not per screen.'),
      layer('database', 'Database', 'The minimum records needed, with ownership made explicit.', [
        ['PostgreSQL', 'Relational records and constraints'],
        ['Object storage', 'Private documents and exports'],
        ['Audit events', 'Who changed what, and when'],
      ], 'Parameterised queries, least-privilege roles and scoped access by account.'),
      layer('cloud', 'Cloud', 'Boring, observable infrastructure with a reversible release path.', [
        ['Vercel / AWS', 'Managed hosting chosen for fit'],
        ['CDN + WAF', 'Transport and abuse controls'],
        ['CI/CD', 'Automated checks and staged rollout'],
      ], 'Structured logs, alerts and rollback are configured before launch, not after.'),
    ],
  },
  {
    id: 'operations-platform',
    label: 'Operations platform',
    blurb: 'One shared view of work moving between people and systems.',
    layers: [
      layer('frontend', 'Frontend', 'Role-aware views of the same underlying event.', [
        ['React', 'Dense operational interfaces'],
        ['Role-aware views', 'Same data, different permitted actions'],
        ['Resilient forms', 'Drafts and retry after connection loss'],
      ], 'Every action has an explicit permission and a confirmed result state.'),
      layer('api', 'API', 'Commands and queries separated so retries stay safe.', [
        ['Node.js REST', 'Commands with idempotency keys'],
        ['Webhooks', 'Signed events from other systems'],
        ['Rate limits', 'Protection for batch and field clients'],
      ], 'Signed webhooks, replay protection and validation at the boundary.'),
      layer('backend', 'Backend', 'Workers own the slow, failure-prone parts of the workflow.', [
        ['Queue + workers', 'Retries with backoff'],
        ['Rules engine', 'Deterministic routing before automation'],
        ['Exception queue', 'Humans see only what needs judgement'],
      ], 'Failures are recorded and retried; nothing is silently dropped.'),
      layer('database', 'Database', 'An event history that can answer operational questions.', [
        ['PostgreSQL', 'Records, status and constraints'],
        ['Redis', 'Short-lived state and live counters'],
        ['Reporting views', 'Read-optimised summaries'],
      ], 'Schema changes are versioned and reversible; audit events are append-only.'),
      layer('cloud', 'Cloud', 'A worker tier that scales independently of the interface.', [
        ['Containers', 'Reproducible service environments'],
        ['Autoscaling', 'Capacity follows queue depth'],
        ['Observability', 'Traces, metrics and actionable alerts'],
      ], 'Capacity limits and cost alarms are configured alongside the deployment.'),
    ],
  },
  {
    id: 'ai-assistant',
    label: 'AI knowledge assistant',
    blurb: 'Grounded answers over your own material, with visible limits.',
    layers: [
      layer('frontend', 'Frontend', 'A quiet interface that shows where an answer came from.', [
        ['React', 'Conversation and source panel'],
        ['Streaming UI', 'Progressive answers with cancel'],
        ['Citations', 'Direct links to the underlying passage'],
      ], 'Answers are labelled as assistance, with sources visible before action is taken.'),
      layer('api', 'API', 'One authenticated entry point with quotas and validation.', [
        ['Node.js endpoint', 'Streaming response and cancellation'],
        ['Auth + quota', 'Per-user limits and audit context'],
        ['Input schema', 'Length, format and content checks'],
      ], 'The browser never holds a provider key; all model calls stay server-side.'),
      layer('backend', 'Backend', 'Retrieval, grounding and evaluation are separate steps.', [
        ['Python retrieval', 'Chunking, search and ranking'],
        ['Evaluation harness', 'Fixed questions and scored answers'],
        ['Review queue', 'Low-confidence cases go to a person'],
      ], 'The assistant declines when evidence is thin, and prompt versions are recorded.'),
      layer('database', 'Database', 'Your source material stays private and traceable.', [
        ['PostgreSQL + pgvector', 'Embeddings beside permissions'],
        ['Document store', 'Original files with retention rules'],
        ['Run log', 'Prompt, retrieval and output metadata'],
      ], 'Retrieval is filtered by the user’s permissions, not just by relevance.'),
      layer('cloud', 'Cloud', 'Managed model access with cost and quality guardrails.', [
        ['Model API', 'Server-side, replaceable provider'],
        ['Object storage', 'Private source documents'],
        ['Monitoring', 'Latency, spend and refusal rates'],
      ], 'Spend limits, timeouts and fallbacks are defined before wider release.'),
    ],
  },
  {
    id: 'payments-product',
    label: 'Payments product',
    blurb: 'A finance flow where every state change can be explained.',
    layers: [
      layer('frontend', 'Frontend', 'Checkout and servicing flows that make state unmistakable.', [
        ['Next.js', 'Checkout and account surfaces'],
        ['Accessible forms', 'Errors, recovery and real labels'],
        ['Idempotent submit', 'No accidental double payment'],
      ], 'No card data is handled by the application; hosted fields only.'),
      layer('api', 'API', 'Every money movement has an id and a verified source.', [
        ['Node.js intents', 'Create, confirm, cancel'],
        ['Signed webhooks', 'Provider events with replay checks'],
        ['Strict validation', 'Amounts, currency and references'],
      ], 'Authorisation and idempotency are enforced server-side on every call.'),
      layer('backend', 'Backend', 'A ledger that reconciles instead of guessing.', [
        ['Ledger service', 'Double-entry records'],
        ['Reconciliation jobs', 'Provider statement comparison'],
        ['Review console', 'Exceptions handled by people'],
      ], 'State transitions are explicit, ordered and reproducible from events.'),
      layer('database', 'Database', 'Evidence retained, personal data minimised.', [
        ['PostgreSQL', 'Transactions and constraints'],
        ['Audit trail', 'Append-only change history'],
        ['Encrypted fields', 'Only the PII actually required'],
      ], 'Retention windows and access reviews are defined with compliance.'),
      layer('cloud', 'Cloud', 'Private networking, managed secrets and close monitoring.', [
        ['WAF + private network', 'Restricted ingress and egress'],
        ['Secrets manager', 'Rotated provider credentials'],
        ['Alerting', 'Failure, latency and mismatch signals'],
      ], 'Production access is audited, time-bound and separate from development.'),
    ],
  },
  {
    id: 'data-product',
    label: 'Data product',
    blurb: 'A dependable answer to a recurring decision, not another dashboard.',
    layers: [
      layer('frontend', 'Frontend', 'Built around the question, with uncertainty visible.', [
        ['React', 'Focused analytical interface'],
        ['Query states', 'Loading, empty and stale handled'],
        ['Exports', 'Controlled download of permitted data'],
      ], 'Definitions and freshness are shown next to the numbers they describe.'),
      layer('api', 'API', 'Queries scoped to the person asking.', [
        ['Python service', 'Parameterised analytical queries'],
        ['Row-level access', 'Permissions applied in the query'],
        ['Cached aggregates', 'Fast repeat views'],
      ], 'No unrestricted SQL from the client; every query is bounded and authorised.'),
      layer('backend', 'Backend', 'Transforms that fail loudly and carry their lineage.', [
        ['Scheduled transforms', 'dbt-style modelled layers'],
        ['Quality checks', 'Freshness, nulls and ranges'],
        ['Lineage metadata', 'Where each metric comes from'],
      ], 'A failed quality check blocks publication rather than showing a wrong number.'),
      layer('database', 'Database', 'One metric layer instead of competing definitions.', [
        ['Warehouse tables', 'Modelled, tested and documented'],
        ['Semantic layer', 'Agreed metric definitions'],
        ['Object storage', 'Large extracts and archives'],
      ], 'Access is role-based and reviewed; raw personal data is not exposed downstream.'),
      layer('cloud', 'Cloud', 'Managed warehouse capacity with cost visibility.', [
        ['Managed warehouse', 'Elastic compute, separated storage'],
        ['Orchestration', 'Schedules, retries and alerts'],
        ['Cost monitoring', 'Spend tied to workload'],
      ], 'Cost and freshness alerts are owned by a named team, not left unassigned.'),
    ],
  },
  {
    id: 'mobile-product',
    label: 'Mobile product',
    blurb: 'A focused mobile experience for the moments it is actually used in.',
    layers: [
      layer('frontend', 'Frontend', 'Native-feeling interaction with real offline behaviour.', [
        ['React Native', 'Shared product code across iOS and Android'],
        ['Native patterns', 'Platform conventions respected'],
        ['Offline cache', 'Read-first experience when signal drops'],
      ], 'Touch targets, dynamic type and screen-reader labels are part of every component.'),
      layer('api', 'API', 'Small payloads and short-lived credentials.', [
        ['Node.js mobile API', 'Compact, versioned responses'],
        ['Token refresh', 'Short-lived access with revocation'],
        ['Compression', 'Respectful of mobile data use'],
      ], 'Certificate pinning and replay protection are decided per risk, not by default.'),
      layer('backend', 'Backend', 'Shared services with mobile-specific delivery.', [
        ['Node.js / Python', 'Domain services and integrations'],
        ['Push worker', 'Queued, preference-aware notifications'],
        ['Feature flags', 'Staged release by cohort'],
      ], 'Notification frequency and quiet hours are enforced server-side.'),
      layer('database', 'Database', 'Only what the product needs, kept for as long as it should.', [
        ['PostgreSQL', 'Account and activity records'],
        ['Redis', 'Sessions and rate limiting'],
        ['Secure local store', 'Minimal device-side credentials'],
      ], 'Sensitive values use platform secure storage; logs exclude personal content.'),
      layer('cloud', 'Cloud', 'Release, observe and recover without guesswork.', [
        ['App distribution', 'Beta channels and staged rollout'],
        ['Managed backend', 'Auth, storage and messaging'],
        ['Crash reporting', 'Symbolicated, privacy-aware telemetry'],
      ], 'A rollback path and minimum supported version policy exist before release.'),
    ],
  },
]

export const deliveryPath = [
  { name: 'Frame', detail: 'Agree the decision, the people affected, the constraints and how progress will be judged.' },
  { name: 'Discovery', detail: 'Gather evidence, map the current journey and test the riskiest assumption first.' },
  { name: 'Architecture', detail: 'Shape the system boundaries, contracts, data model and security model.' },
  { name: 'Build', detail: 'Deliver in reviewed increments with automated checks and visible decisions.' },
  { name: 'Harden', detail: 'Accessibility, performance, failure behaviour and operational readiness.' },
  { name: 'Evolve', detail: 'Review use and measured outcomes, then choose the next useful increment.' },
]
