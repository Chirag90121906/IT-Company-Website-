import { useEffect, useMemo, useState } from 'react'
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

const STORAGE_KEY = 'aetheron-configurator-v1'
const BRIEF_KEY = 'aetheron-brief'

const industryOptions = [
  'Finance',
  'Healthcare',
  'Education',
  'Retail',
  'Logistics',
  'Manufacturing',
  'Other',
]

const projectTypes = [
  'Website',
  'Mobile application',
  'Enterprise software',
  'AI-powered solution',
  'Data analytics platform',
  'Cloud application',
  'FinTech product',
  'Custom software',
]

const requirementOptions = [
  'User authentication',
  'Payment integration',
  'Admin dashboard',
  'AI integration',
  'Analytics',
  'API integration',
  'Database',
  'Cloud deployment',
  'Automation',
]

const complexityOptions = [
  ['Basic', 'One focused audience or workflow, with limited integrations.'],
  ['Intermediate', 'Several user groups or systems, with a real change process.'],
  ['Advanced', 'Multiple integrations, higher data sensitivity or complex rules.'],
  ['Enterprise-level', 'Organisation-wide scope, strict controls and a longer horizon.'],
] as const

const technologyOptions = [
  'React / Next.js',
  'Node.js / Python',
  'PostgreSQL',
  'AWS / Azure / Google Cloud',
  'OpenAI / LLM APIs',
  'React Native / Flutter',
  'Power BI / Tableau',
]

const steps = [
  ['Industry', 'Where the work lives'],
  ['Project type', 'What we are shaping'],
  ['Requirements', 'What it needs to do'],
  ['Complexity', 'How much change is involved'],
  ['Technology', 'Any strong preferences'],
  ['Brief', 'Review and refine'],
] as const

type ConfiguratorState = {
  industry: string
  projectType: string
  requirements: string[]
  complexity: string
  technologies: string[]
  recommend: boolean
  technologyNotes: string
  draft: string
}

const initialState: ConfiguratorState = {
  industry: '',
  projectType: '',
  requirements: [],
  complexity: '',
  technologies: [],
  recommend: true,
  technologyNotes: '',
  draft: '',
}

function readStoredState(): { state: ConfiguratorState; visited: number } {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return { state: initialState, visited: 0 }
    const parsed = JSON.parse(raw) as Partial<ConfiguratorState> & { visited?: number }
    return {
      state: {
        ...initialState,
        ...parsed,
        requirements: Array.isArray(parsed.requirements) ? parsed.requirements : [],
        technologies: Array.isArray(parsed.technologies) ? parsed.technologies : [],
      },
      visited: typeof parsed.visited === 'number' ? Math.min(5, Math.max(0, parsed.visited)) : 0,
    }
  } catch {
    return { state: initialState, visited: 0 }
  }
}

function architectureFor(state: ConfiguratorState) {
  const mobile = state.projectType === 'Mobile application'
  const ai = state.projectType === 'AI-powered solution' || state.requirements.includes('AI integration')
  const analytics = state.projectType === 'Data analytics platform' || state.requirements.includes('Analytics')
  const payments = state.projectType === 'FinTech product' || state.requirements.includes('Payment integration')

  const layers = [
    `Experience: ${mobile ? 'React Native or Flutter client' : 'React / Next.js interface'} with responsive, accessible states.`,
    `Application: ${ai ? 'TypeScript service plus a Python AI worker' : 'Node.js or Python service'} exposing a documented API contract.`,
    `Data: ${analytics ? 'PostgreSQL for transactions plus a warehouse layer for reporting' : 'PostgreSQL'} with scoped access and migrations.`,
    `Platform: containerised deployment on AWS, Azure or Google Cloud, with environment-separated configuration.`,
  ]
  if (state.requirements.includes('User authentication')) layers.push('Identity: managed authentication with role-based authorization and server-side ownership checks.')
  if (payments) layers.push('Money movement: a payment provider with idempotency, reconciliation and an auditable event log.')
  if (state.requirements.includes('Automation')) layers.push('Automation: rule-driven jobs and queues with retries, audit events and a human exception path.')
  if (state.requirements.includes('Admin dashboard')) layers.push('Operations: a permissioned admin surface with clear audit history.')
  return layers
}

function questionsFor(state: ConfiguratorState) {
  const questions = [
    'What measurable outcome would make this project successful in its first six months?',
    'Who are the primary users, and what do they need to accomplish?',
    'Which existing systems, data sources or vendors must this connect to?',
    'What data sensitivity, regulatory or accessibility requirements apply?',
  ]
  if (state.requirements.includes('Payment integration')) questions.push('Which payment methods, currencies and reconciliation rules are required?')
  if (state.requirements.includes('AI integration')) questions.push('What evidence, review path and fallback should the AI feature use when it is uncertain?')
  if (state.requirements.includes('Cloud deployment')) questions.push('Are there existing cloud accounts, tenancy or procurement constraints?')
  if (state.complexity === 'Enterprise-level') questions.push('Who owns approval, security review and operational support after launch?')
  return questions
}

function buildBrief(state: ConfiguratorState) {
  const requirementList = state.requirements.length ? state.requirements.join(', ') : 'No specific requirements selected'
  const technologyList = state.recommend
    ? 'Recommend for me — align choices to requirements, team capability and existing systems.'
    : state.technologies.length
      ? state.technologies.join(', ')
      : 'No preference stated'
  const notes = state.technologyNotes.trim() || 'None provided'
  const architecture = architectureFor(state)
  const questions = questionsFor(state)

  return [
    'PROJECT BRIEF — prepared in the Aetheron Solution Configurator',
    '',
    'PROJECT OVERVIEW',
    `A ${state.projectType.toLowerCase()} for the ${state.industry.toLowerCase()} context, shaped around ${state.requirements.length ? state.requirements.slice(0, 4).join(', ').toLowerCase() : 'the core workflow'}. This is an indicative starting point for a discovery conversation, not a technical assessment, quotation or delivery commitment.`,
    '',
    `SELECTED INDUSTRY: ${state.industry}`,
    `PROJECT TYPE: ${state.projectType}`,
    `COMPLEXITY: ${state.complexity}`,
    `REQUIRED FEATURES: ${requirementList}`,
    `TECHNOLOGY PREFERENCES: ${technologyList}`,
    `ADDITIONAL TECHNOLOGY NOTES: ${notes}`,
    '',
    'SUGGESTED TECHNICAL ARCHITECTURE',
    ...architecture.map(item => `- ${item}`),
    '',
    'SUGGESTED DEVELOPMENT STAGES',
    '01 Discovery — align on users, outcomes, constraints and the riskiest unknowns.',
    '02 Requirements — turn the outcome into testable functional and non-functional requirements.',
    '03 Experience design — prototype the important flows and validate them with users.',
    '04 Architecture — agree boundaries, data contracts, security and integration approach.',
    '05 Engineering — deliver in reviewable increments with quality checks throughout.',
    '06 Validation — test usability, accessibility, security, performance and failure states.',
    '07 Launch — deploy with monitoring, ownership and a rollback path.',
    '08 Improvement — review evidence and prioritise the next useful change.',
    '',
    'QUESTIONS TO CLARIFY',
    ...questions.map((question, index) => `${String(index + 1).padStart(2, '0')} ${question}`),
    '',
    'Aetheron is a fictional demonstration brand. This brief contains no cost estimate, delivery date or guaranteed outcome.',
  ].join('\n')
}

export function SolutionConfigurator() {
  const navigate = useNavigate()
  const initial = useMemo(readStoredState, [])
  const [state, setState] = useState<ConfiguratorState>(initial.state)
  const [step, setStep] = useState(0)
  const [visited, setVisited] = useState(initial.visited)
  const [error, setError] = useState('')
  const [status, setStatus] = useState<'idle' | 'preparing' | 'ready'>('idle')

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, visited }))
    } catch {
      // Session storage can be unavailable in strict privacy modes. The wizard still works.
    }
  }, [state, visited])

  const update = (patch: Partial<ConfiguratorState>) => {
    setError('')
    setStatus('idle')
    setState(current => ({ ...current, ...patch }))
  }

  const toggle = (key: 'requirements' | 'technologies', value: string) => {
    setError('')
    setStatus('idle')
    setState(current => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter(item => item !== value)
        : [...current[key], value],
    }))
  }

  const stepValid = (index: number) => {
    if (index === 0) return Boolean(state.industry)
    if (index === 1) return Boolean(state.projectType)
    if (index === 2) return state.requirements.length > 0
    if (index === 3) return Boolean(state.complexity)
    if (index === 4) return state.recommend || state.technologies.length > 0 || state.technologyNotes.trim().length > 0
    if (index === 5) return state.draft.trim().length >= 40
    return true
  }

  const canContinue = stepValid(step)
  const progress = ((step + 1) / steps.length) * 100

  const goNext = () => {
    if (!canContinue) {
      const messages = [
        'Choose an industry before continuing.',
        'Choose a project type before continuing.',
        'Select at least one requirement.',
        'Choose a complexity level.',
        'Choose a preference or select “Recommend for me”.',
        'Review the generated brief before continuing.',
      ]
      setError(messages[step] ?? 'Complete this step before continuing.')
      return
    }
    if (step === 4) {
      update({ draft: buildBrief({ ...state, draft: '' }) })
    }
    const next = Math.min(5, step + 1)
    setStep(next)
    setVisited(current => Math.max(current, next))
    setError('')
  }

  const goBack = () => {
    setStep(current => Math.max(0, current - 1))
    setError('')
  }

  const reset = () => {
    setState(initialState)
    setStep(0)
    setVisited(0)
    setError('')
    setStatus('idle')
    try {
      window.sessionStorage.removeItem(STORAGE_KEY)
      window.sessionStorage.removeItem(BRIEF_KEY)
    } catch {
      // Nothing else to clear.
    }
  }

  const download = () => {
    const text = state.draft.trim() || buildBrief(state)
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'aetheron-project-brief.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  const submit = () => {
    const text = state.draft.trim()
    if (text.length < 40) {
      setError('Add a little more detail to the brief before sending it.')
      return
    }
    setStatus('preparing')
    try {
      window.sessionStorage.setItem(BRIEF_KEY, text)
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, draft: text, visited: 5 }))
      window.setTimeout(() => {
        setStatus('ready')
        navigate('/contact')
      }, 250)
    } catch {
      setStatus('idle')
      setError('This browser blocked session storage. Download the brief or copy it into the contact form instead.')
    }
  }

  return (
    <section className="configurator section-pad" aria-labelledby="configurator-title">
      <div className="section-kicker">
        <span>BUILD YOUR DIGITAL SOLUTION</span>
        <span>INDICATIVE CONFIGURATION · NOT A QUOTATION</span>
      </div>

      <div className="configurator-head">
        <h2 id="configurator-title">
          Shape the brief
          <br />
          <em>before the meeting.</em>
        </h2>
        <p>
          Six guided choices produce a structured starting point: a suggested architecture, a
          development sequence and the questions a real discovery would need to answer.
        </p>
      </div>

      <div className="configurator-progress" aria-label={`Step ${step + 1} of ${steps.length}`}>
        <span style={{ width: `${progress}%` }} />
      </div>

      <ol className="configurator-steps" aria-label="Configurator steps">
        {steps.map(([label], index) => (
          <li key={label}>
            <button
              type="button"
              className={`${index === step ? 'is-current' : ''}${index <= visited ? ' is-visited' : ''}`}
              aria-current={index === step ? 'step' : undefined}
              disabled={index > visited}
              onClick={() => {
                if (index <= visited) {
                  setStep(index)
                  setError('')
                }
              }}
            >
              <span>{index < step ? <Check size={12} /> : String(index + 1).padStart(2, '0')}</span>
              <b>{label}</b>
            </button>
          </li>
        ))}
      </ol>

      <div className="configurator-shell">
        <div className="configurator-main">
          <div className="configurator-step-head">
            <span className="eyebrow">STEP {String(step + 1).padStart(2, '0')} / 06</span>
            <h3>{steps[step][0]}</h3>
            <p>{steps[step][1]}</p>
          </div>

          {step === 0 && (
            <fieldset className="configurator-fieldset">
              <legend>Select the industry context</legend>
              <div className="configurator-choice-grid">
                {industryOptions.map(option => (
                  <label key={option} className={state.industry === option ? 'is-selected' : undefined}>
                    <input
                      type="radio"
                      name="industry"
                      value={option}
                      checked={state.industry === option}
                      onChange={() => update({ industry: option })}
                    />
                    <b>{option}</b>
                  </label>
                ))}
              </div>
              <p className="configurator-hint">This helps frame examples and constraints. It does not limit the solution.</p>
            </fieldset>
          )}

          {step === 1 && (
            <fieldset className="configurator-fieldset">
              <legend>Select the project type</legend>
              <div className="configurator-choice-grid">
                {projectTypes.map(option => (
                  <label key={option} className={state.projectType === option ? 'is-selected' : undefined}>
                    <input
                      type="radio"
                      name="project-type"
                      value={option}
                      checked={state.projectType === option}
                      onChange={() => update({ projectType: option })}
                    />
                    <b>{option}</b>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset className="configurator-fieldset">
              <legend>Select the required capabilities</legend>
              <div className="configurator-choice-grid is-multi">
                {requirementOptions.map(option => (
                  <label key={option} className={state.requirements.includes(option) ? 'is-selected' : undefined}>
                    <input
                      type="checkbox"
                      checked={state.requirements.includes(option)}
                      onChange={() => toggle('requirements', option)}
                    />
                    <b>{option}</b>
                    {state.requirements.includes(option) && <Check size={13} />}
                  </label>
                ))}
              </div>
              <p className="configurator-hint">Select at least one. These become suggested architecture inputs, not confirmed scope.</p>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset className="configurator-fieldset">
              <legend>Choose the indicative complexity</legend>
              <div className="configurator-complexity">
                {complexityOptions.map(([label, copy]) => (
                  <label key={label} className={state.complexity === label ? 'is-selected' : undefined}>
                    <input
                      type="radio"
                      name="complexity"
                      value={label}
                      checked={state.complexity === label}
                      onChange={() => update({ complexity: label })}
                    />
                    <span>
                      <b>{label}</b>
                      <small>{copy}</small>
                    </span>
                  </label>
                ))}
              </div>
              <p className="configurator-note">
                Complexity is an indicative selection, not a final technical assessment. No timeline
                or cost is inferred from it.
              </p>
            </fieldset>
          )}

          {step === 4 && (
            <fieldset className="configurator-fieldset">
              <legend>Technology preferences</legend>
              <label className={`configurator-recommend${state.recommend ? ' is-selected' : ''}`}>
                <input
                  type="checkbox"
                  checked={state.recommend}
                  onChange={() => update({ recommend: !state.recommend })}
                />
                <span>
                  <b>Recommend for me</b>
                  <small>Choose based on requirements, existing systems, team capability and longevity.</small>
                </span>
              </label>
              <div className={`configurator-choice-grid is-multi${state.recommend ? ' is-muted' : ''}`}>
                {technologyOptions.map(option => (
                  <label key={option} className={state.technologies.includes(option) ? 'is-selected' : undefined}>
                    <input
                      type="checkbox"
                      disabled={state.recommend}
                      checked={state.technologies.includes(option)}
                      onChange={() => toggle('technologies', option)}
                    />
                    <b>{option}</b>
                    {state.technologies.includes(option) && <Check size={13} />}
                  </label>
                ))}
              </div>
              <label className="configurator-field">
                <span>Existing stack or constraints (optional)</span>
                <textarea
                  rows={3}
                  value={state.technologyNotes}
                  onChange={event => update({ technologyNotes: event.target.value })}
                  placeholder="For example: an existing PostgreSQL estate, a Microsoft tenant, or a procurement constraint…"
                />
              </label>
            </fieldset>
          )}

          {step === 5 && (
            <div className="configurator-review">
              <div className="configurator-review-head">
                <div>
                  <span className="eyebrow">GENERATED BRIEF / EDITABLE</span>
                  <h3>Review, refine, then carry it into the enquiry.</h3>
                </div>
                <button type="button" className="configurator-text-button" onClick={() => update({ draft: buildBrief({ ...state, draft: '' }) })}>
                  <Sparkles size={14} /> Regenerate
                </button>
              </div>
              <label className="configurator-field">
                <span className="sr-only">Project brief</span>
                <textarea
                  className="configurator-draft"
                  rows={22}
                  value={state.draft}
                  onChange={event => update({ draft: event.target.value })}
                />
              </label>
              <p className="configurator-note">
                The brief stays in this browser until you continue to the contact form. It contains
                no price, guaranteed date or fabricated achievement.
              </p>
            </div>
          )}

          {error && <p className="configurator-error" role="alert">{error}</p>}

          <div className="configurator-actions">
            <button type="button" className="configurator-back" onClick={goBack} disabled={step === 0}>
              <ArrowLeft size={15} /> Back
            </button>
            <div>
              <button type="button" className="configurator-text-button" onClick={reset}>
                <RotateCcw size={14} /> Reset
              </button>
              {step < 5 ? (
                <button type="button" className="button button-primary" onClick={goNext}>
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <>
                  <button type="button" className="configurator-text-button" onClick={download}>
                    <Download size={14} /> Download
                  </button>
                  <button type="button" className="button button-primary" onClick={submit} disabled={status === 'preparing'}>
                    {status === 'preparing' ? 'Preparing…' : 'Use this brief'} <ArrowUpRight size={16} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <aside className="configurator-aside" aria-live="polite">
          <span className="configurator-aside-label">LIVE CONFIGURATION</span>
          <dl>
            <div><dt>Industry</dt><dd>{state.industry || 'Not selected'}</dd></div>
            <div><dt>Project</dt><dd>{state.projectType || 'Not selected'}</dd></div>
            <div><dt>Complexity</dt><dd>{state.complexity || 'Not selected'}</dd></div>
            <div><dt>Requirements</dt><dd>{state.requirements.length ? state.requirements.join(', ') : 'None yet'}</dd></div>
            <div><dt>Technology</dt><dd>{state.recommend ? 'Aetheron recommendation' : state.technologies.length ? state.technologies.join(', ') : 'Not selected'}</dd></div>
          </dl>
          <p>
            A structured conversation starter — not an architecture review, scope confirmation,
            price or delivery promise.
          </p>
          <button type="button" className="configurator-aside-link" onClick={() => setStep(5)} disabled={visited < 5}>
            Jump to generated brief <ArrowRight size={13} />
          </button>
        </aside>
      </div>
    </section>
  )
}
