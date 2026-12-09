import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUpRight, Check, RotateCcw } from 'lucide-react'

const industries = [
  'Financial services',
  'Healthcare',
  'Climate and energy',
  'Logistics',
  'Education',
  'Consumer',
  'Public sector',
  'Other',
]

const projectTypes = [
  'New digital product',
  'Platform modernisation',
  'AI capability',
  'Data product',
  'Website or customer portal',
  'Mobile application',
]

const challenges = [
  'Fragmented systems and data',
  'Manual, repetitive operations',
  'Slow or unclear decisions',
  'Customer experience',
  'Compliance and risk',
  'A new product or market',
  'Legacy modernisation',
  'Still shaping the problem',
]

const featureOptions = [
  'Customer or staff portal',
  'Workflow automation',
  'AI assistant or automation',
  'Data dashboard',
  'Payments or transactions',
  'Mobile experience',
  'Public website',
  'Third-party integrations',
]

const technologyOptions = [
  'React / Next.js',
  'Node.js / Python',
  'PostgreSQL',
  'AWS / Azure / Google Cloud',
  'OpenAI / LLM APIs',
  'React Native / Flutter',
  'Power BI / Tableau',
  'Not sure yet',
]

const complexityOptions = [
  ['Focused', 'One workflow or audience, a small number of integrations.'],
  ['Standard', 'Several teams or systems, with meaningful change management.'],
  ['Complex', 'Regulated, multi-system or organisation-wide, with a longer horizon.'],
] as const

const emptyBrief = {
  industry: industries[0],
  projectType: projectTypes[0],
  challenge: challenges[0],
  complexity: complexityOptions[1][0] as string,
  features: [] as string[],
  technologies: [] as string[],
}

export function ProjectBriefBuilder() {
  const [brief, setBrief] = useState(emptyBrief)
  const [prepared, setPrepared] = useState(false)
  const navigate = useNavigate()

  const summary = useMemo(() => {
    const complexity = complexityOptions.find(([label]) => label === brief.complexity)?.[1] ?? ''
    return [
      'PROJECT BRIEF — prepared in the Aetheron Solution Studio',
      '',
      `Industry: ${brief.industry}`,
      `Project type: ${brief.projectType}`,
      `Primary challenge: ${brief.challenge}`,
      `Complexity: ${brief.complexity} — ${complexity}`,
      `Required features: ${brief.features.length ? brief.features.join(', ') : 'Not specified yet'}`,
      `Preferred technologies: ${brief.technologies.length ? brief.technologies.join(', ') : 'Not specified yet'}`,
      '',
      'The studio summary is a starting point for a conversation, not a quotation or a confirmed scope.',
    ].join('\n')
  }, [brief])

  const toggle = (key: 'features' | 'technologies', value: string) => {
    setPrepared(false)
    setBrief((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }))
  }

  const update = (key: 'industry' | 'projectType' | 'challenge' | 'complexity', value: string) => {
    setPrepared(false)
    setBrief((current) => ({ ...current, [key]: value }))
  }

  const sendToContact = () => {
    try {
      sessionStorage.setItem('aetheron-brief', summary)
      setPrepared(true)
      navigate('/contact')
    } catch {
      setPrepared(false)
    }
  }

  const reset = () => {
    setBrief(emptyBrief)
    setPrepared(false)
    try {
      sessionStorage.removeItem('aetheron-brief')
    } catch {
      // Storage can be unavailable in strict privacy modes; the builder still works locally.
    }
  }

  return (
    <section className="brief-builder section-pad" aria-labelledby="brief-title">
      <div className="section-kicker">
        <span>PROJECT BRIEF BUILDER</span>
        <span>PREPARE THE CONVERSATION, NOT A QUOTATION</span>
      </div>
      <div className="brief-head">
        <h2 id="brief-title">
          Turn the idea into
          <br />
          <em>a useful brief.</em>
        </h2>
        <p>
          Six choices, no forms to chase. The summary is generated in your browser and carried into the contact form,
          where you can edit it before sending.
        </p>
      </div>

      <div className="brief-grid">
        <div className="brief-controls">
          <div className="brief-control">
            <label htmlFor="brief-industry">Industry</label>
            <select id="brief-industry" value={brief.industry} onChange={(event) => update('industry', event.target.value)}>
              {industries.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="brief-control">
            <label htmlFor="brief-type">Project type</label>
            <select id="brief-type" value={brief.projectType} onChange={(event) => update('projectType', event.target.value)}>
              {projectTypes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="brief-control">
            <label htmlFor="brief-challenge">Primary challenge</label>
            <select id="brief-challenge" value={brief.challenge} onChange={(event) => update('challenge', event.target.value)}>
              {challenges.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="brief-control">
            <label htmlFor="brief-complexity">Complexity</label>
            <select id="brief-complexity" value={brief.complexity} onChange={(event) => update('complexity', event.target.value)}>
              {complexityOptions.map(([label, copy]) => <option key={label} value={label}>{label} — {copy}</option>)}
            </select>
          </div>

          <fieldset className="brief-fieldset">
            <legend>Required features</legend>
            <div className="brief-options">
              {featureOptions.map((item) => (
                <label key={item} className={brief.features.includes(item) ? 'is-selected' : undefined}>
                  <input
                    type="checkbox"
                    checked={brief.features.includes(item)}
                    onChange={() => toggle('features', item)}
                  />
                  <span>{item}</span>
                  {brief.features.includes(item) && <Check size={13} aria-hidden="true" />}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="brief-fieldset">
            <legend>Preferred technologies</legend>
            <div className="brief-options">
              {technologyOptions.map((item) => (
                <label key={item} className={brief.technologies.includes(item) ? 'is-selected' : undefined}>
                  <input
                    type="checkbox"
                    checked={brief.technologies.includes(item)}
                    onChange={() => toggle('technologies', item)}
                  />
                  <span>{item}</span>
                  {brief.technologies.includes(item) && <Check size={13} aria-hidden="true" />}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <aside className="brief-summary" aria-live="polite">
          <div className="brief-summary-head">
            <span>GENERATED BRIEF</span>
            <span>{String(brief.features.length + brief.technologies.length).padStart(2, '0')} SELECTIONS</span>
          </div>
          <pre>{summary}</pre>
          <div className="brief-summary-actions">
            <button type="button" className="button button-primary" onClick={sendToContact}>
              Continue to contact <ArrowUpRight size={16} />
            </button>
            <button type="button" className="brief-reset" onClick={reset}>
              <RotateCcw size={13} /> Reset
            </button>
          </div>
          {prepared && <p className="brief-prepared" role="status">Brief carried to the contact form.</p>}
          <p className="brief-note">
            No information is transmitted until you submit the contact form. Nothing here is a price, timeline or
            commitment.
          </p>
        </aside>
      </div>
    </section>
  )
}
