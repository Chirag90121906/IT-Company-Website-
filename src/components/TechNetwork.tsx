import { useId, useState } from 'react'
import type { CSSProperties } from 'react'
import { BarChart3, Brain, Cloud, Code2, ShieldCheck, Smartphone } from 'lucide-react'
import { RollingNumber } from './RollingNumber'

const nodes = [
  {
    id: 'ai',
    label: 'AI & Machine Learning',
    short: 'AI & ML',
    icon: Brain,
    x: 50,
    y: 7,
    copy: 'Applied intelligence, evaluation and human oversight designed around a real decision or workflow.',
  },
  {
    id: 'cloud',
    label: 'Cloud Computing',
    short: 'Cloud',
    icon: Cloud,
    x: 93,
    y: 34,
    copy: 'Resilient platforms and delivery pipelines chosen for fit, cost clarity and long-term operability.',
  },
  {
    id: 'data',
    label: 'Data Analytics',
    short: 'Data',
    icon: BarChart3,
    x: 82,
    y: 84,
    copy: 'Trusted data foundations, accessible reporting and analytics that turn evidence into direction.',
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    short: 'Security',
    icon: ShieldCheck,
    x: 50,
    y: 95,
    copy: 'Security treated as a team practice: threat awareness, safe defaults and proportionate controls.',
  },
  {
    id: 'web',
    label: 'Web Development',
    short: 'Web',
    icon: Code2,
    x: 17,
    y: 84,
    copy: 'Fast, accessible web products with maintainable architecture and a clear path to evolve.',
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    short: 'Mobile',
    icon: Smartphone,
    x: 7,
    y: 34,
    copy: 'Human mobile experiences for the moments that matter, built to perform on real devices.',
  },
]

const particles = [
  [8, 18, 0.7], [18, 66, 0.5], [27, 32, 0.8], [36, 12, 0.6], [44, 76, 0.5],
  [58, 22, 0.7], [66, 58, 0.5], [74, 14, 0.8], [82, 72, 0.6], [91, 28, 0.5],
  [12, 90, 0.6], [94, 52, 0.7], [30, 48, 0.4], [61, 88, 0.5], [86, 40, 0.6],
] as const

export function TechNetwork() {
  const [activeId, setActiveId] = useState(nodes[0].id)
  const active = nodes.find(node => node.id === activeId) ?? nodes[0]
  const gridId = useId()

  return (
    <section className="tech-network section-pad" data-spotlight aria-labelledby="tech-network-title">
      <div className="section-particles" aria-hidden="true">
        {particles.map(([left, top, scale], index) => (
          <span key={index} style={{ '--px': `${left}%`, '--py': `${top}%`, '--ps': scale, '--pd': `${index * 0.7}s` } as CSSProperties} />
        ))}
      </div>

      <div className="section-kicker">
        <span>CONNECTED DISCIPLINES</span>
        <span>ILLUSTRATIVE TECHNOLOGY ECOSYSTEM</span>
      </div>

      <div className="tech-network-head">
        <h2 id="tech-network-title" data-cine="mask">
          One network.
          <br />
          <em>Many disciplines.</em>
        </h2>
        <p>
          A demonstration view of how capabilities connect. Choose a node to see how that discipline
          supports the others.
        </p>
      </div>

      <div className="tech-network-stage">
        <div className="tech-network-visual">
          <svg className="tech-network-lines" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id={`${gridId}-glow`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.14" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="50" cy="50" r="44" fill={`url(#${gridId}-glow)`} />
            <circle className="network-orbit" cx="50" cy="50" r="30" />
            <circle className="network-orbit is-outer" cx="50" cy="50" r="41" />
            {nodes.map(node => (
              <line
                key={node.id}
                className={`network-line${node.id === activeId ? ' is-active' : ''}`}
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
              />
            ))}
          </svg>

          <div className="tech-network-core" aria-hidden="true">
            <span className="tech-network-core-mark">✳</span>
            <b>AETHERON</b>
            <small>CAPABILITY NETWORK</small>
          </div>

          {nodes.map(node => {
            const Icon = node.icon
            return (
              <button
                key={node.id}
                type="button"
                className={`tech-node${node.id === activeId ? ' is-active' : ''}`}
                style={{ '--nx': `${node.x}%`, '--ny': `${node.y}%` } as CSSProperties}
                aria-pressed={node.id === activeId}
                aria-label={`${node.label}. Show details.`}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{node.short}</span>
              </button>
            )
          })}
        </div>

        <div className="tech-network-panel" aria-live="polite">
          <span className="eyebrow">SELECTED DISCIPLINE / {active.short.toUpperCase()}</span>
          <h3 key={active.id}>{active.label}</h3>
          <p key={`${active.id}-copy`}>{active.copy}</p>
          <ul className="tech-network-links">
            {nodes
              .filter(node => node.id !== active.id)
              .slice(0, 3)
              .map(node => (
                <li key={node.id}>
                  <span aria-hidden="true">✳</span> Connected to {node.label.toLowerCase()}
                </li>
              ))}
          </ul>
          <p className="tech-network-note">Illustrative ecosystem only — a demonstration of connected capabilities.</p>
        </div>
      </div>

      <div className="tech-network-stats">
        <RollingNumber value={38} label="Countries served" note="Illustrative figure" />
        <RollingNumber value={480} suffix="+" label="Projects delivered" note="Illustrative figure" />
        <RollingNumber value={120} suffix="+" label="Clients & partners" note="Illustrative figure" />
      </div>

      <div className="tech-orbit-band" aria-hidden="true">
        <div className="tech-orbit-ring">
          {['AI', 'CLOUD', 'DATA', 'SECURITY', 'WEB', 'MOBILE'].map((label, index) => (
            <span key={label} style={{ '--i': index } as CSSProperties}>
              {label}
            </span>
          ))}
          <b>✳</b>
        </div>
      </div>
    </section>
  )
}
