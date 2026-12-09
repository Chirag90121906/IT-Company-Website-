import { useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { services } from '../data/siteContent'

type ChallengeId =
  | 'manual'
  | 'fragmented'
  | 'delivery'
  | 'cloud-cost'
  | 'security'
  | 'experience'
  | 'legacy'
  | 'ai-uncertainty'

type Challenge = {
  id: ChallengeId
  label: string
  short: string
  services: string[]
  technologies: string[]
  benefit: string
  phase: string
}

const industries = [
  'Financial services',
  'Healthcare',
  'Education',
  'Retail',
  'Logistics',
  'Manufacturing',
  'Professional services',
  'Other',
]

const sizes = ['1–20 people', '21–100 people', '101–500 people', '501–2,000 people', '2,000+ people']

const infrastructures = [
  'Spreadsheets and email',
  'Core systems with limited integration',
  'Modern cloud platform',
  'Mixed or legacy estate',
]

const automationLevels = ['Low — mostly manual', 'Moderate — some rules and scripts', 'High — connected workflows']

const challenges: Challenge[] = [
  {
    id: 'manual',
    label: 'Manual, repetitive work',
    short: 'Manual work',
    services: ['digital-transformation', 'artificial-intelligence'],
    technologies: ['Workflow rules', 'Queues', 'Webhooks', 'Audit events'],
    benefit: 'Less re-keying and fewer handoff errors in repeatable processes.',
    phase: 'Automate the repeatable path first, with a human exception route.',
  },
  {
    id: 'fragmented',
    label: 'Fragmented data and reporting',
    short: 'Fragmented data',
    services: ['data-analytics', 'cloud-devops'],
    technologies: ['PostgreSQL', 'dbt', 'Power BI', 'Data contracts'],
    benefit: 'A clearer, traceable view of the numbers teams use to decide.',
    phase: 'Agree definitions and ownership before building dashboards.',
  },
  {
    id: 'delivery',
    label: 'Slow software delivery',
    short: 'Slow delivery',
    services: ['custom-software', 'cloud-devops', 'ui-ux-design'],
    technologies: ['TypeScript', 'React', 'CI/CD', 'Automated tests'],
    benefit: 'Smaller, safer releases and faster feedback from users.',
    phase: 'Reduce batch size and make the release path boring.',
  },
  {
    id: 'cloud-cost',
    label: 'Rising cloud cost',
    short: 'Cloud cost',
    services: ['cloud-devops'],
    technologies: ['Terraform', 'Cost tags', 'Autoscaling', 'Observability'],
    benefit: 'Cost visibility tied to the services that create it.',
    phase: 'Make spend visible, then remove idle capacity and unclear ownership.',
  },
  {
    id: 'security',
    label: 'Security and compliance pressure',
    short: 'Security',
    services: ['cybersecurity', 'cloud-devops'],
    technologies: ['Threat modelling', 'IAM', 'Dependency checks', 'Audit logs'],
    benefit: 'Proportionate controls that fit the way teams already work.',
    phase: 'Start with access, secrets and the highest-impact failure paths.',
  },
  {
    id: 'experience',
    label: 'Customer experience gaps',
    short: 'Experience',
    services: ['ui-ux-design', 'web-development', 'mobile-apps'],
    technologies: ['React', 'Design tokens', 'Accessibility testing', 'Analytics'],
    benefit: 'Fewer dead ends and a clearer path through the core journey.',
    phase: 'Prototype the highest-friction journey before rebuilding it.',
  },
  {
    id: 'legacy',
    label: 'Legacy systems hold change back',
    short: 'Legacy systems',
    services: ['digital-transformation', 'custom-software', 'cloud-devops'],
    technologies: ['API facade', 'Strangler pattern', 'Event log', 'Migration plan'],
    benefit: 'A sequenced path away from the constraint without a risky big-bang rewrite.',
    phase: 'Wrap the constraint, move one valuable flow, then retire the old path.',
  },
  {
    id: 'ai-uncertainty',
    label: 'Unclear where AI fits',
    short: 'AI uncertainty',
    services: ['artificial-intelligence', 'generative-ai', 'data-analytics'],
    technologies: ['Evaluation harness', 'Retrieval', 'Human review', 'Usage limits'],
    benefit: 'A small, testable AI use case with explicit limits and a fallback.',
    phase: 'Choose one workflow, define good output and prove it before scaling.',
  },
]

const outcomes = [
  'Reduce operating cost',
  'Increase revenue',
  'Improve customer experience',
  'Make faster decisions',
  'Reduce risk',
  'Scale capacity',
]

const stepLabels = ['Context', 'Challenges', 'Outcomes']

function unique<T>(values: T[]) {
  return Array.from(new Set(values))
}

export function OpportunityMapper() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [industry, setIndustry] = useState('')
  const [size, setSize] = useState('')
  const [infrastructure, setInfrastructure] = useState('')
  const [automation, setAutomation] = useState('')
  const [selectedChallenges, setSelectedChallenges] = useState<ChallengeId[]>([])
  const [selectedOutcomes, setSelectedOutcomes] = useState<string[]>([])
  const [error, setError] = useState('')
  const [report, setReport] = useState(false)

  const chosen = challenges.filter((challenge) => selectedChallenges.includes(challenge.id))
  const priority = chosen.slice(0, 3)
  const serviceTitles = unique(priority.flatMap((challenge) => challenge.services))
    .map((slug) => services.find((service) => service.slug === slug)?.title)
    .filter((title): title is string => Boolean(title))
  const technologies = unique(priority.flatMap((challenge) => challenge.technologies))
  const progress = report ? 100 : Math.round(((step + 1) / 3) * 100)

  const brief = useMemo(() => {
    if (!report) return ''
    return [
      'AETHERON — AI OPPORTUNITY MAPPER',
      'RULE-BASED DEMONSTRATION REPORT',
      '',
      `Industry: ${industry}`,
      `Organisation size: ${size}`,
      `Current infrastructure: ${infrastructure}`,
      `Automation level: ${automation}`,
      `Selected outcomes: ${selectedOutcomes.join(', ')}`,
      '',
      'PRIORITY OPPORTUNITIES',
      ...priority.flatMap((challenge, index) => [
        `${String(index + 1).padStart(2, '0')} ${challenge.label}`,
        `   Why it matters: ${challenge.benefit}`,
        `   Suggested first move: ${challenge.phase}`,
        `   Related capabilities: ${challenge.services
          .map((slug) => services.find((service) => service.slug === slug)?.title)
          .filter(Boolean)
          .join(', ')}`,
        `   Technologies to consider: ${challenge.technologies.join(', ')}`,
        '',
      ]),
      'SUGGESTED ROADMAP',
      '01 Discover — confirm the problem, users, constraints and success measures.',
      '02 Prove — test the riskiest assumption with a small, reviewable prototype.',
      '03 Build — deliver the first useful release with security, accessibility and operations included.',
      '04 Scale — measure the result, remove friction and decide the next move.',
      '',
      'RECOMMENDED CAPABILITIES',
      serviceTitles.join(', ') || 'To be agreed during discovery.',
      '',
      'TECHNOLOGIES TO CONSIDER',
      technologies.join(', ') || 'To be agreed during discovery.',
      '',
      'This report is generated by a transparent rule-based engine in the browser. No AI model is called.',
      'It is an indicative starting point, not an audit, quotation, forecast or guarantee.',
    ].join('\n')
  }, [report, industry, size, infrastructure, automation, selectedOutcomes, priority, serviceTitles, technologies])

  const validate = () => {
    if (step === 0) {
      if (!industry || !size || !infrastructure || !automation) return 'Complete the four context fields to continue.'
    }
    if (step === 1 && selectedChallenges.length === 0) return 'Select at least one challenge.'
    if (step === 2 && selectedOutcomes.length === 0) return 'Select at least one desired outcome.'
    return ''
  }

  const next = () => {
    const message = validate()
    if (message) {
      setError(message)
      return
    }
    setError('')
    if (step < 2) {
      setStep((value) => value + 1)
      return
    }
    setReport(true)
  }

  const reset = () => {
    setStep(0)
    setIndustry('')
    setSize('')
    setInfrastructure('')
    setAutomation('')
    setSelectedChallenges([])
    setSelectedOutcomes([])
    setError('')
    setReport(false)
  }

  const toggleChallenge = (id: ChallengeId) => {
    setSelectedChallenges((current) =>
      current.includes(id) ? current.filter((value) => value !== id) : [...current, id],
    )
    setError('')
  }

  const toggleOutcome = (value: string) => {
    setSelectedOutcomes((current) =>
      current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    )
    setError('')
  }

  const download = () => {
    const blob = new Blob([brief], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'aetheron-opportunity-map.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  const sendToContact = () => {
    try {
      window.sessionStorage.setItem('aetheron-brief', brief)
    } catch {
      /* The contact form still works without session storage. */
    }
    navigate('/contact')
  }

  if (report) {
    return (
      <section className="opportunity section-pad" aria-labelledby="opportunity-report-title">
        <div className="opportunity-report-head">
          <span className="eyebrow">RULE-BASED REPORT / {industry.toUpperCase()}</span>
          <h2 id="opportunity-report-title">
            Your opportunity
            <br />
            <em>map is ready.</em>
          </h2>
          <p>
            {priority.length} priority opportunities for a {size.toLowerCase()} organisation, shaped by the
            challenges and outcomes you selected.
          </p>
        </div>

        <div className="opportunity-report is-revealed" aria-live="polite">
          <div className="opportunity-summary">
            <div>
              <span>Industry</span>
              <b>{industry}</b>
            </div>
            <div>
              <span>Organisation</span>
              <b>{size}</b>
            </div>
            <div>
              <span>Infrastructure</span>
              <b>{infrastructure}</b>
            </div>
            <div>
              <span>Automation</span>
              <b>{automation}</b>
            </div>
          </div>

          <div className="opportunity-block">
            <span className="eyebrow">01 / PRIORITY OPPORTUNITIES</span>
            <div className="opportunity-list">
              {priority.map((challenge, index) => (
                <article key={challenge.id} style={{ '--opp-i': index } as CSSProperties}>
                  <span className="opportunity-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{challenge.label}</h3>
                    <p>{challenge.benefit}</p>
                    <small>{challenge.phase}</small>
                    <div className="tag-list">
                      {challenge.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="opportunity-columns">
            <div className="opportunity-block">
              <span className="eyebrow">02 / RECOMMENDED CAPABILITIES</span>
              <ul className="opportunity-checks">
                {serviceTitles.map((title) => (
                  <li key={title}>
                    <Check size={14} aria-hidden="true" /> {title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="opportunity-block">
              <span className="eyebrow">03 / DESIRED OUTCOMES</span>
              <ul className="opportunity-checks">
                {selectedOutcomes.map((outcome) => (
                  <li key={outcome}>
                    <Check size={14} aria-hidden="true" /> {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="opportunity-block">
            <span className="eyebrow">04 / SUGGESTED ROADMAP</span>
            <ol className="opportunity-roadmap">
              <li><b>Discover</b><span>Confirm the problem, users, constraints and success measures.</span></li>
              <li><b>Prove</b><span>Test the riskiest assumption with a small, reviewable prototype.</span></li>
              <li><b>Build</b><span>Deliver the first useful release with security, accessibility and operations included.</span></li>
              <li><b>Scale</b><span>Measure the result, remove friction and decide the next move.</span></li>
            </ol>
          </div>

          <p className="opportunity-note">
            <Sparkles size={15} aria-hidden="true" />
            This report comes from a transparent rule-based engine in your browser. No AI model is called. It is
            an indicative starting point, not an audit, quotation, forecast or guarantee.
          </p>

          <div className="opportunity-actions">
            <button type="button" className="button button-primary" onClick={sendToContact}>
              Discuss this map <ArrowUpRight size={16} />
            </button>
            <button type="button" className="text-link" onClick={download}>
              <Download size={15} /> Download report
            </button>
            <button type="button" className="text-link" onClick={reset}>
              <RotateCcw size={14} /> Start again
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="opportunity section-pad" aria-labelledby="opportunity-title">
      <div className="section-kicker">
        <span>AI OPPORTUNITY MAPPER</span>
        <span>RULE-BASED · NO AI MODEL CALLED</span>
      </div>

      <div className="opportunity-head">
        <h2 id="opportunity-title">
          Find the next
          <br />
          <em>useful move.</em>
        </h2>
        <p>
          Describe your context, the friction you see and the outcome you want. The mapper applies documented
          rules to suggest opportunities, capabilities and a starting roadmap.
        </p>
      </div>

      <div className="opportunity-progress" aria-label="Opportunity mapper progress">
        <div className="opportunity-progress-bar" style={{ width: `${progress}%` }} />
        <span>{stepLabels[step]} · step {step + 1} of 3</span>
      </div>

      <div className="opportunity-shell">
        <div className="opportunity-panel">
          <div className="opportunity-step-body" key={step}>
          {step === 0 && (
            <>
              <span className="eyebrow">STEP 01 / CONTEXT</span>
              <h3>Where does the work happen?</h3>
              <div className="opportunity-fields">
                <label>
                  Industry
                  <select value={industry} onChange={(event) => { setIndustry(event.target.value); setError('') }}>
                    <option value="">Select an industry</option>
                    {industries.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>
                  Organisation size
                  <select value={size} onChange={(event) => { setSize(event.target.value); setError('') }}>
                    <option value="">Select a size</option>
                    {sizes.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>
                  Current infrastructure
                  <select value={infrastructure} onChange={(event) => { setInfrastructure(event.target.value); setError('') }}>
                    <option value="">Select the closest fit</option>
                    {infrastructures.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label>
                  Automation level
                  <select value={automation} onChange={(event) => { setAutomation(event.target.value); setError('') }}>
                    <option value="">Select a level</option>
                    {automationLevels.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <span className="eyebrow">STEP 02 / CHALLENGES</span>
              <h3>Where is the friction?</h3>
              <p className="opportunity-lede">Select all that apply. The first three become the priority list.</p>
              <div className="opportunity-options">
                {challenges.map((challenge) => {
                  const picked = selectedChallenges.includes(challenge.id)
                  return (
                    <button
                      key={challenge.id}
                      type="button"
                      className={picked ? 'is-selected' : undefined}
                      aria-pressed={picked}
                      onClick={() => toggleChallenge(challenge.id)}
                    >
                      <span className="opportunity-check" aria-hidden="true">{picked ? <Check size={12} /> : '+'}</span>
                      <b>{challenge.label}</b>
                      <small>{challenge.benefit}</small>
                    </button>
                  )
                })}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <span className="eyebrow">STEP 03 / OUTCOMES</span>
              <h3>What should change?</h3>
              <p className="opportunity-lede">Select the outcomes that matter most. They shape the report language.</p>
              <div className="opportunity-options opportunity-options-compact">
                {outcomes.map((outcome) => {
                  const picked = selectedOutcomes.includes(outcome)
                  return (
                    <button
                      key={outcome}
                      type="button"
                      className={picked ? 'is-selected' : undefined}
                      aria-pressed={picked}
                      onClick={() => toggleOutcome(outcome)}
                    >
                      <span className="opportunity-check" aria-hidden="true">{picked ? <Check size={12} /> : '+'}</span>
                      <b>{outcome}</b>
                    </button>
                  )
                })}
              </div>
            </>
          )}
          </div>

          {error && <p className="opportunity-error" role="alert">{error}</p>}

          <div className="opportunity-nav">
            <button type="button" onClick={() => { setStep((value) => Math.max(0, value - 1)); setError('') }} disabled={step === 0}>
              <ArrowLeft size={14} /> Back
            </button>
            <button type="button" className="button button-primary" onClick={next}>
              {step === 2 ? 'Generate map' : 'Continue'} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <aside className="opportunity-aside">
          <span className="eyebrow">HOW THIS WORKS</span>
          <p>
            The mapper uses a fixed set of challenge patterns and documented technology suggestions. It does not
            call an AI service, score your business or invent results.
          </p>
          <ul>
            <li>Your answers stay in this browser tab.</li>
            <li>The report is a starting point for a real conversation.</li>
            <li>No client data or credentials are sent.</li>
          </ul>
        </aside>
      </div>
    </section>
  )
}
