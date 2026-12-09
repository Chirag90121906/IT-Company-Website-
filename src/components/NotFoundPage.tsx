import { useMemo, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react'

const destinations = [
  { to: '/', title: 'Home', keywords: 'home start aetheron landing' },
  { to: '/work', title: 'Selected concepts', keywords: 'work projects case studies portfolio gallery' },
  { to: '/services', title: 'Services', keywords: 'services capabilities software ai cloud design data security' },
  { to: '/technology', title: 'Technology', keywords: 'technology stack tools frontend backend database cloud' },
  { to: '/lab', title: 'Innovation Lab', keywords: 'lab innovation simulations ai automation data' },
  { to: '/estimate', title: 'Project estimator', keywords: 'estimate budget pricing range project' },
  { to: '/radar', title: 'Technology Radar', keywords: 'radar signals editorial trends' },
  { to: '/process', title: 'Process', keywords: 'process stages discovery delivery' },
  { to: '/industries', title: 'Industries', keywords: 'industries finance healthcare education retail' },
  { to: '/about', title: 'About', keywords: 'about company mission values team culture' },
  { to: '/blog', title: 'Journal', keywords: 'blog journal articles ideas reading' },
  { to: '/careers', title: 'Careers', keywords: 'careers jobs roles hiring team' },
  { to: '/book', title: 'Book a call', keywords: 'book call meeting discovery booking' },
  { to: '/contact', title: 'Contact', keywords: 'contact email enquiry question start project' },
  { to: '/portal', title: 'Client portal', keywords: 'portal client login workspace' },
]

export function NotFoundPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return []
    return destinations
      .filter(item => `${item.title} ${item.keywords}`.toLowerCase().includes(term))
      .slice(0, 5)
  }, [query])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (matches[0]) navigate(matches[0].to)
  }

  return (
    <section
      className="notfound section-pad"
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return
        const rect = event.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((event.clientX - rect.left) / rect.width - 0.5) * 14,
          y: ((event.clientY - rect.top) / rect.height - 0.5) * 14,
        })
      }}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="notfound-grid" aria-hidden="true" />

      <div
        className="notfound-visual"
        style={{ '--nf-x': `${tilt.x}deg`, '--nf-y': `${tilt.y}deg` } as CSSProperties}
        aria-hidden="true"
      >
        <span className="nf-ring nf-ring-a" />
        <span className="nf-ring nf-ring-b" />
        <span className="nf-ring nf-ring-c" />
        <span className="nf-orb nf-orb-a" />
        <span className="nf-orb nf-orb-b" />
        <span className="nf-core">404</span>
        <span className="nf-coordinate">SIGNAL / LOST<br />COORD / ----</span>
      </div>

      <div className="notfound-copy">
        <span className="eyebrow">ERROR 404 / ROUTE NOT FOUND</span>
        <h1>A path not <em>found.</em></h1>
        <p>
          The address may be incomplete, or this page has moved. Search the site or take a shortcut
          back into orbit.
        </p>

        <form className="notfound-search" role="search" onSubmit={submit}>
          <Search size={17} aria-hidden="true" />
          <label className="sr-only" htmlFor="nf-search">Search Aetheron pages</label>
          <input
            id="nf-search"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Search pages — services, careers, journal…"
            autoComplete="off"
          />
          <button type="submit">Search</button>
        </form>

        {query.trim() ? (
          matches.length ? (
            <ul className="notfound-results">
              {matches.map(item => (
                <li key={item.to}>
                  <Link to={item.to}>
                    {item.title}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="notfound-empty" role="status">
              No page matches “{query.trim()}”. Try “services”, “careers”, or “contact”.
            </p>
          )
        ) : null}

        <nav className="notfound-links" aria-label="Popular pages">
          <Link to="/">Home <ArrowUpRight size={14} aria-hidden="true" /></Link>
          <Link to="/services">Services <ArrowUpRight size={14} aria-hidden="true" /></Link>
          <Link to="/work">Work <ArrowUpRight size={14} aria-hidden="true" /></Link>
          <Link to="/contact">Contact <ArrowUpRight size={14} aria-hidden="true" /></Link>
        </nav>

        <button type="button" className="text-link notfound-back" onClick={() => navigate(-1)}>
          <ArrowLeft size={15} aria-hidden="true" /> Go back
        </button>
      </div>
    </section>
  )
}
