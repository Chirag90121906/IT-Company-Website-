import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { services } from '../data/siteContent'
import {
  challenges,
  deliveryPath,
  diagnosticQuestions,
  industries,
  outcomes,
  projectTypes,
  scoreChallenges,
} from '../data/solutions'
import type { ChallengeId } from '../data/solutions'

const steps = [
  { id: 0, label: 'Diagnose', note: 'Three questions' },
  { id: 1, label: 'Configure', note: 'Context and outcome' },
  { id: 2, label: 'Blueprint', note: 'Architecture and path' },
]

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="studio-field">
      <span>{label}</span>
      {children}
    </label>
  )
}

export function SolutionStudio() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [challengeChoice, setChallengeChoice] = useState<ChallengeId | null>(null)
  const [industryLabel, setIndustryLabel] = useState(industries[0].label)
  const [outcomeId, setOutcomeId] = useState(outcomes[0].id)
  const [projectTypeId, setProjectTypeId] = useState(projectTypes[0].id)
  const [activeLayer, setActiveLayer] = useState(projectTypes[0].layers[0].id)

  const answered = diagnosticQuestions.every((question) => answers[question.id])
  const ranked = scoreChallenges(answers)
  const primary = ranked[0].challenge
  const secondary = ranked[1]
  const challenge = challenges.find((item) => item.id === challengeChoice) ?? primary
  const industry = industries.find((item) => item.label === industryLabel) ?? industries[0]
  const outcome = outcomes.find((item) => item.id === outcomeId) ?? outcomes[0]
  const projectType = projectTypes.find((item) => item.id === projectTypeId) ?? projectTypes[0]
  const layer = projectType.layers.find((item) => item.id === activeLayer) ?? projectType.layers[0]

  const capabilitySlugs = Array.from(
    new Set([...challenge.services, ...industry.services, ...outcome.services]),
  )
  const capabilities = capabilitySlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service))

  const reasons = diagnosticQuestions
    .map((question) => {
      const option = question.options.find((item) => item.id === answers[question.id])
      return option?.label
    })
    .filter((label): label is string => Boolean(label))

  const choose = (questionId: string, optionId: string) =>
    setAnswers((current) => ({ ...current, [questionId]: optionId }))

  const chooseProjectType = (id: string) => {
    setProjectTypeId(id)
    const next = projectTypes.find((item) => item.id === id)
    if (next) setActiveLayer(next.layers[0].id)
  }

  return (
    <div className="studio-page">
      <section className="studio-intro section-pad">
        <div className="section-kicker">
          <span>BUILD WITH AETHERON</span>
          <span>TRANSPARENT RULES · NO LIVE MODEL</span>
        </div>
        <div className="studio-intro-grid">
          <h2>
            Start with the
            <br />
            problem. Leave with a <em>plan.</em>
          </h2>
          <div>
            <p>
              Diagnose a challenge, shape a direction, then generate a frontend-to-cloud blueprint
              and a delivery path. Everything here is assembled from the static rules on this page.
            </p>
            <p className="studio-disclaimer">
              A starting point for a real conversation — not a quotation, audit or delivery
              commitment.
            </p>
          </div>
        </div>

        <ol className="studio-stepper" aria-label="Solution Studio steps">
          {steps.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                className={step === item.id ? 'is-active' : step > item.id ? 'is-done' : undefined}
                aria-current={step === item.id ? 'step' : undefined}
                onClick={() => setStep(item.id)}
              >
                <span>{step > item.id ? <Check size={14} aria-hidden="true" /> : `0${item.id + 1}`}</span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </button>
            </li>
          ))}
        </ol>
      </section>

      {step === 0 && (
        <section className="studio-step section-pad" aria-labelledby="studio-diagnose">
          <div className="studio-step-main">
            <div className="studio-step-head">
              <span className="eyebrow">01 / SMART BUSINESS DIAGNOSER</span>
              <h3 id="studio-diagnose">Where is the work getting harder?</h3>
              <p>
                Three questions, scored against six documented challenge patterns. The rules weight
                the first answer in each pair more heavily.
              </p>
            </div>

            {diagnosticQuestions.map((question) => (
              <fieldset className="studio-question" key={question.id}>
                <legend>{question.prompt}</legend>
                <small>{question.hint}</small>
                <div className="studio-options">
                  {question.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={answers[question.id] === option.id}
                      className={answers[question.id] === option.id ? 'is-selected' : undefined}
                      onClick={() => choose(question.id, option.id)}
                    >
                      <span aria-hidden="true" />
                      {option.label}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <aside className="studio-result" aria-live="polite">
            <span className="eyebrow">DIAGNOSIS / {answered ? 'READY' : 'IN PROGRESS'}</span>
            {answered ? (
              <>
                <h3>{primary.label}</h3>
                <p>{primary.description}</p>
                <div className="studio-result-block">
                  <span>WHY THIS DIRECTION</span>
                  <ul>
                    {reasons.map((reason) => (
                      <li key={reason}>
                        <Check size={13} aria-hidden="true" /> {reason}
                      </li>
                    ))}
                  </ul>
                </div>
                {secondary.score > 0 && secondary.challenge.id !== primary.id && (
                  <div className="studio-result-block">
                    <span>ALSO WORTH A LOOK</span>
                    <p>{secondary.challenge.label} — {secondary.challenge.short}</p>
                  </div>
                )}
                <div className="studio-result-block">
                  <span>LIKELY CAPABILITIES</span>
                  <div className="tag-list">
                    {capabilities.slice(0, 4).map((service) => (
                      <span key={service.slug}>{service.title.replace(' Development', '')}</span>
                    ))}
                  </div>
                </div>
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => {
                    setChallengeChoice(primary.id)
                    setStep(1)
                  }}
                >
                  Use this direction <ArrowRight size={16} />
                </button>
              </>
            ) : (
              <div className="studio-result-empty">
                <Sparkles size={22} aria-hidden="true" />
                <p>
                  Answer the three questions to see a scored direction and the capabilities it
                  connects to.
                </p>
                <small>{diagnosticQuestions.length - Object.keys(answers).length} question(s) remaining</small>
              </div>
            )}
            <p className="studio-rule-note">
              Rules: 3 points for a first-choice match, 2 for a secondary match. No other inputs.
            </p>
          </aside>
        </section>
      )}

      {step === 1 && (
        <section className="studio-step section-pad" aria-labelledby="studio-configure">
          <div className="studio-step-main">
            <div className="studio-step-head">
              <span className="eyebrow">02 / SOLUTION CONFIGURATOR</span>
              <h3 id="studio-configure">Give the direction some context.</h3>
              <p>
                Industry and outcome add capabilities around the selected challenge. All three feed
                the blueprint in the next step.
              </p>
            </div>

            <div className="studio-controls">
              <Field label="Industry or context">
                <select value={industryLabel} onChange={(event) => setIndustryLabel(event.target.value)}>
                  {industries.map((item) => (
                    <option key={item.label}>{item.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Primary challenge">
                <select
                  value={challenge.id}
                  onChange={(event) => setChallengeChoice(event.target.value as ChallengeId)}
                >
                  {challenges.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Desired outcome">
                <select value={outcome.id} onChange={(event) => setOutcomeId(event.target.value)}>
                  {outcomes.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="studio-context">
              <span className="eyebrow">CONTEXT NOTE / {industry.label.toUpperCase()}</span>
              <p>{industry.note}</p>
            </div>

            <div className="studio-solution">
              <span className="eyebrow">SUGGESTED SOLUTION</span>
              <h3>{challenge.label}</h3>
              <p>{challenge.description}</p>
              <p className="studio-focus">
                Suggested starting point: <b>{challenge.focus}</b>
              </p>
              <div className="studio-solution-grid">
                <div>
                  <span className="studio-label">CAPABILITIES TO BRING TOGETHER</span>
                  <ul className="studio-caps">
                    {capabilities.map((service) => {
                      const Icon = service.icon
                      return (
                        <li key={service.slug}>
                          <Link to={`/services/${service.slug}`}>
                            <Icon size={15} aria-hidden="true" />
                            {service.title}
                            <ArrowUpRight size={13} />
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
                <div>
                  <span className="studio-label">HOW PROGRESS COULD BE JUDGED</span>
                  <ul className="studio-measures">
                    {challenge.measures.map((measure) => (
                      <li key={measure}>{measure}</li>
                    ))}
                    <li>{outcome.measurement}</li>
                  </ul>
                </div>
                <div>
                  <span className="studio-label">GUARDRAILS FROM THE START</span>
                  <ul className="studio-measures">
                    {challenge.guardrails.map((guardrail) => (
                      <li key={guardrail}>{guardrail}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="studio-label">TOOLS IN THE CONVERSATION</span>
                  <div className="tag-list">
                    {challenge.stack.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                  <p className="studio-small">
                    {outcome.note} Tool choice is confirmed during discovery.
                  </p>
                </div>
              </div>
            </div>

            <div className="studio-actions">
              <button className="text-link" type="button" onClick={() => setStep(0)}>
                Back to diagnosis
              </button>
              <button className="button button-primary" type="button" onClick={() => setStep(2)}>
                Generate the blueprint <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <aside className="studio-summary">
            <span className="eyebrow">CONFIGURATION / SUMMARY</span>
            <dl>
              <div>
                <dt>Industry</dt>
                <dd>{industry.label}</dd>
              </div>
              <div>
                <dt>Challenge</dt>
                <dd>{challenge.label}</dd>
              </div>
              <div>
                <dt>Outcome</dt>
                <dd>{outcome.label}</dd>
              </div>
              <div>
                <dt>Capabilities</dt>
                <dd>{capabilities.length}</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>Static planning rules</dd>
              </div>
            </dl>
            <p>
              A real engagement would validate this direction with users, constraints and existing
              systems before any build begins.
            </p>
            <Link className="text-link" to="/estimate">
              Prefer a budget range? Open the estimator <ArrowRight size={14} />
            </Link>
          </aside>
        </section>
      )}

      {step === 2 && (
        <section className="studio-blueprint section-pad" aria-labelledby="studio-blueprint-title">
          <div className="studio-step-head">
            <span className="eyebrow">03 / SOLUTION BLUEPRINT GENERATOR</span>
            <h3 id="studio-blueprint-title">A reference architecture, generated from your choices.</h3>
            <p>
              Pick a project shape to change the layers. Each layer lists a considered tool, its role
              and the guardrail that belongs with it.
            </p>
          </div>

          <div className="studio-types" role="group" aria-label="Project type">
            {projectTypes.map((item) => (
              <button
                key={item.id}
                type="button"
                className={projectType.id === item.id ? 'is-active' : undefined}
                aria-pressed={projectType.id === item.id}
                onClick={() => chooseProjectType(item.id)}
              >
                <b>{item.label}</b>
                <small>{item.blurb}</small>
              </button>
            ))}
          </div>

          <div className="blueprint-layout">
            <div className="blueprint-stage" aria-label={`${projectType.label} architecture`}>
              <div className="blueprint-context">
                <span>
                  {industry.label} · {challenge.label}
                </span>
                <span>{outcome.label}</span>
              </div>

              <div className="blueprint-layers" key={projectType.id}>
                {projectType.layers.map((item, index) => {
                  const open = layer.id === item.id
                  return (
                    <div
                      className={`blueprint-layer${open ? ' is-open' : ''}`}
                      key={item.id}
                      style={{ '--layer-i': index } as CSSProperties}
                    >
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`blueprint-panel-${item.id}`}
                        onClick={() => setActiveLayer(item.id)}
                      >
                        <span className="blueprint-index">{String(index + 1).padStart(2, '0')}</span>
                        <span className="blueprint-name">
                          <b>{item.label}</b>
                          <small>{item.summary}</small>
                        </span>
                        <span className="blueprint-count">{item.items.length} parts</span>
                        <span className="blueprint-arrow" aria-hidden="true">
                          +
                        </span>
                      </button>
                      <div className="blueprint-panel" id={`blueprint-panel-${item.id}`}>
                        <div>
                          <div className="blueprint-items">
                            {item.items.map((part) => (
                              <div key={part.name}>
                                <b>{part.name}</b>
                                <small>{part.note}</small>
                              </div>
                            ))}
                          </div>
                          <p className="blueprint-guardrail">
                            <span>GUARDRAIL</span> {item.guardrail}
                          </p>
                        </div>
                      </div>
                      {index < projectType.layers.length - 1 && (
                        <span className="blueprint-connector" aria-hidden="true">
                          <i />
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="blueprint-stream" aria-hidden="true">
                <span>REQUEST</span>
                <i />
                <span>RESPONSE</span>
              </div>
            </div>

            <aside className="blueprint-aside" key={projectType.id}>
              <span className="eyebrow">GENERATED / {projectType.label.toUpperCase()}</span>
              <p>{projectType.blurb}</p>
              <div className="blueprint-aside-block">
                <span className="studio-label">CHALLENGE EMPHASIS</span>
                <p>{challenge.focus}.</p>
              </div>
              <div className="blueprint-aside-block">
                <span className="studio-label">CONSIDERED TOOLS</span>
                <div className="tag-list">
                  {challenge.stack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
              <div className="blueprint-aside-block">
                <span className="studio-label">FIRST GUARDRAIL TO AGREE</span>
                <p>{layer.guardrail}</p>
              </div>
              <Link className="button button-primary" to="/contact">
                Discuss this blueprint <ArrowUpRight size={16} />
              </Link>
              <button className="text-link blueprint-back" type="button" onClick={() => setStep(1)}>
                Adjust the configuration
              </button>
            </aside>
          </div>

          <div className="blueprint-path">
            <div className="blueprint-path-head">
              <span className="eyebrow">DELIVERY PATH / PROBLEM TO OPTIMISATION</span>
              <p>Indicative sequence, shaped around discovery findings rather than a fixed schedule.</p>
            </div>
            <ol>
              {deliveryPath.map((phase, index) => (
                <li key={phase.name}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <b>{phase.name}</b>
                  <small>{phase.detail}</small>
                </li>
              ))}
            </ol>
          </div>

          <p className="studio-rule-note studio-rule-wide">
            Generated from static rules and catalogue content. It is a discussion aid, not an
            architecture review, security assessment or delivery commitment.
          </p>
        </section>
      )}
    </div>
  )
}
