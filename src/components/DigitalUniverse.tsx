import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Brain, Cloud, Code2, Cpu, Database, Globe2, Lock, Network, Workflow } from 'lucide-react'
import { services } from '../data/siteContent'

type Node = {
  id: string
  label: string
  short: string
  icon: typeof Brain
  x: number
  y: number
  copy: string
  serviceSlugs: string[]
}

const nodes: Node[] = [
  { id: 'ai', label: 'Artificial Intelligence', short: 'AI', icon: Brain, x: 50, y: 7, copy: 'Applied intelligence with evaluation, guardrails and human oversight for real decisions.', serviceSlugs: ['artificial-intelligence', 'generative-ai'] },
  { id: 'genai', label: 'Generative AI', short: 'GenAI', icon: Cpu, x: 82, y: 18, copy: 'Knowledge assistants, retrieval systems and workflow copilots grounded in your data.', serviceSlugs: ['generative-ai'] },
  { id: 'software', label: 'Software Development', short: 'Software', icon: Code2, x: 94, y: 42, copy: 'Robust products and platforms shaped around users and operating realities.', serviceSlugs: ['custom-software', 'web-development'] },
  { id: 'cloud', label: 'Cloud Computing', short: 'Cloud', icon: Cloud, x: 84, y: 74, copy: 'Resilient platforms, delivery pipelines and operating practices teams can own.', serviceSlugs: ['cloud-devops'] },
  { id: 'data', label: 'Data Analytics', short: 'Data', icon: Database, x: 56, y: 92, copy: 'Trusted data foundations and decision tools that make information easier to use.', serviceSlugs: ['data-analytics'] },
  { id: 'security', label: 'Cybersecurity', short: 'Security', icon: Lock, x: 24, y: 78, copy: 'Security as a team practice: threat awareness, safe defaults and proportionate controls.', serviceSlugs: ['cybersecurity'] },
  { id: 'automation', label: 'Workflow Automation', short: 'Automation', icon: Workflow, x: 6, y: 58, copy: 'Removing repeatable work while keeping people in control of exceptions.', serviceSlugs: ['digital-transformation'] },
  { id: 'engineering', label: 'Product Engineering', short: 'Engineering', icon: Network, x: 10, y: 26, copy: 'From discovery to production, with architecture that can evolve after launch.', serviceSlugs: ['custom-software', 'mobile-apps'] },
  { id: 'transformation', label: 'Digital Transformation', short: 'Transform', icon: Globe2, x: 26, y: 12, copy: 'A sequenced path from legacy constraints to a workable target state.', serviceSlugs: ['digital-transformation', 'it-consulting'] },
]

const particles = [
  [9, 16, 0.7], [19, 64, 0.5], [28, 31, 0.8], [37, 11, 0.6], [45, 75, 0.5],
  [59, 21, 0.7], [67, 57, 0.5], [75, 13, 0.8], [83, 71, 0.6], [92, 27, 0.5],
] as const

export function DigitalUniverse() {
  const [activeId, setActiveId] = useState(nodes[0].id)
  const active = nodes.find((node) => node.id === activeId) ?? nodes[0]
  const relatedServices = active.serviceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service))

  return (
    <section className="tech-network section-pad digital-universe" data-spotlight aria-labelledby="digital-universe-title">
      <div className="section-particles" aria-hidden="true">
        {particles.map(([left, top, scale], index) => (
          <span key={index} style={{ '--px': `${left}%`, '--py': `${top}%`, '--ps': scale, '--pd': `${index * 0.7}s` } as React.CSSProperties} />
        ))}
      </div>

      <div className="section-kicker">
        <span>DIGITAL UNIVERSE</span>
        <span>NINE CONNECTED CAPABILITIES</span>
      </div>

      <div className="tech-network-head">
        <h2 id="digital-universe-title" data-cine="mask">
          One ecosystem.
          <br />
          <em>Nine disciplines.</em>
        </h2>
        <p>
          Explore how Aetheron capabilities connect. Select a node to see its role, related capabilities and the
          service pages where that work is described.
        </p>
      </div>

      <div className="tech-network-stage">
        <div className="tech-network-visual">
          <svg className="tech-network-lines" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="44" className="network-glow" />
            <circle className="network-orbit" cx="50" cy="50" r="30" />
            <circle className="network-orbit is-outer" cx="50" cy="50" r="41" />
            {nodes.map((node) => (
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

          {nodes.map((node) => {
            const Icon = node.icon
            return (
              <button
                key={node.id}
                type="button"
                className={`tech-node${node.id === activeId ? ' is-active' : ''}`}
                style={{ '--nx': `${node.x}%`, '--ny': `${node.y}%` } as React.CSSProperties}
                aria-pressed={node.id === activeId}
                aria-label={`${node.label}. Show details.`}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                onClick={() => setActiveId(node.id)}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{node.short}</span>
              </button>
            )
          })}
        </div>

        <div className="tech-network-panel" aria-live="polite">
          <span className="eyebrow">SELECTED DISCIPLINE / {active.short.toUpperCase()}</span>
          <h3 key={active.id}>{active.label}</h3>
          <p key={`${active.id}-copy`}>{active.copy}</p>
          <div className="digital-universe-services">
            <span className="eyebrow">RELATED SERVICES</span>
            <div className="tag-list">
              {relatedServices.map((service) => (
                <Link key={service.slug} to={`/services/${service.slug}`}>
                  {service.title} <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
          <ul className="tech-network-links">
            {nodes
              .filter((node) => node.id !== active.id)
              .slice(0, 4)
              .map((node) => (
                <li key={node.id}>
                  <span aria-hidden="true">✳</span> Connected to {node.label.toLowerCase()}
                </li>
              ))}
          </ul>
          <p className="tech-network-note">Illustrative ecosystem only — a demonstration of connected capabilities.</p>
        </div>
      </div>
    </section>
  )
}