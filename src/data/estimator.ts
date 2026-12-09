/**
 * PROJECT ESTIMATOR CONFIGURATION
 *
 * These are sample planning ranges for this demonstration site — not a
 * quotation and not a published Aetheron price list. Edit this file to change
 * the rules; it is the single source of truth for the calculator.
 *
 * To make pricing admin-editable without a deploy, move this object into a
 * database table and load it from a server endpoint (see the implementation
 * report). No credentials are configured in this project yet.
 */

export type EstimateProjectType = {
  id: string
  label: string
  description: string
  symbol: string
  /** Indicative implementation range in USD before complexity/features. */
  from: number
  to: number
}

export type EstimateComplexity = {
  id: string
  label: string
  description: string
  factor: number
}

export type EstimateFeature = {
  id: string
  label: string
  description: string
  /** Added once to the lower bound and once to the upper bound, in USD. */
  cost: number
}

export type EstimateTimeline = {
  id: string
  label: string
  description: string
  factor: number
  /** Indicative calendar range in weeks for a standard engagement. */
  weeks: [number, number]
}

export const estimatorConfig = {
  currency: 'USD',
  disclaimer:
    'Indicative planning range only — not a quotation, commitment or fixed price. Real scope, discovery findings, team composition and commercial terms determine any proposal.',
  configNote:
    'Sample pricing rules for this demonstration. The figures live in src/data/estimator.ts and are not claims about real Aetheron rates.',
  projectTypes: [
    { id: 'website', label: 'Website Development', description: 'Marketing site, content platform or progressive web app.', symbol: '◌', from: 12000, to: 45000 },
    { id: 'mobile', label: 'Mobile Application', description: 'iOS, Android or cross-platform product.', symbol: '◉', from: 28000, to: 90000 },
    { id: 'ai', label: 'AI / ML Solution', description: 'Applied model, assistant or intelligent workflow.', symbol: '⟡', from: 25000, to: 110000 },
    { id: 'enterprise', label: 'Enterprise Software', description: 'Internal platform, portal or line-of-business system.', symbol: '▱', from: 45000, to: 180000 },
    { id: 'ecommerce', label: 'E-commerce', description: 'Storefront, checkout and commerce operations.', symbol: '◇', from: 20000, to: 85000 },
    { id: 'cloud', label: 'Cloud Solutions', description: 'Migration, platform engineering or reliability work.', symbol: '⌬', from: 18000, to: 95000 },
    { id: 'automation', label: 'Automation', description: 'Workflow automation and systems integration.', symbol: '⌁', from: 10000, to: 55000 },
    { id: 'other', label: 'Other', description: 'Something that does not fit the categories above.', symbol: '✳', from: 15000, to: 70000 },
  ] satisfies EstimateProjectType[],
  complexity: [
    { id: 'basic', label: 'Basic', description: 'Focused scope, one primary audience, limited integrations.', factor: 1 },
    { id: 'intermediate', label: 'Intermediate', description: 'Several user roles, integrations or a richer product surface.', factor: 1.6 },
    { id: 'advanced', label: 'Advanced', description: 'Complex workflows, data or performance requirements.', factor: 2.4 },
    { id: 'enterprise', label: 'Enterprise', description: 'Multi-team delivery, strict compliance or high scale.', factor: 3.6 },
  ] satisfies EstimateComplexity[],
  features: [
    { id: 'design-system', label: 'Design system', description: 'Reusable components and interface foundations.', cost: 6000 },
    { id: 'accounts', label: 'Accounts & permissions', description: 'Authentication and role-based access.', cost: 7000 },
    { id: 'payments', label: 'Payments', description: 'Checkout, subscriptions or billing integration.', cost: 8000 },
    { id: 'dashboard', label: 'Dashboards & reporting', description: 'Operational or analytical views.', cost: 9000 },
    { id: 'ai', label: 'AI integration', description: 'Model or assistant integration with evaluation.', cost: 14000 },
    { id: 'integrations', label: 'Third-party integrations', description: 'Connecting existing business systems.', cost: 6500 },
    { id: 'migration', label: 'Data migration', description: 'Moving and validating existing content or records.', cost: 7000 },
    { id: 'accessibility', label: 'Accessibility review', description: 'Audit and remediation against WCAG 2.2 AA aims.', cost: 4500 },
  ] satisfies EstimateFeature[],
  timelines: [
    { id: 'focused', label: 'Focused', description: 'A smaller first release with the highest-value scope.', factor: 0.9, weeks: [6, 12] },
    { id: 'standard', label: 'Standard', description: 'A balanced sequence of discovery, build and launch.', factor: 1, weeks: [10, 20] },
    { id: 'extended', label: 'Extended', description: 'A larger programme with staged rollout and change support.', factor: 1.15, weeks: [16, 32] },
  ] satisfies EstimateTimeline[],
} as const

export type EstimatePayload = {
  projectType: string
  complexity: string
  features: string[]
  timeline: string
  contact: { name: string; email: string; company: string; notes: string }
}

function roundTo(value: number, step: number) {
  return Math.round(value / step) * step
}

export type EstimateResult = {
  low: number
  high: number
  weeksLow: number
  weeksHigh: number
  currency: string
  featureTotal: number
  typeLabel: string
  complexityLabel: string
  timelineLabel: string
}

/** Deterministic indicative range — no randomness, so the same inputs always agree. */
export function calculateEstimate(
  projectTypeId: string,
  complexityId: string,
  featureIds: string[],
  timelineId: string,
): EstimateResult | null {
  const type = estimatorConfig.projectTypes.find((entry) => entry.id === projectTypeId)
  const complexity = estimatorConfig.complexity.find((entry) => entry.id === complexityId)
  const timeline = estimatorConfig.timelines.find((entry) => entry.id === timelineId)
  if (!type || !complexity || !timeline) return null

  const features = estimatorConfig.features.filter((feature) => featureIds.includes(feature.id))
  const featureTotal = features.reduce((total, feature) => total + feature.cost, 0)
  const baseLow = (type.from + featureTotal) * complexity.factor * timeline.factor
  const baseHigh = (type.to + featureTotal) * complexity.factor * timeline.factor

  return {
    low: roundTo(baseLow, 500),
    high: roundTo(baseHigh, 500),
    weeksLow: Math.round(timeline.weeks[0] * (complexity.factor > 2 ? 1.35 : 1)),
    weeksHigh: Math.round(timeline.weeks[1] * (complexity.factor > 2 ? 1.35 : 1)),
    currency: estimatorConfig.currency,
    featureTotal,
    typeLabel: type.label,
    complexityLabel: complexity.label,
    timelineLabel: timeline.label,
  }
}

export function formatMoney(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: estimatorConfig.currency,
    maximumFractionDigits: 0,
  }).format(value)
}
