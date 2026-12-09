export type Adoption = 'Adopt' | 'Trial' | 'Assess' | 'Hold'

export type RadarDomain = {
  id: string
  name: string
  summary: string
  adoption: Adoption
  items: { name: string; note: string; adoption: Adoption }[]
  related: string[]
}

/**
 * Editorial technology radar.
 * These are demonstration opinions, not claims of client delivery or
 * verified market data. Keep them clearly separated from service offerings.
 */
export const radarDomains: RadarDomain[] = [
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    summary: 'Applied models are most useful when the decision, evaluation and human review are designed before the model.',
    adoption: 'Trial',
    items: [
      { name: 'Retrieval-augmented generation', note: 'Grounding answers in a curated corpus with citations and refusal paths.', adoption: 'Trial' },
      { name: 'Evaluation harnesses', note: 'Task-specific test sets, regression checks and human review before rollout.', adoption: 'Adopt' },
      { name: 'Agentic workflows', note: 'Useful only with narrow permissions, observable steps and a human escalation path.', adoption: 'Assess' },
    ],
    related: ['ai-that-earns-its-place', 'data-products-for-decisions'],
  },
  {
    id: 'generative-ai',
    name: 'Generative AI',
    summary: 'Generative interfaces are becoming a normal part of software, provided the product is honest about uncertainty.',
    adoption: 'Trial',
    items: [
      { name: 'Knowledge assistants', note: 'Scoped to verified content, with provenance and clear limits.', adoption: 'Trial' },
      { name: 'Workflow copilots', note: 'Drafts and suggestions inside an existing process, never silent automation.', adoption: 'Trial' },
      { name: 'Synthetic media provenance', note: 'Label generated material and preserve source context.', adoption: 'Assess' },
    ],
    related: ['ai-that-earns-its-place', 'security-as-a-team-practice'],
  },
  {
    id: 'cloud',
    name: 'Cloud Computing',
    summary: 'The interesting question is no longer whether to use cloud, but which operating model a team can actually sustain.',
    adoption: 'Adopt',
    items: [
      { name: 'Managed platforms', note: 'Reduce undifferentiated operations when the platform fits the workload.', adoption: 'Adopt' },
      { name: 'FinOps visibility', note: 'Cost ownership, budgets and unit economics alongside reliability.', adoption: 'Trial' },
      { name: 'Multi-cloud by default', note: 'Usually adds coordination cost; choose deliberately, not by habit.', adoption: 'Hold' },
    ],
    related: ['cloud-cost-clarity'],
  },
  {
    id: 'security',
    name: 'Cybersecurity',
    summary: 'Security improves when it is part of delivery: secure defaults, clear ownership and evidence you can inspect.',
    adoption: 'Adopt',
    items: [
      { name: 'Threat modelling in discovery', note: 'Surface trust boundaries and abuse cases before architecture hardens.', adoption: 'Adopt' },
      { name: 'Software supply-chain controls', note: 'Lockfiles, provenance, dependency review and reproducible builds.', adoption: 'Trial' },
      { name: 'Password-only authentication', note: 'Prefer passkeys or MFA-capable identity providers for sensitive systems.', adoption: 'Hold' },
    ],
    related: ['security-as-a-team-practice', 'accessible-by-default'],
  },
  {
    id: 'fintech',
    name: 'FinTech',
    summary: 'Financial products reward legibility: clear state, auditable changes and careful handling of sensitive data.',
    adoption: 'Assess',
    items: [
      { name: 'Event-sourced ledgers', note: 'Audit-friendly records where every balance change has a reason.', adoption: 'Assess' },
      { name: 'Open banking APIs', note: 'Consent, revocation and data minimisation are part of the product.', adoption: 'Trial' },
      { name: 'Real-time payments', note: 'Requires idempotency, reconciliation and failure UX, not just speed.', adoption: 'Assess' },
    ],
    related: ['security-as-a-team-practice', 'data-products-for-decisions'],
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    summary: 'A data platform earns trust through definitions, lineage and freshness people can see.',
    adoption: 'Adopt',
    items: [
      { name: 'Semantic layers', note: 'One shared definition of a metric, available to every consumer.', adoption: 'Trial' },
      { name: 'Column-level lineage', note: 'Trace a number back to its source and transformations.', adoption: 'Assess' },
      { name: 'Dashboards as the source of truth', note: 'Charts without a governed model hide disagreement.', adoption: 'Hold' },
    ],
    related: ['data-products-for-decisions', 'ai-that-earns-its-place'],
  },
  {
    id: 'automation',
    name: 'Automation',
    summary: 'Automate a stable, understood process; otherwise the automation simply scales the confusion.',
    adoption: 'Trial',
    items: [
      { name: 'Human-in-the-loop approvals', note: 'Clear checkpoints for actions that carry financial or legal weight.', adoption: 'Adopt' },
      { name: 'Workflow observability', note: 'Every run has a trace, an owner and a retry policy.', adoption: 'Trial' },
      { name: 'Unattended browser bots', note: 'Fragile against interface change; prefer an API or a supported integration.', adoption: 'Hold' },
    ],
    related: ['ai-that-earns-its-place', 'cloud-cost-clarity'],
  },
  {
    id: 'emerging',
    name: 'Emerging Technologies',
    summary: 'Watch deliberately. A small, bounded experiment is a better teacher than a large commitment.',
    adoption: 'Assess',
    items: [
      { name: 'On-device inference', note: 'Privacy and latency benefits, constrained by device capability.', adoption: 'Assess' },
      { name: 'Passkeys', note: 'A practical step beyond passwords for customer and staff identity.', adoption: 'Trial' },
      { name: 'Spatial interfaces', note: 'Compelling for specific tasks; unclear as a general web default.', adoption: 'Assess' },
    ],
    related: ['designing-for-change', 'accessible-by-default'],
  },
]

export const adoptionOrder: Adoption[] = ['Adopt', 'Trial', 'Assess', 'Hold']
