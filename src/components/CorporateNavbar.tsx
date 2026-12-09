import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, Globe2, Search } from 'lucide-react'
import { Brand } from './Brand'
import { SearchOverlay } from './SearchOverlay'
import { NavigationDropdown } from './NavigationDropdown'
import { ThemeToggle } from './ThemeToggle'
import type { NavSection } from './NavigationDropdown'

const sections: NavSection[] = [
  {
    id: 'what-we-do',
    label: 'What We Do',
    items: [
      { label: 'Capabilities', to: '/services', description: 'Eleven connected disciplines, brought together around one problem.' },
      { label: 'Our process', to: '/process', description: 'Seven stages from the first question to ongoing improvement.' },
      { label: 'Technology ecosystem', to: '/technology', description: 'Tools chosen for fit, longevity and context.' },
      { label: 'Mission Control', to: '/mission-control', description: 'The digital universe and the working catalogue in one view.' },
      { label: 'AI Opportunity Mapper', to: '/opportunity', description: 'Map challenges and outcomes to opportunities and a starting roadmap.' },
      { label: 'Solution Studio', to: '/studio', description: 'Configure a project brief and generate a reference blueprint.' },
      { label: 'Experiences', to: '/experiences', description: 'The six-stage idea journey, digital fingerprint and decision lab.' },
      { label: 'Industries', to: '/industries', description: 'Eight industry contexts and the realities around them.' },
      { label: 'Innovation Lab', to: '/lab', description: 'Interactive AI, data, FinTech, automation, architecture and cyber-safety demonstrations.' },
      { label: 'Project estimator', to: '/estimate', description: 'Shape an indicative range before a discovery conversation.' },
      { label: 'Digital maturity assessment', to: '/maturity', description: 'A 21-question scorecard across seven digital capability areas.' },
      { label: 'Product roadmap generator', to: '/roadmap', description: 'Build a structured roadmap from a product idea.' },
      { label: 'Automation playground', to: '/automation', description: 'Build and run sample automation workflows.' },
      { label: 'Proposal generator', to: '/proposal', description: 'Draft a structured proposal outline for review.' },
      { label: 'Client tools', to: '/tools', description: 'Ten calculators and assessments for planning, technology and product decisions.' },
      { label: 'Book a call', to: '/book', description: 'Request a 30-minute discovery conversation.' },
    ],
  },
  {
    id: 'who-we-are',
    label: 'Who We Are',
    items: [
      { label: 'About Aetheron', to: '/about', description: 'Our story, mission, values and way of working.' },
      { label: 'Global presence', to: '/about#global-presence', description: 'Nine regions, demonstration locations and delivery.' },
      { label: 'How we work', to: '/process', description: 'Clear stages, shared decisions and steady momentum.' },
      { label: 'Selected concepts', to: '/work', description: 'Fictional demonstration projects and the ideas behind them.' },
      { label: 'Client portal', to: '/portal', description: 'Secure project status, milestones and documents for clients.' },
    ],
  },
  {
    id: 'insights',
    label: 'Insights',
    items: [
      { label: 'The Journal', to: '/blog', description: 'Original demonstration articles on technology and design.' },
      { label: 'Technology Radar', to: '/radar', description: 'Editorial signals across AI, cloud, data, security and automation.' },
      { label: 'Technology decisions', to: '/experiences#decisions', description: 'Neutral comparisons for five common technology choices.' },
      { label: 'Concept work', to: '/work', description: 'Illustrative products and the problems they explore.' },
      { label: 'Industries', to: '/industries', description: 'How context changes what good technology looks like.' },
    ],
  },
  {
    id: 'careers',
    label: 'Careers',
    items: [
      { label: 'Sample roles', to: '/careers', description: 'Example role profiles — not live vacancies.' },
      { label: 'Life at Aetheron', to: '/about', description: 'Curiosity, craft and room to keep learning.' },
      { label: 'Product designer', to: '/careers/product-designer', description: 'An example role profile for demonstration.' },
    ],
  },
  {
    id: 'newsroom',
    label: 'Newsroom',
    items: [
      { label: 'Journal notes', to: '/blog', description: 'Notes on decisions, disciplines and details.' },
      { label: 'Demonstration projects', to: '/work', description: 'A gallery of fictional concept work.' },
      { label: 'About the studio', to: '/about', description: 'The people and principles behind the work.' },
    ],
  },
  {
    id: 'investors',
    label: 'Investors',
    optional: true,
    items: [
      { label: 'Company overview', to: '/about', description: 'A demonstration company story in plain language.' },
      { label: 'Privacy notes', to: '/privacy', description: 'How this demonstration site handles information.' },
      { label: 'Terms of use', to: '/terms', description: 'Demonstration content and terms in plain language.' },
    ],
  },
]

const languages = [
  { code: 'EN', label: 'English', region: 'Global' },
  { code: 'DE', label: 'Deutsch', region: 'Europa' },
  { code: 'FR', label: 'Français', region: 'Europe' },
  { code: 'PT', label: 'Português', region: 'Brasil' },
  { code: 'ES', label: 'Español', region: 'Latinoamérica' },
  { code: 'JA', label: '日本語', region: '日本' },
]

function matchesRoute(pathname: string, to: string) {
  if (to.includes('#')) return false
  return pathname === to || pathname.startsWith(`${to}/`)
}

export function CorporateNavbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)
  const [language, setLanguage] = useState(languages[0])
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const searchButtonRef = useRef<HTMLButtonElement>(null)
  const languageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 14)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenSection(null)
    setLanguageOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMobileOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  useEffect(() => {
    if (!languageOpen) return
    const dismiss = (event: PointerEvent) => {
      if (languageRef.current && event.target instanceof Node && !languageRef.current.contains(event.target)) {
        setLanguageOpen(false)
      }
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setLanguageOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [languageOpen])

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target
      const typing = target instanceof HTMLElement && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if (typing) return
      if (event.key === '/' || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeSectionId =
    sections.find((section) => section.items.some((item) => matchesRoute(pathname, item.to)))?.id ?? null

  const closeSearch = useCallback(() => {
    setSearchOpen(false)
    window.requestAnimationFrame(() => searchButtonRef.current?.focus())
  }, [])

  const openSearchFromMenu = () => {
    setMobileOpen(false)
    setSearchOpen(true)
  }

  return (
    <>
      <header className={`cnav${scrolled ? ' is-scrolled' : ''}${mobileOpen ? ' is-open' : ''}`}>
        <div className="cnav-bar">
          <Brand />
          <nav className="cnav-primary" aria-label="Primary">
            <ul className="cnav-list">
              {sections.map((section) => (
                <NavigationDropdown
                  key={section.id}
                  section={section}
                  active={section.id === activeSectionId}
                />
              ))}
            </ul>
          </nav>
          <div className="cnav-tools">
            <button
              className="cnav-search-trigger"
              type="button"
              ref={searchButtonRef}
              onClick={() => setSearchOpen(true)}
              aria-label="Search Aetheron"
              aria-haspopup="dialog"
            >
              <Search size={17} aria-hidden="true" />
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <ThemeToggle />
            <div className="cnav-language" ref={languageRef}>
              <button
                className="cnav-icon cnav-language-trigger"
                type="button"
                aria-expanded={languageOpen}
                aria-haspopup="true"
                aria-label={`Language selector. Current language: ${language.label}`}
                onClick={() => setLanguageOpen((value) => !value)}
              >
                <Globe2 size={17} />
                <span className="cnav-language-code">{language.code}</span>
              </button>
              <div className={`cnav-language-panel${languageOpen ? ' is-open' : ''}`}>
                <span className="cnav-panel-label">LANGUAGE / REGION</span>
                {languages.map((option) => (
                  <button
                    className={option.code === language.code ? 'is-current' : ''}
                    type="button"
                    key={option.code}
                    aria-pressed={option.code === language.code}
                    onClick={() => {
                      setLanguage(option)
                      setLanguageOpen(false)
                    }}
                  >
                    <span>{option.label}</span>
                    <small>{option.region}</small>
                  </button>
                ))}
                <p className="cnav-panel-note">Illustrative selector — this demonstration site is written in English.</p>
              </div>
            </div>
            <Link className="cnav-contact" to="/contact">Contact Us</Link>
            <Link className="cnav-cta" to="/contact">Start a project <ArrowUpRight size={15} /></Link>
            <button
              className={`cnav-burger${mobileOpen ? ' is-open' : ''}`}
              type="button"
              ref={menuButtonRef}
              aria-expanded={mobileOpen}
              aria-controls="cnav-mobile"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="cnav-mobile" className={`cnav-mobile${mobileOpen ? ' is-open' : ''}`}>
        <div className="cnav-mobile-inner">
          <button className="cnav-mobile-search" type="button" onClick={openSearchFromMenu}>
            <Search size={16} aria-hidden="true" /> Search the site <span aria-hidden="true">/</span>
          </button>
          <nav className="cnav-mobile-nav" aria-label="Mobile primary">
            {sections.map((section) => {
              const expanded = openSection === section.id
              return (
                <div className={`cnav-mobile-section${expanded ? ' is-open' : ''}`} key={section.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`cnav-mobile-${section.id}`}
                    onClick={() => setOpenSection(expanded ? null : section.id)}
                  >
                    <span>{section.label}</span>
                    <ChevronDown size={18} />
                  </button>
                  <div className="cnav-mobile-sub" id={`cnav-mobile-${section.id}`}>
                    <div className="cnav-mobile-sub-inner">
                      <ul>
                        {section.items.map((item) => (
                          <li key={item.to}>
                            <Link to={item.to} onClick={() => setMobileOpen(false)}>
                              {item.label} <ArrowRight size={14} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>
          <div className="cnav-mobile-footer">
            <ThemeToggle withLabel />
            <Link className="cnav-mobile-contact" to="/contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
            <Link className="cnav-cta cnav-cta-wide" to="/contact" onClick={() => setMobileOpen(false)}>
              Start a project <ArrowUpRight size={15} />
            </Link>
            <span>Aetheron is a fictional demonstration brand. Global presence data is illustrative.</span>
          </div>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </>
  )
}
