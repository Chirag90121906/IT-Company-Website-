import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { articles, projects, roles, services } from '../data/siteContent'

type SearchEntry = { label: string; to: string; group: string; note: string }

const searchIndex: SearchEntry[] = [
  ...services.map((service) => ({
    label: service.title,
    to: `/services/${service.slug}`,
    group: 'Capabilities',
    note: service.short,
  })),
  ...projects.map((project) => ({
    label: project.name,
    to: `/work/${project.slug}`,
    group: 'Concept work',
    note: `${project.industry} · ${project.title}`,
  })),
  ...articles.map((article) => ({
    label: article.title,
    to: `/blog/${article.slug}`,
    group: 'Journal',
    note: `${article.category} · ${article.minutes}`,
  })),
  ...roles.map((role) => ({
    label: role.title,
    to: `/careers/${role.slug}`,
    group: 'Sample roles',
    note: `${role.team} · ${role.location}`,
  })),
  { label: 'About Aetheron', to: '/about', group: 'Company', note: 'Story, mission, values and culture.' },
  { label: 'Our process', to: '/process', group: 'Company', note: 'Seven stages from first question to launch.' },
  { label: 'Global presence', to: '/about#global-presence', group: 'Company', note: 'Nine regions, demonstration locations and delivery.' },
  { label: 'Industries', to: '/industries', group: 'Company', note: 'Eight industry contexts and the work around them.' },
  { label: 'Technology stack', to: '/technology', group: 'Company', note: 'Nine disciplines and the tools considered for the problem at hand.' },
  { label: 'Mission Control', to: '/mission-control', group: 'Company', note: 'A connected map of nine domains and their capabilities.' },
  { label: 'Command Center', to: '/command', group: 'Company', note: 'A filterable catalogue of capabilities, disciplines, concepts and experiments.' },
  { label: 'AI Opportunity Mapper', to: '/opportunity', group: 'Company', note: 'Map challenges and outcomes to opportunities, capabilities and a starting roadmap.' },
  { label: 'Solution Studio', to: '/studio', group: 'Company', note: 'Configure a six-step project brief and suggested architecture.' },
  { label: 'Experiences', to: '/experiences', group: 'Company', note: 'A six-stage product journey, digital fingerprint and technology decision lab.' },
  { label: 'Innovation Lab', to: '/lab', group: 'Company', note: 'Interactive AI, data, automation, architecture and cyber-safety demonstrations.' },
  { label: 'Cybersecurity lab', to: '/lab#cyber-lab', group: 'Company', note: 'Safe phishing, password and awareness exercises.' },
  { label: 'Technology decisions', to: '/experiences#decisions', group: 'Company', note: 'Neutral comparison of React, Angular, cloud, database and architecture choices.' },
  { label: 'Project estimator', to: '/estimate', group: 'Company', note: 'An indicative range from transparent planning rules.' },
  { label: 'Digital maturity assessment', to: '/maturity', group: 'Company', note: 'A 21-question scorecard across seven capability areas.' },
  { label: 'Product roadmap generator', to: '/roadmap', group: 'Company', note: 'A structured roadmap from a product idea.' },
  { label: 'Automation playground', to: '/automation', group: 'Company', note: 'Draggable workflow nodes and sample execution.' },
  { label: 'Proposal generator', to: '/proposal', group: 'Company', note: 'A reviewable proposal draft with copy and download.' },
  { label: 'Client tools', to: '/tools', group: 'Company', note: 'Ten calculators and assessments for planning and product decisions.' },
  { label: 'Technology Radar', to: '/radar', group: 'Company', note: 'Editorial signals across AI, cloud, data, security and automation.' },
  { label: 'Book a discovery call', to: '/book', group: 'Company', note: 'Request a 30-minute introductory conversation.' },
  { label: 'Client portal', to: '/portal', group: 'Company', note: 'Secure project status, milestones and documents.' },
  { label: 'Contact us', to: '/contact', group: 'Company', note: 'Start a conversation about your next move.' },
]

const categories = ['All', 'Capabilities', 'Concept work', 'Journal', 'Sample roles', 'Company'] as const
type Category = (typeof categories)[number]

function matches(entry: SearchEntry, needle: string) {
  return `${entry.label} ${entry.note} ${entry.group}`.toLowerCase().includes(needle)
}

function Highlight({ text, needle }: { text: string; needle: string }) {
  const term = needle.trim()
  if (!term) return <>{text}</>
  const at = text.toLowerCase().indexOf(term.toLowerCase())
  if (at < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + term.length)}</mark>
      {text.slice(at + term.length)}
    </>
  )
}

type SearchOverlayProps = { open: boolean; onClose: () => void }

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category>('All')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    setQuery('')
    setCategory('All')
    setCursor(0)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 90)
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', escape)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', escape)
    }
  }, [open, onClose])

  const needle = query.trim().toLowerCase()

  const filtered = useMemo(
    () =>
      searchIndex.filter(
        (entry) => (category === 'All' || entry.group === category) && (!needle || matches(entry, needle)),
      ),
    [needle, category],
  )

  const results = useMemo(() => filtered.slice(0, needle ? 18 : 12), [filtered, needle])

  const grouped = useMemo(() => {
    const order = [...new Set(results.map((entry) => entry.group))]
    return order.map((label) => ({ label, entries: results.filter((entry) => entry.group === label) }))
  }, [results])

  const counts = useMemo(
    () =>
      categories.map(
        (name) =>
          [
            name,
            searchIndex.filter(
              (entry) => (name === 'All' || entry.group === name) && (!needle || matches(entry, needle)),
            ).length,
          ] as const,
      ),
    [needle],
  )

  useEffect(() => {
    setCursor(0)
  }, [query, category])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!results.length) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setCursor((current) => (current + 1) % results.length)
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setCursor((current) => (current - 1 + results.length) % results.length)
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const entry = results[cursor]
      if (entry) {
        navigate(entry.to)
        onClose()
      }
    }
  }

  return (
    <div className={`so${open ? ' is-open' : ''}`} aria-hidden={!open}>
      <div className="so-scrim" onClick={onClose} />
      <div
        className="so-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Search Aetheron"
        onKeyDown={handleKeyDown}
      >
        <div className="so-head">
          <span className="so-eyebrow">SEARCH / AETHERON</span>
          <button className="so-close" type="button" onClick={onClose} aria-label="Close search">
            <X size={18} />
          </button>
        </div>
        <div className="so-field">
          <Search size={22} aria-hidden="true" />
          <span className="sr-only">Search the Aetheron site</span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search capabilities, work, articles, roles…"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button
              className="so-clear"
              type="button"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
            >
              Clear
            </button>
          )}
        </div>
        <div className="so-filters" role="group" aria-label="Filter results by website section">
          {counts.map(([name, count]) => (
            <button
              key={name}
              type="button"
              className={category === name ? 'is-active' : ''}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name} <span>{count}</span>
            </button>
          ))}
        </div>
        <div className="so-meta">
          <span>
            {needle
              ? `${filtered.length} result${filtered.length === 1 ? '' : 's'} for “${query.trim()}”`
              : category === 'All'
                ? 'Featured destinations'
                : category}
          </span>
          <span className="so-keys">↑ ↓ TO NAVIGATE · ENTER TO OPEN · ESC TO CLOSE</span>
        </div>
        <div className="so-body">
          {grouped.map(({ label, entries }) => (
            <section className="so-block" key={label}>
              <h3 className="so-block-title">
                {label} <span>{entries.length}</span>
              </h3>
              <ul className="so-grid">
                {entries.map((entry) => {
                  const index = results.indexOf(entry)
                  return (
                    <li key={`${entry.to}-${entry.label}`}>
                      <Link
                        className={index === cursor ? 'is-active' : ''}
                        to={entry.to}
                        onMouseEnter={() => setCursor(index)}
                        onClick={onClose}
                      >
                        <b>
                          <Highlight text={entry.label} needle={query} />
                        </b>
                        <small>
                          <Highlight text={entry.note} needle={query} />
                        </small>
                        <span className="so-go">
                          Open <ArrowUpRight size={13} />
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
          {!results.length && (
            <p className="so-empty">
              No pages match “{query.trim()}”. Try “AI”, “cloud”, “design”, or “careers”.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
