import { useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Globe2,
  Landmark,
  Search,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { industries, journey, projects, services } from '../data/siteContent'
import { stackCategories } from '../data/stack'

type Domain = {
  id: string
  label: string
  short: string
  icon: LucideIcon
  blurb: string
  services: string[]
  tools: string[]
  concept: string
  experiment: string
}

const domains: Domain[] = [
  {
    id: 'ai',
    label: 'AI & Intelligence',
    short: 'AI',
    icon: BrainCircuit,
    blurb:
      'Applied intelligence sits next to the decision it supports — with evaluation, permissions and a human review path designed in.',
    services: ['artificial-intelligence', 'generative-ai'],
    tools: ['Python', 'OpenAI API', 'Evaluation harness', 'Retrieval', 'Human review'],
    concept: 'northstar-care',
    experiment: 'Neural network explorer',
  },
  {
    id: 'fintech',
    label: 'FinTech',
    short: 'FinTech',
    icon: Landmark,
    blurb:
      'Money movement needs explicit states, reconciliation and evidence. Controls are part of the product, not a separate layer.',
    services: ['fintech-solutions', 'cybersecurity'],
    tools: ['Payments APIs', 'Ledger patterns', 'PostgreSQL', 'Idempotency', 'Audit events'],
    concept: 'forma-finance',
    experiment: 'Payment authorisation simulator',
  },
  {
    id: 'cloud',
    label: 'Cloud & Platform',
    short: 'Cloud',
    icon: Cloud,
    blurb:
      'Platform choices should make failure visible and recovery boring. Capacity, cost and ownership are agreed before migration.',
    services: ['cloud-devops', 'cybersecurity'],
    tools: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform'],
    concept: 'relay-works',
    experiment: 'Request architecture',
  },
  {
    id: 'software',
    label: 'Software & Product',
    short: 'Software',
    icon: Code2,
    blurb:
      'Interfaces and services shaped around real tasks, with contracts and state that stay understandable as the product grows.',
    services: ['custom-software', 'web-development', 'mobile-apps', 'ui-ux-design'],
    tools: ['React', 'Next.js', 'TypeScript', 'Node.js', 'React Native'],
    concept: 'morrow-learning',
    experiment: 'Request architecture',
  },
  {
    id: 'data',
    label: 'Data & Insight',
    short: 'Data',
    icon: BarChart3,
    blurb:
      'A useful data product starts with a decision. Definitions, freshness and provenance are visible where the number is used.',
    services: ['data-analytics'],
    tools: ['Python', 'SQL', 'PostgreSQL', 'dbt', 'Power BI'],
    concept: 'terra-atlas',
    experiment: 'Signal dashboard',
  },
  {
    id: 'automation',
    label: 'Automation',
    short: 'Automation',
    icon: Workflow,
    blurb:
      'Deterministic rules handle the repeatable path; people keep the judgement calls. Every handoff leaves a trace.',
    services: ['digital-transformation', 'artificial-intelligence'],
    tools: ['Node.js', 'Queues', 'Webhooks', 'Rules engine', 'Audit trail'],
    concept: 'relay-works',
    experiment: 'Workflow runner',
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    short: 'ML',
    icon: Cpu,
    blurb:
      'Models are only useful when the data, evaluation and operating path around them are honest. Start with one decision, not a platform.',
    services: ['artificial-intelligence', 'data-analytics'],
    tools: ['Python', 'scikit-learn', 'MLOps', 'Evaluation', 'Feature stores'],
    concept: 'northstar-care',
    experiment: 'Neural network explorer',
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    short: 'Security',
    icon: ShieldCheck,
    blurb:
      'Security is a team practice: clear ownership, safe defaults, proportionate controls and a tested path when something goes wrong.',
    services: ['cybersecurity', 'cloud-devops'],
    tools: ['Threat modelling', 'IAM', 'Dependency checks', 'Audit logs', 'Incident response'],
    concept: 'forma-finance',
    experiment: 'Payment authorisation simulator',
  },
  {
    id: 'transformation',
    label: 'Digital Transformation',
    short: 'Transformation',
    icon: Globe2,
    blurb:
      'A sequenced path from legacy constraints to a workable target state, with the operating model and people included in the plan.',
    services: ['digital-transformation', 'custom-software'],
    tools: ['Discovery', 'Roadmaps', 'Change management', 'Metrics', 'Governance'],
    concept: 'relay-works',
    experiment: 'Digital twin',
  },
]

const nodePositions: Record<string, [number, number]> = {
  ai: [50, 7],
  ml: [78, 16],
  fintech: [93, 38],
  cloud: [88, 68],
  software: [66, 90],
  data: [38, 92],
  automation: [14, 72],
  security: [7, 42],
  transformation: [22, 16],
}

const experiments = [
  { id: 'neural', label: 'Neural network explorer', tag: 'AI', note: 'A four-layer illustrative network. Inspect a node or run a signal through the model.' },
  { id: 'signal', label: 'Signal dashboard', tag: 'Data', note: 'A small sample dataset with a selectable metric and a visible time window.' },
  { id: 'workflow', label: 'Workflow runner', tag: 'Automation', note: 'A five-stage automation pattern with validation, enrichment and a human exception path.' },
  { id: 'request', label: 'Request architecture', tag: 'Engineering', note: 'Follow one request from browser to database and read what each layer is responsible for.' },
  { id: 'twin', label: 'Digital twin', tag: 'Digital twin', note: 'Adjust demand, automation and capacity to see how a modelled operation responds.' },
  { id: 'payments', label: 'Payment authorisation', tag: 'FinTech', note: 'Toggle risk checks and follow a simulated authorisation decision, step by step.' },
]

type Row = {
  id: string
  title: string
  note: string
  meta: string
  tags: string[]
  to: string
}

const groups = ['Capabilities', 'Disciplines', 'Concepts', 'Experiments'] as const
type Group = (typeof groups)[number]

const consoleData: Record<Group, Row[]> = {
  Capabilities: services.map((service) => ({
    id: service.slug,
    title: service.title,
    note: service.short,
    meta: service.tags.slice(0, 2).join(' · '),
    tags: service.tags,
    to: `/services/${service.slug}`,
  })),
  Disciplines: stackCategories.map((category) => ({
    id: category.id,
    title: category.name,
    note: category.summary,
    meta: category.useCases.join(' · '),
    tags: category.items.slice(0, 4).map((item) => item.name),
    to: '/technology',
  })),
  Concepts: projects.map((project) => ({
    id: project.slug,
    title: project.name,
    note: project.title,
    meta: `${project.industry} · fictional concept`,
    tags: project.stack.slice(0, 4),
    to: `/work/${project.slug}`,
  })),
  Experiments: experiments.map((experiment) => ({
    id: experiment.id,
    title: experiment.label,
    note: experiment.note,
    meta: `${experiment.tag} · browser simulation`,
    tags: ['Interactive', 'Illustrative'],
    to: '/lab',
  })),
}

const allRows = groups.flatMap((group) => consoleData[group].map((row) => ({ ...row, group })))

function Universe() {
  const [activeId, setActiveId] = useState(domains[0].id)
  const active = domains.find((domain) => domain.id === activeId) ?? domains[0]
  const activeServices = active.services
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service))
  const concept = projects.find((project) => project.slug === active.concept)
  const connectedIds = new Set(
    domains
      .filter(
        (domain) =>
          domain.id !== active.id &&
          domain.services.some((service) => active.services.includes(service)),
      )
      .map((domain) => domain.id),
  )

  return (
    <section className="universe section-pad" aria-labelledby="universe-title">
      <div className="section-kicker">
        <span>AETHERON MISSION CONTROL</span>
        <span>NINE CONNECTED DOMAINS · EXPLORE EACH ONE</span>
      </div>

      <div className="universe-head">
        <h2 id="universe-title">
          One ecosystem.
          <br />
          <em>Nine connected domains.</em>
        </h2>
        <p>
          A working map of how the disciplines meet. Select a domain to see the capabilities,
          tools, concept work and Lab experiment connected to it.
        </p>
      </div>

      <div className="universe-stage">
        <div className="universe-map">
          <svg className="universe-lines" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="universe-ring" cx="50" cy="50" r="43" />
            <circle className="universe-ring is-inner" cx="50" cy="50" r="26" />
            {domains.map((domain) => {
              const [x, y] = nodePositions[domain.id]
              return (
                <line
                  key={domain.id}
                  className={domain.id === activeId ? 'is-active' : undefined}
                  x1="50"
                  y1="50"
                  x2={x}
                  y2={y}
                />
              )
            })}
            {(() => {
              const [x, y] = nodePositions[activeId]
              return (
                <>
                  <circle className="universe-signal" r="1.15">
                    <animateMotion
                      dur="2.6s"
                      repeatCount="indefinite"
                      path={`M50,50 L${x},${y}`}
                    />
                  </circle>
                  <circle className="universe-target" cx={x} cy={y} r="3.4" />
                </>
              )
            })()}
          </svg>

          <div className="universe-core" aria-hidden="true">
            <span>✳</span>
            <b>AETHERON</b>
            <small>DIGITAL UNIVERSE</small>
          </div>

          {domains.map((domain) => {
            const [x, y] = nodePositions[domain.id]
            const Icon = domain.icon
            return (
              <button
                key={domain.id}
                type="button"
                className={`universe-node${domain.id === activeId ? ' is-active' : ''}${connectedIds.has(domain.id) ? ' is-linked' : ''}`}
                style={{ '--nx': `${x}%`, '--ny': `${y}%` } as CSSProperties}
                aria-pressed={domain.id === activeId}
                onClick={() => setActiveId(domain.id)}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{domain.label}</span>
              </button>
            )
          })}
        </div>

        <div className="universe-panel" key={active.id} aria-live="polite">
          <span className="eyebrow">DOMAIN / {active.short.toUpperCase()}</span>
          <h3>{active.label}</h3>
          <p>{active.blurb}</p>

          <div className="universe-block">
            <span className="universe-label">CONNECTED CAPABILITIES</span>
            <ul>
              {activeServices.map((service) => {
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

          <div className="universe-block">
            <span className="universe-label">TOOLS IN THIS DOMAIN</span>
            <div className="tag-list">
              {active.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>

          <div className="universe-links">
            {concept && (
              <Link to={`/work/${concept.slug}`}>
                Related concept: {concept.name} <ArrowRight size={14} />
              </Link>
            )}
            <Link to="/lab">
              Lab experiment: {active.experiment} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>

      <p className="universe-note">
        An illustrative map of capabilities, not a live system diagram. Every link opens real site
        content.
      </p>
    </section>
  )
}

function Console() {
  const [group, setGroup] = useState<Group>('Capabilities')
  const [query, setQuery] = useState('')
  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return consoleData[group]
    return allRows
      .filter((row) => `${row.title} ${row.note} ${row.meta} ${row.tags.join(' ')}`.toLowerCase().includes(needle))
      .map((row) => ({ ...row }))
  }, [group, query])
  const [selectedId, setSelectedId] = useState(consoleData.Capabilities[0].id)
  const selected = rows.find((row) => row.id === selectedId) ?? rows[0]

  const counts: Record<Group, number> = {
    Capabilities: services.length,
    Disciplines: stackCategories.length,
    Concepts: projects.length,
    Experiments: experiments.length,
  }

  return (
    <section className="command-console section-pad" aria-labelledby="console-title">
      <div className="section-kicker">
        <span>AETHERON COMMAND CENTER</span>
        <span>CATALOGUE VIEW · STATIC SITE DATA</span>
      </div>

      <div className="console-head">
        <h2 id="console-title">
          Explore the
          <br />
          <em>working catalogue.</em>
        </h2>
        <p>
          Services, disciplines, concepts and experiments in one place. These are catalogue totals
          from this site’s content — not live operating metrics.
        </p>
      </div>

      <div className="console-totals" aria-label="Catalogue totals">
        <div>
          <strong>{services.length}</strong>
          <span>capabilities</span>
        </div>
        <div>
          <strong>{stackCategories.length}</strong>
          <span>disciplines</span>
        </div>
        <div>
          <strong>{projects.length}</strong>
          <span>fictional concepts</span>
        </div>
        <div>
          <strong>{experiments.length}</strong>
          <span>lab simulations</span>
        </div>
        <div>
          <strong>{industries.length}</strong>
          <span>industry contexts</span>
        </div>
        <div>
          <strong>{String(journey.length).padStart(2, '0')}</strong>
          <span>journey stages</span>
        </div>
      </div>

      <div className="console-shell">
        <div className="console-side">
          <div className="console-tabs" role="tablist" aria-label="Catalogue groups">
            {groups.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={group === name}
                className={group === name ? 'is-active' : undefined}
                onClick={() => {
                  setGroup(name)
                  setSelectedId(consoleData[name][0].id)
                  setQuery('')
                }}
              >
                <span>{name}</span>
                <b>{counts[name]}</b>
              </button>
            ))}
          </div>
          <label className="console-search">
            <span className="sr-only">Filter catalogue</span>
            <Search size={15} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter by name or tool…"
            />
          </label>
          <p className="console-side-note">
            <span aria-hidden="true">✳</span> Select an entry to inspect it.
          </p>
        </div>

        <div className="console-main">
          <div className="console-list" role="group" aria-label={`${group} entries`}>
            {rows.map((row) => (
              <button
                key={`${group}-${row.id}`}
                type="button"
                className={selected?.id === row.id ? 'console-row is-active' : 'console-row'}
                aria-pressed={selected?.id === row.id}
                onClick={() => setSelectedId(row.id)}
              >
                <span>{row.title}</span>
                <small>{row.meta}</small>
              </button>
            ))}
            {!rows.length && <p className="console-empty">No entries match “{query.trim()}”.</p>}
          </div>

          {selected && (
            <div className="console-readout" aria-live="polite">
              <span className="eyebrow">INSPECT / {selected.meta.split(' · ')[0].toUpperCase()}</span>
              <h3>{selected.title}</h3>
              <p>{selected.note}</p>
              <div className="tag-list">
                {selected.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link className="text-link" to={selected.to}>
                Open entry <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function CommandCenter({ view = 'all' }: { view?: 'all' | 'universe' | 'catalogue' }) {
  return (
    <div className="command-page">
      {view !== 'catalogue' && <Universe />}
      {view !== 'universe' && <Console />}
      <section className="command-next section-pad">
        <div>
          <span className="eyebrow">NEXT / PUT THE MAP TO WORK</span>
          <h2>
            Turn a direction
            <br />
            into a <em>blueprint.</em>
          </h2>
        </div>
        <p>
          The Solution Studio uses the same catalogue to diagnose a challenge, suggest capabilities
          and assemble a frontend-to-cloud architecture you can discuss.
        </p>
        <Link className="button button-primary" to="/studio">
          Open the Solution Studio <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  )
}
