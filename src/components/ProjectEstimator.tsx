import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  Mail,
  RotateCcw,
} from 'lucide-react'
import {
  calculateEstimate,
  estimatorConfig,
  formatMoney,
  type EstimateResult,
} from '../data/estimator'

type Contact = { name: string; email: string; company: string; notes: string }
type Draft = {
  projectType: string
  complexity: string
  features: string[]
  timeline: string
  contact: Contact
}

const emptyDraft: Draft = {
  projectType: '',
  complexity: '',
  features: [],
  timeline: '',
  contact: { name: '', email: '', company: '', notes: '' },
}

const stepLabels = ['Project', 'Complexity', 'Features', 'Timeline', 'Contact']
const draftKey = 'aetheron-estimator-draft'

function readDraft(): Draft {
  try {
    const stored = window.sessionStorage.getItem(draftKey)
    if (!stored) return emptyDraft
    const parsed = JSON.parse(stored) as Partial<Draft>
    return {
      projectType: typeof parsed.projectType === 'string' ? parsed.projectType : '',
      complexity: typeof parsed.complexity === 'string' ? parsed.complexity : '',
      timeline: typeof parsed.timeline === 'string' ? parsed.timeline : '',
      features: Array.isArray(parsed.features)
        ? parsed.features.filter((value): value is string => typeof value === 'string')
        : [],
      contact: {
        name: parsed.contact?.name ?? '',
        email: parsed.contact?.email ?? '',
        company: parsed.contact?.company ?? '',
        notes: parsed.contact?.notes ?? '',
      },
    }
  } catch {
    return emptyDraft
  }
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
}

export function ProjectEstimator() {
  const [step, setStep] = useState(0)
  const [draft, setDraft] = useState<Draft>(readDraft)
  const [error, setError] = useState('')
  const [result, setResult] = useState<EstimateResult | null>(null)
  const [copied, setCopied] = useState(false)
  const [sendStatus, setSendStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [sendMessage, setSendMessage] = useState('')

  useEffect(() => {
    try {
      window.sessionStorage.setItem(draftKey, JSON.stringify(draft))
    } catch {
      /* storage can be unavailable; the wizard still works in memory */
    }
  }, [draft])

  const featureLabels = useMemo(
    () =>
      estimatorConfig.features
        .filter((feature) => draft.features.includes(feature.id))
        .map((feature) => feature.label),
    [draft.features],
  )

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }))
    setError('')
    setResult(null)
  }

  const toggleFeature = (id: string) => {
    update(
      'features',
      draft.features.includes(id)
        ? draft.features.filter((feature) => feature !== id)
        : [...draft.features, id],
    )
  }

  const validate = () => {
    if (step === 0 && !draft.projectType) return 'Choose a project type to continue.'
    if (step === 1 && !draft.complexity) return 'Choose a complexity level to continue.'
    if (step === 3 && !draft.timeline) return 'Choose an indicative timeline to continue.'
    if (step === 4) {
      if (!draft.contact.name.trim()) return 'Add a name so the brief has an owner.'
      if (!isValidEmail(draft.contact.email.trim())) return 'Enter a valid business email address.'
    }
    return ''
  }

  const next = () => {
    const message = validate()
    if (message) {
      setError(message)
      return
    }
    if (step === 4) {
      const estimate = calculateEstimate(
        draft.projectType,
        draft.complexity,
        draft.features,
        draft.timeline,
      )
      if (!estimate) {
        setError('Choose a project type, complexity and timeline to generate a range.')
        return
      }
      setResult(estimate)
      return
    }
    setStep((value) => Math.min(value + 1, 4))
    setError('')
  }

  const back = () => {
    setStep((value) => Math.max(value - 1, 0))
    setError('')
    setResult(null)
  }

  const briefText = useMemo(() => {
    if (!result) return ''
    return [
      'AETHERON — INDICATIVE PROJECT BRIEF',
      '',
      `Project type: ${result.typeLabel}`,
      `Complexity: ${result.complexityLabel}`,
      `Timeline preference: ${result.timelineLabel}`,
      `Selected features: ${featureLabels.length ? featureLabels.join(', ') : 'None selected'}`,
      '',
      `Indicative range: ${formatMoney(result.low)} – ${formatMoney(result.high)}`,
      `Indicative duration: ${result.weeksLow}–${result.weeksHigh} weeks`,
      '',
      `Name: ${draft.contact.name}`,
      `Email: ${draft.contact.email}`,
      `Company: ${draft.contact.company || 'Not provided'}`,
      `Notes: ${draft.contact.notes || 'Not provided'}`,
      '',
      estimatorConfig.disclaimer,
      '',
      estimatorConfig.configNote,
    ].join('\n')
  }, [result, featureLabels, draft.contact])

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const downloadBrief = () => {
    const blob = new Blob([briefText], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'aetheron-indicative-brief.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  const sendBrief = async () => {
    if (!result) return
    setSendStatus('sending')
    setSendMessage('')
    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: draft.contact.name,
          email: draft.contact.email,
          company: draft.contact.company,
          service: result.typeLabel,
          budget: `${formatMoney(result.low)} – ${formatMoney(result.high)}`,
          details: briefText,
          source: 'estimator',
        }),
      })
      if (response.ok) {
        setSendStatus('success')
        setSendMessage('Brief sent. A confirmation email is sent when email delivery is configured.')
      } else if (response.status === 503 || response.status === 404) {
        setSendStatus('error')
        setSendMessage('Sending is not connected yet, so nothing was sent. Download the brief or email it directly.')
      } else {
        setSendStatus('error')
        setSendMessage('We could not send the brief. Download or email it instead.')
      }
    } catch {
      setSendStatus('error')
      setSendMessage('The service could not be reached. Download or email the brief instead.')
    }
  }

  const started = Boolean(draft.projectType || draft.complexity || draft.timeline)

  if (result) {
    return (
      <section className="estimator section-pad">
        <div className="estimator-result">
          <span className="estimator-badge">INDICATIVE PLANNING RANGE</span>
          <h2 className="estimator-range">
            {formatMoney(result.low)}
            <span>–</span>
            {formatMoney(result.high)}
          </h2>
          <p className="estimator-weeks">
            {result.weeksLow}–{result.weeksHigh} weeks · {result.currency} · {result.timelineLabel}{' '}
            timeline
          </p>

          <div className="estimator-breakdown">
            <div>
              <span>Project type</span>
              <b>{result.typeLabel}</b>
            </div>
            <div>
              <span>Complexity</span>
              <b>{result.complexityLabel}</b>
            </div>
            <div>
              <span>Features</span>
              <b>{featureLabels.length ? featureLabels.join(' · ') : 'No add-ons selected'}</b>
            </div>
            <div>
              <span>Feature allowance</span>
              <b>{formatMoney(result.featureTotal)}</b>
            </div>
          </div>

          <div className="estimator-disclaimer">
            <AlertCircle size={16} />
            <p>{estimatorConfig.disclaimer}</p>
          </div>
          <p className="estimator-config-note">{estimatorConfig.configNote}</p>

          <div className="estimator-actions">
            <button type="button" className="button button-primary" onClick={sendBrief} disabled={sendStatus === 'sending'}>
              <Mail size={15} /> {sendStatus === 'sending' ? 'Sending…' : 'Send brief'}
            </button>
            <button type="button" className="text-link" onClick={copyBrief}>
              <Copy size={15} /> {copied ? 'Brief copied' : 'Copy brief'}
            </button>
            <button type="button" className="text-link" onClick={downloadBrief}>
              <Download size={15} /> Download .txt
            </button>
            <a
              className="text-link"
              href={`mailto:hello@aetheron.example?subject=${encodeURIComponent(
                `Project enquiry — ${result.typeLabel}`,
              )}&body=${encodeURIComponent(briefText)}`}
            >
              <Mail size={15} /> Email this brief
            </a>
          </div>
          {sendMessage && <p className={sendStatus === 'success' ? 'estimator-send-status is-success' : 'estimator-send-status'} role="status">{sendMessage}</p>}
          <p className="estimator-note">
            Sending records the brief only when the inquiry backend is configured. Copying,
            downloading and the email link always work on your own device.
          </p>
          <button
            type="button"
            className="estimator-restart"
            onClick={() => {
              setResult(null)
              setStep(0)
            }}
          >
            <RotateCcw size={13} /> Adjust the brief
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="estimator section-pad">
      <div className="estimator-shell">
        <div className="estimator-progress" aria-label="Estimator progress">
          {stepLabels.map((label, index) => (
            <button
              key={label}
              type="button"
              className={`${index === step ? 'is-current' : ''}${index < step ? ' is-done' : ''}`}
              onClick={() => {
                if (index <= step) {
                  setStep(index)
                  setError('')
                }
              }}
              disabled={index > step}
              aria-current={index === step ? 'step' : undefined}
            >
              <span>{index < step ? <Check size={12} /> : String(index + 1).padStart(2, '0')}</span>
              {label}
            </button>
          ))}
        </div>

        <div className="estimator-panel">
          {step === 0 && (
            <>
              <span className="eyebrow">STEP 01 / PROJECT TYPE</span>
              <h2>What are you exploring?</h2>
              <p className="estimator-lede">
                Choose the closest fit. The estimate describes a typical shape, not a fixed scope.
              </p>
              <div className="estimator-options">
                {estimatorConfig.projectTypes.map((type) => (
                  <button
                    type="button"
                    key={type.id}
                    className={draft.projectType === type.id ? 'is-selected' : ''}
                    aria-pressed={draft.projectType === type.id}
                    onClick={() => update('projectType', type.id)}
                  >
                    <span className="estimator-option-symbol" aria-hidden="true">{type.symbol}</span>
                    <b>{type.label}</b>
                    <small>{type.description}</small>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <span className="eyebrow">STEP 02 / COMPLEXITY</span>
              <h2>How involved is it?</h2>
              <p className="estimator-lede">
                Complexity reflects user roles, integrations, compliance and operational demands.
              </p>
              <div className="estimator-options estimator-options-list">
                {estimatorConfig.complexity.map((level) => (
                  <button
                    type="button"
                    key={level.id}
                    className={draft.complexity === level.id ? 'is-selected' : ''}
                    aria-pressed={draft.complexity === level.id}
                    onClick={() => update('complexity', level.id)}
                  >
                    <b>{level.label}</b>
                    <small>{level.description}</small>
                    <span className="estimator-factor">×{level.factor}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <span className="eyebrow">STEP 03 / REQUIRED FEATURES</span>
              <h2>What should it include?</h2>
              <p className="estimator-lede">
                Select any likely building blocks. You can change this later; nothing is committed.
              </p>
              <div className="estimator-features">
                {estimatorConfig.features.map((feature) => {
                  const picked = draft.features.includes(feature.id)
                  return (
                    <button
                      type="button"
                      key={feature.id}
                      className={picked ? 'is-selected' : ''}
                      aria-pressed={picked}
                      onClick={() => toggleFeature(feature.id)}
                    >
                      <span className="estimator-check" aria-hidden="true">{picked ? <Check size={12} /> : '+'}</span>
                      <span>
                        <b>{feature.label}</b>
                        <small>{feature.description}</small>
                      </span>
                    </button>
                  )
                })}
              </div>
              <p className="estimator-hint">Optional — continue without selecting any.</p>
            </>
          )}

          {step === 3 && (
            <>
              <span className="eyebrow">STEP 04 / TIMELINE</span>
              <h2>What pace fits?</h2>
              <p className="estimator-lede">
                The timeline preference adjusts the indicative range; it does not reserve capacity.
              </p>
              <div className="estimator-options estimator-options-list">
                {estimatorConfig.timelines.map((timeline) => (
                  <button
                    type="button"
                    key={timeline.id}
                    className={draft.timeline === timeline.id ? 'is-selected' : ''}
                    aria-pressed={draft.timeline === timeline.id}
                    onClick={() => update('timeline', timeline.id)}
                  >
                    <b>{timeline.label}</b>
                    <small>{timeline.description}</small>
                    <span className="estimator-factor">
                      {timeline.weeks[0]}–{timeline.weeks[1]} wks
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <span className="eyebrow">STEP 05 / CONTACT</span>
              <h2>Who is this brief for?</h2>
              <p className="estimator-lede">
                These details only appear in the brief you copy, download or email yourself.
              </p>
              <div className="estimator-contact">
                <label>
                  Full name
                  <input
                    value={draft.contact.name}
                    onChange={(event) =>
                      update('contact', { ...draft.contact, name: event.target.value })
                    }
                    placeholder="Your name"
                    autoComplete="name"
                    aria-invalid={Boolean(error) && !draft.contact.name.trim()}
                  />
                </label>
                <label>
                  Business email
                  <input
                    type="email"
                    value={draft.contact.email}
                    onChange={(event) =>
                      update('contact', { ...draft.contact, email: event.target.value })
                    }
                    placeholder="you@company.com"
                    autoComplete="email"
                    aria-invalid={Boolean(error) && !isValidEmail(draft.contact.email)}
                  />
                </label>
                <label>
                  Company
                  <input
                    value={draft.contact.company}
                    onChange={(event) =>
                      update('contact', { ...draft.contact, company: event.target.value })
                    }
                    placeholder="Company name (optional)"
                    autoComplete="organization"
                  />
                </label>
                <label>
                  Anything else?
                  <textarea
                    rows={3}
                    value={draft.contact.notes}
                    onChange={(event) =>
                      update('contact', { ...draft.contact, notes: event.target.value })
                    }
                    placeholder="Context, constraints or a useful next step (optional)"
                  />
                </label>
              </div>

              <div className="estimator-review">
                <span>YOUR SELECTIONS</span>
                <p>
                  {estimatorConfig.projectTypes.find((type) => type.id === draft.projectType)?.label}
                  {' · '}
                  {estimatorConfig.complexity.find((level) => level.id === draft.complexity)?.label}
                  {' · '}
                  {estimatorConfig.timelines.find((timeline) => timeline.id === draft.timeline)?.label}
                </p>
                <small>{featureLabels.length ? featureLabels.join(' · ') : 'No add-on features selected'}</small>
              </div>
            </>
          )}

          {error && (
            <p className="estimator-error" role="alert">
              <AlertCircle size={15} /> {error}
            </p>
          )}

          <div className="estimator-nav">
            <button type="button" onClick={back} disabled={step === 0}>
              <ArrowLeft size={14} /> Back
            </button>
            <button type="button" className="button button-primary" onClick={next}>
              {step === 4 ? 'Generate estimate' : 'Continue'} <ArrowRight size={14} />
            </button>
          </div>

          {started && (
            <button
              type="button"
              className="estimator-clear"
              onClick={() => {
                setDraft(emptyDraft)
                setStep(0)
                setError('')
                try {
                  window.sessionStorage.removeItem(draftKey)
                } catch {
                  /* ignore storage failure */
                }
              }}
            >
              Clear draft
            </button>
          )}
        </div>

        <aside className="estimator-aside">
          <span className="eyebrow">HOW THIS WORKS</span>
          <p>
            The calculator applies the sample rules in <code>src/data/estimator.ts</code> to the
            choices you make. It is deterministic: the same inputs produce the same range.
          </p>
          <ul>
            <li>No data is sent to a server.</li>
            <li>Your draft stays in this browser tab.</li>
            <li>Estimates are indicative, never a quotation.</li>
          </ul>
          <Link className="text-link" to="/contact">
            Talk it through instead <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
    </section>
  )
}
