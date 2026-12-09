import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Cloud,
  Database,
  Monitor,
  Route,
  Server,
  ShieldCheck,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { prefersReducedMotion } from '../lib/motion'

type Layer = {
  id: string
  label: string
  icon: LucideIcon
  role: string
  summary: string
  responsibilities: string[]
  tools: string[]
  guardrail: string
}

const layers: Layer[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: Monitor,
    role: 'The interface people use',
    summary:
      'Renders the experience, manages interaction state and asks the API for only what the current view needs.',
    responsibilities: ['Accessible, responsive interface', 'Fast client-side feedback', 'Loading, empty and error states'],
    tools: ['React', 'Next.js', 'TypeScript'],
    guardrail: 'Client checks improve usability; they never replace server-side authorization.',
  },
  {
    id: 'api',
    label: 'API',
    icon: Route,
    role: 'The contract between client and services',
    summary:
      'Defines stable request and response shapes, authenticates the caller and rejects malformed input before business logic runs.',
    responsibilities: ['Versioned, documented endpoints', 'Authentication and rate limiting', 'Payload validation and error contracts'],
    tools: ['REST', 'GraphQL', 'OpenAPI'],
    guardrail: 'Every request is untrusted until the server has authenticated and validated it.',
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Server,
    role: 'Business rules and orchestration',
    summary:
      'Applies domain rules, coordinates services and enforces authorization close to the data it protects.',
    responsibilities: ['Domain logic and workflows', 'Authorization and ownership checks', 'Integration with other services'],
    tools: ['Node.js', 'Python', 'Java'],
    guardrail: 'Secrets stay server-side; the browser receives only what the current user may see.',
  },
  {
    id: 'database',
    label: 'Database',
    icon: Database,
    role: 'The durable source of truth',
    summary:
      'Stores records with explicit schemas, least-privilege access and migrations that can be reviewed and reversed.',
    responsibilities: ['Schema and data integrity', 'Scoped, parameterised queries', 'Backups and recovery paths'],
    tools: ['PostgreSQL', 'Redis', 'Object storage'],
    guardrail: 'Ownership is checked on every read and write — never trusted from the client.',
  },
  {
    id: 'cloud',
    label: 'Cloud',
    icon: Cloud,
    role: 'Runtime, delivery and operations',
    summary:
      'Hosts the system, terminates TLS, runs deployments and provides the logs, metrics and backups a team can act on.',
    responsibilities: ['Managed runtime and networking', 'Repeatable deployments', 'Observability and cost visibility'],
    tools: ['AWS', 'Azure', 'Google Cloud', 'Terraform'],
    guardrail: 'Least-privilege identities, encrypted secrets and tested recovery are part of the design.',
  },
]

const STEP_MS = 700

export function ArchitectureExplorer() {
  const [selected, setSelected] = useState(0)
  const [trace, setTrace] = useState<number | null>(null)
  const active = layers[selected]

  useEffect(() => {
    if (trace === null) return
    if (trace >= layers.length - 1) {
      const done = window.setTimeout(() => setTrace(null), 900)
      return () => window.clearTimeout(done)
    }
    const next = window.setTimeout(() => {
      setTrace(current => (current === null ? null : current + 1))
      setSelected(trace + 1)
    }, STEP_MS)
    return () => window.clearTimeout(next)
  }, [trace])

  const startTrace = () => {
    setSelected(0)
    setTrace(prefersReducedMotion() ? null : 0)
  }

  return (
    <section className="architecture-explorer section-pad" aria-labelledby="arch-title">
      <div className="section-kicker">
        <span>REFERENCE ARCHITECTURE</span>
        <span>AN ILLUSTRATIVE SYSTEM VIEW</span>
      </div>

      <div className="arch-head">
        <h2 id="arch-title">
          One request.
          <br />
          <em>Five clear layers.</em>
        </h2>
        <div>
          <p>
            Follow a typical request from the interface to the data it depends on. Each layer carries
            a distinct responsibility — and a distinct boundary.
          </p>
          <button type="button" className="arch-trace" onClick={startTrace}>
            Trace a request <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="arch-stage">
        <ol className="arch-layers" aria-label="Architecture layers">
          {layers.map((layer, index) => {
            const Icon = layer.icon
            const running = trace === index
            const passed = trace !== null && index < trace
            return (
              <li key={layer.id}>
                <button
                  type="button"
                  className={`arch-layer${selected === index ? ' is-selected' : ''}${running ? ' is-running' : ''}${passed ? ' is-passed' : ''}`}
                  aria-pressed={selected === index}
                  onClick={() => {
                    setSelected(index)
                    setTrace(null)
                  }}
                >
                  <span className="arch-step">{String(index + 1).padStart(2, '0')}</span>
                  <span className="arch-icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span className="arch-label">
                    <b>{layer.label}</b>
                    <small>{layer.role}</small>
                  </span>
                  <ArrowRight className="arch-caret" size={15} aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ol>

        <div className="arch-detail" key={active.id} aria-live="polite">
          <span className="eyebrow">
            LAYER {String(selected + 1).padStart(2, '0')} / {active.label.toUpperCase()}
          </span>
          <h3>{active.role}</h3>
          <p>{active.summary}</p>

          <div className="arch-detail-grid">
            <div>
              <span className="arch-mini">RESPONSIBILITIES</span>
              <ul>
                {active.responsibilities.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="arch-mini">TYPICAL TOOLS</span>
              <div className="arch-tags">
                {active.tools.map(tool => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          </div>

          <p className="arch-guardrail">
            <ShieldCheck size={15} aria-hidden="true" /> {active.guardrail}
          </p>
        </div>
      </div>

      <div className="arch-foot">
        <p>Reference architecture for discussion. This is not a description of the live system behind this website.</p>
        <Link to="/lab">
          More engineering demos in the Innovation Lab <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
