import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Pause, Play, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

type Stage = {
  id: string
  number: string
  title: string
  subtitle: string
  copy: string
  activities: string[]
  deliverable: string
}

const stages: Stage[] = [
  {
    id: 'discover',
    number: '01',
    title: 'Discover',
    subtitle: 'Find the real question',
    copy: 'We start with the business challenge, the people living with it and the evidence already available. The goal is not a feature list; it is a clearer definition of what must change.',
    activities: ['Stakeholder and user interviews', 'Constraints and risk mapping', 'Success measures'],
    deliverable: 'A shared problem statement and discovery questions',
  },
  {
    id: 'define',
    number: '02',
    title: 'Define',
    subtitle: 'Turn ambiguity into structure',
    copy: 'The concept becomes organised information: users, journeys, requirements, assumptions and the boundaries of the first useful release.',
    activities: ['Journey and service mapping', 'Prioritised requirements', 'Assumptions and unknowns'],
    deliverable: 'A scoped product definition',
  },
  {
    id: 'architect',
    number: '03',
    title: 'Architect',
    subtitle: 'Design the system around the work',
    copy: 'We agree how the experience, services, data and platform fit together. Boundaries, contracts, security and failure states are designed before they become expensive to change.',
    activities: ['Reference architecture', 'Data and API contracts', 'Security and operational model'],
    deliverable: 'An architecture direction for discussion',
  },
  {
    id: 'engineer',
    number: '04',
    title: 'Engineer',
    subtitle: 'Build in reviewable increments',
    copy: 'Design and engineering move together. Components are assembled behind clear interfaces, tested as they land and demonstrated early enough to change direction.',
    activities: ['Interface and component build', 'Service and integration work', 'Continuous review'],
    deliverable: 'Working software in reviewable increments',
  },
  {
    id: 'validate',
    number: '05',
    title: 'Validate',
    subtitle: 'Make quality observable',
    copy: 'Usability, accessibility, security, performance and failure handling are exercised deliberately. Evidence is recorded so launch is a decision, not a hope.',
    activities: ['Usability and accessibility checks', 'Security and failure testing', 'Performance budgets'],
    deliverable: 'Validated release evidence',
  },
  {
    id: 'launch',
    number: '06',
    title: 'Launch',
    subtitle: 'Ship, observe, improve',
    copy: 'The product enters a supported operating state with monitoring, ownership and a recovery path. The ecosystem keeps learning from real use.',
    activities: ['Controlled deployment', 'Monitoring and ownership', 'Evidence-led iteration'],
    deliverable: 'A live product with an improvement path',
  },
]

function StageVisual({ stage }: { stage: string }) {
  return (
    <svg
      className={`idv-visual is-${stage}`}
      viewBox="0 0 520 420"
      role="img"
      aria-label={`Illustrative visual for the ${stage} stage`}
    >
      <defs>
        <linearGradient id="idv-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#79a9ff" stopOpacity="0.25" />
        </linearGradient>
        <radialGradient id="idv-glow">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="260" cy="210" r="176" className="idv-ring is-outer" />
      <circle cx="260" cy="210" r="132" className="idv-ring is-mid" />
      <circle cx="260" cy="210" r="78" className="idv-ring is-inner" />
      <circle cx="260" cy="210" r="128" fill="url(#idv-glow)" />

      {stage === 'discover' && (
        <g className="idv-discover">
          <circle cx="260" cy="210" r="82" className="idv-scan" />
          <path d="M146 284 C 192 214, 226 258, 260 210 S 342 142, 388 166" className="idv-path" />
          {[
            [146, 284], [192, 226], [232, 254], [288, 176], [338, 144], [388, 166], [318, 286], [202, 136],
          ].map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r={index === 3 ? 6 : 3.5} className={`idv-dot${index === 3 ? ' is-key' : ''}`} />
          ))}
          <path d="M260 118 L 260 146 M260 274 L 260 302 M168 210 L 196 210 M324 210 L 352 210" className="idv-crosshair" />
          <text x="260" y="214" className="idv-core-label" textAnchor="middle">SIGNAL</text>
        </g>
      )}

      {stage === 'define' && (
        <g className="idv-define">
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 5 }).map((__, column) => {
              const x = 138 + column * 54
              const y = 132 + row * 44
              const active = (row === 1 && column === 2) || (row === 2 && column === 3)
              return <rect key={`${row}-${column}`} x={x} y={y} width="38" height="28" rx="4" className={active ? 'idv-cell is-active' : 'idv-cell'} />
            }),
          )}
          <rect x="234" y="168" width="54" height="44" rx="6" className="idv-focus" />
          <text x="260" y="322" className="idv-core-label" textAnchor="middle">STRUCTURE</text>
        </g>
      )}

      {stage === 'architect' && (
        <g className="idv-architect">
          {['EXPERIENCE', 'API', 'SERVICE', 'DATA'].map((label, index) => {
            const y = 112 + index * 60
            return (
              <g key={label}>
                <rect x="148" y={y} width="224" height="40" rx="6" className={index === 2 ? 'idv-layer is-active' : 'idv-layer'} />
                <text x="260" y={y + 25} className="idv-layer-label" textAnchor="middle">{label}</text>
                {index < 3 && <line x1="260" y1={y + 40} x2="260" y2={y + 60} className="idv-connector" />}
              </g>
            )
          })}
          <circle cx="260" cy="348" r="9" className="idv-node is-key" />
        </g>
      )}

      {stage === 'engineer' && (
        <g className="idv-engineer">
          {Array.from({ length: 6 }).map((_, index) => {
            const x = 154 + (index % 3) * 76
            const y = 150 + Math.floor(index / 3) * 72
            return <rect key={index} x={x} y={y} width="58" height="50" rx="5" className={index === 4 ? 'idv-block is-active' : 'idv-block'} />
          })}
          <path d="M124 138 L 108 138 L 108 288 L 124 288 M396 138 L 412 138 L 412 288 L 396 288" className="idv-brackets" />
          <line x1="154" y1="262" x2="384" y2="262" className="idv-path" />
          <text x="260" y="340" className="idv-core-label" textAnchor="middle">ASSEMBLY</text>
        </g>
      )}

      {stage === 'validate' && (
        <g className="idv-validate">
          <rect x="146" y="118" width="228" height="184" rx="10" className="idv-scan-frame" />
          <line x1="146" y1="176" x2="374" y2="176" className="idv-scanline" />
          {[0, 1, 2].map(index => (
            <g key={index}>
              <circle cx="178" cy={154 + index * 44} r="9" className={index === 2 ? 'idv-check is-pending' : 'idv-check'} />
              {index < 2 && <path d={`M174 ${154 + index * 44} l 4 4 l 7 -9`} className="idv-tick" />}
              <line x1="198" y1={154 + index * 44} x2={index === 0 ? 330 : index === 1 ? 310 : 282} y2={154 + index * 44} className="idv-check-line" />
            </g>
          ))}
          <text x="260" y="342" className="idv-core-label" textAnchor="middle">EVIDENCE / 03</text>
        </g>
      )}

      {stage === 'launch' && (
        <g className="idv-launch">
          <circle cx="260" cy="210" r="24" className="idv-core" />
          <path d="M260 186 L 260 126 M260 234 L 260 294 M236 210 L 176 210 M284 210 L 344 210" className="idv-path" />
          <path d="M238 188 L 196 146 M282 188 L 324 146 M238 232 L 196 274 M282 232 L 324 274" className="idv-path is-faint" />
          {[
            [260, 126], [260, 294], [176, 210], [344, 210],
            [196, 146], [324, 146], [196, 274], [324, 274],
          ].map(([x, y], index) => (
            <circle key={index} cx={x} cy={y} r={index % 3 === 0 ? 5 : 3.5} className="idv-node" />
          ))}
          <text x="260" y="214" className="idv-core-label" textAnchor="middle">LIVE</text>
          <text x="260" y="352" className="idv-core-label" textAnchor="middle">ECOSYSTEM</text>
        </g>
      )}
    </svg>
  )
}

export function FromIdeaToIntelligence() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const stage = stages[active]

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => {
      setActive(current => {
        if (current >= stages.length - 1) {
          setPlaying(false)
          return current
        }
        return current + 1
      })
    }, 3600)
    return () => window.clearTimeout(timer)
  }, [active, playing])

  const select = (index: number) => {
    setActive(index)
    setPlaying(false)
  }

  return (
    <section className="idea-experience section-pad" aria-labelledby="idea-title">
      <div className="section-kicker">
        <span>FROM IDEA TO INTELLIGENCE</span>
        <span>SIX CONNECTED STAGES · ONE CONTINUOUS NARRATIVE</span>
      </div>

      <div className="idea-head">
        <h2 id="idea-title">
          A thought becomes
          <br />
          <em>a working system.</em>
        </h2>
        <div>
          <p>
            Not a hand-off between silos, but one path: understand the problem, give it structure,
            design the boundaries, build the product, prove it works and keep it useful.
          </p>
          <button
            type="button"
            className="idea-play"
            onClick={() => setPlaying(current => !current)}
            aria-pressed={playing}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause walkthrough' : 'Play walkthrough'}
          </button>
        </div>
      </div>

      <div className="idea-progress" aria-hidden="true">
        <span style={{ width: `${((active + 1) / stages.length) * 100}%` }} />
      </div>

      <nav className="idea-stages" aria-label="Idea to intelligence stages">
        {stages.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={index === active ? 'is-active' : index < active ? 'is-past' : undefined}
            aria-current={index === active ? 'step' : undefined}
            onClick={() => select(index)}
          >
            <span>{index < active ? <Check size={12} /> : item.number}</span>
            <b>{item.title}</b>
            <small>{item.subtitle}</small>
          </button>
        ))}
      </nav>

      <div className="idea-panel" key={stage.id} aria-live="polite">
        <div className="idea-copy">
          <span className="eyebrow">STAGE {stage.number} / {stage.title.toUpperCase()}</span>
          <h3>{stage.subtitle}</h3>
          <p>{stage.copy}</p>

          <div className="idea-detail">
            <div>
              <span className="idea-label">IN THIS STAGE</span>
              <ul>
                {stage.activities.map(activity => <li key={activity}>{activity}</li>)}
              </ul>
            </div>
            <div>
              <span className="idea-label">USEFUL OUTPUT</span>
              <p>{stage.deliverable}</p>
            </div>
          </div>

          <div className="idea-controls">
            <button type="button" onClick={() => select(Math.max(0, active - 1))} disabled={active === 0}>
              <ArrowLeft size={15} /> Previous
            </button>
            <button type="button" onClick={() => select(Math.min(stages.length - 1, active + 1))} disabled={active === stages.length - 1}>
              Next stage <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="idea-art" aria-hidden="true">
          <StageVisual stage={stage.id} />
          <span className="idea-art-label">FIG. {stage.number} — {stage.title.toUpperCase()}</span>
          <span className="idea-art-coordinate">AETHERON / SYSTEM {stage.number}</span>
        </div>
      </div>

      <div className="idea-foot">
        <p>
          Each engagement adapts the depth and sequence to the work. These are process stages, not a
          promise of a fixed timeline or outcome.
        </p>
        <div>
          <Link to="/studio" className="text-link">Shape your brief <ArrowRight size={14} /></Link>
          <Link to="/contact" className="text-link">Talk to Aetheron <Sparkles size={14} /></Link>
        </div>
      </div>
    </section>
  )
}
