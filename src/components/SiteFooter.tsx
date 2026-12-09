import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import { Brand } from './Brand'
import { legalLinks, socialLinks } from '../data/footerLinks'
import type { SocialIcon } from '../data/footerLinks'

const socialIcons: Record<SocialIcon, string> = {
  facebook:
    'M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.5-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.43-4.93 8.43-9.94Z',
  youtube:
    'M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 1.9 12c0 1.7.2 3.4.5 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.3-1.4.5-3.1.5-4.8s-.2-3.4-.5-4.8ZM10 15.2V8.8l5.2 3.2-5.2 3.2Z',
  x: 'M17.53 3h3.28l-7.17 8.2L22 21h-6.6l-4.62-6.03L5.5 21H2.22l7.67-8.77L2 3h6.77l4.17 5.51L17.53 3Zm-1.15 16.1h1.82L7.7 4.8H5.75l10.63 14.3Z',
  instagram:
    'M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.3 2.3.5.6.2 1 .5 1.5 1s.8.9 1 1.5c.2.4.4 1.1.5 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.9-.5 2.3-.2.6-.5 1-1 1.5s-.9.8-1.5 1c-.4.2-1.1.4-2.3.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.3-2.3-.5-.6-.2-1-.5-1.5-1s-.8-.9-1-1.5c-.2-.4-.4-1.1-.5-2.3-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.3-1.9.5-2.3.2-.6.5-1 1-1.5s.9-.8 1.5-1c.4-.2 1.1-.4 2.3-.5 1.3-.1 1.7-.1 4.9-.1Zm0 5.1a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0Z',
  linkedin:
    'M20.4 3H3.6A.6.6 0 0 0 3 3.6v16.8c0 .3.3.6.6.6h16.8c.3 0 .6-.3.6-.6V3.6c0-.3-.3-.6-.6-.6ZM8.3 18.3H5.7V9.7h2.6v8.6ZM7 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm11.3 9.8h-2.6v-4.5c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6H9.8V9.7h2.5v1.2h.1c.3-.7 1.2-1.4 2.5-1.4 2.7 0 3.2 1.8 3.2 4.1v4.7Z',
}

type CookiePreferences = {
  analytics: boolean
  preferences: boolean
}

const storageKey = 'aetheron-cookie-preferences'

function readPreferences(): CookiePreferences {
  try {
    const stored = window.localStorage.getItem(storageKey)
    if (!stored) return { analytics: false, preferences: false }
    const parsed = JSON.parse(stored) as Partial<CookiePreferences>
    return { analytics: parsed.analytics === true, preferences: parsed.preferences === true }
  } catch {
    return { analytics: false, preferences: false }
  }
}

export function SiteFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('')
  const [newsletterSending, setNewsletterSending] = useState(false)
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState<CookiePreferences>(readPreferences)
  const [draft, setDraft] = useState<CookiePreferences>(saved)
  const [consentOpen, setConsentOpen] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const closePanel = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  const openPanel = () => {
    setDraft(saved)
    setOpen(true)
  }

  const savePreferences = () => {
    setSaved(draft)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(draft))
    } catch {
      /* storage can be unavailable; preferences simply stay in memory */
    }
    closePanel()
  }

  const persistPreferences = useCallback((next: CookiePreferences) => {
    setSaved(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* storage can be unavailable; preferences simply stay in memory */
    }
  }, [])

  const acceptAllCookies = () => {
    persistPreferences({ analytics: true, preferences: true })
    setConsentOpen(false)
  }

  const rejectOptionalCookies = () => {
    persistPreferences({ analytics: false, preferences: false })
    setConsentOpen(false)
  }

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(storageKey)) setConsentOpen(true)
    } catch {
      setConsentOpen(true)
    }
    const stored = window.localStorage.getItem('aetheron-reduce-motion')
    const enabled = stored === 'true' || (stored === null && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    setReduceMotion(enabled)
    document.documentElement.toggleAttribute('data-reduce-motion', enabled)
  }, [])

  const toggleReduceMotion = () => {
    const next = !reduceMotion
    setReduceMotion(next)
    document.documentElement.toggleAttribute('data-reduce-motion', next)
    try {
      window.localStorage.setItem('aetheron-reduce-motion', String(next))
    } catch {
      /* ignore */
    }
  }

  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closePanel()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, closePanel])

  const trapFocus = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const focusables = event.currentTarget.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href]',
    )
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    }
  }

  return (
    <footer className="site-footer">
      <div className="footer-waves" aria-hidden="true">
        <svg viewBox="0 0 1200 320" preserveAspectRatio="none">
          <path d="M-40 150 C 180 70 360 230 600 150 S 1020 70 1240 150" />
          <path d="M-40 190 C 200 110 380 270 620 190 S 1040 110 1240 190" />
          <path d="M-40 230 C 220 150 400 310 640 230 S 1060 150 1240 230" />
        </svg>
      </div>
      <div className="site-footer-telemetry" aria-hidden="true">
        <span>PLATFORM / AETHERON-01</span>
        <i className="telemetry-rule" />
        <span>EDITION / DEMO 2026</span>
        <i className="telemetry-rule" />
        <span>ORIGIN / DISTRIBUTED</span>
        <i className="telemetry-rule telemetry-rule-wide" />
        <span>ENGINEERING WHAT&rsquo;S NEXT</span>
      </div>
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Brand />
          <span className="site-footer-tagline">Engineering what’s next</span>
          <form className="footer-newsletter" onSubmit={async (event) => {
            event.preventDefault()
            setNewsletterSending(true)
            setNewsletterStatus('')
            try {
              const response = await fetch('/api/newsletter', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: newsletterEmail, website: '' }),
              })
              if (response.ok) {
                setNewsletterStatus('Thanks. Your subscription was recorded when the backend is configured.')
                setNewsletterEmail('')
              } else if (response.status === 503 || response.status === 404) {
                setNewsletterStatus('Newsletter storage is not configured yet, so nothing was saved.')
              } else {
                setNewsletterStatus('Please enter a valid email address.')
              }
            } catch {
              setNewsletterStatus('The newsletter service could not be reached.')
            } finally {
              setNewsletterSending(false)
            }
          }}>
            <label className="sr-only" htmlFor="footer-newsletter-email">Email address</label>
            <input id="footer-newsletter-email" type="email" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} placeholder="Email for occasional notes" autoComplete="email" />
            <button type="submit" disabled={newsletterSending}>{newsletterSending ? 'Sending…' : 'Subscribe'}</button>
            {newsletterStatus && <small role="status">{newsletterStatus}</small>}
          </form>
        </div>

        <div className="site-footer-legal">
          <p className="site-footer-copy">© 2026 Aetheron. All Rights Reserved.</p>
          <nav className="site-footer-links" aria-label="Legal and policy links">
            {legalLinks.map(link => (
              <Link key={link.to} className="site-footer-link" to={link.to}>
                {link.label}
              </Link>
            ))}
            <button
              ref={triggerRef}
              type="button"
              className="site-footer-link"
              onClick={openPanel}
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              Customize Cookies
            </button>
            <button type="button" className="site-footer-link" onClick={toggleReduceMotion} aria-pressed={reduceMotion}>
              {reduceMotion ? 'Motion on' : 'Reduce motion'}
            </button>
          </nav>
        </div>

        <nav className="site-footer-social" aria-label="Aetheron on social media">
          {socialLinks.map(social => (
            <a
              key={social.icon}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.label} — placeholder profile`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fill="currentColor" d={socialIcons[social.icon]} />
              </svg>
            </a>
          ))}
        </nav>
      </div>

      <div className="site-footer-built">
        <span>Built with React, TypeScript, Vite, React Router, and Vercel.</span>
      </div>

      {consentOpen && (
        <div className="cookie-banner" role="dialog" aria-label="Cookie consent">
          <p>We use optional analytics and preference storage only after consent.</p>
          <div className="cookie-banner-actions">
            <button type="button" onClick={rejectOptionalCookies}>Reject optional</button>
            <button type="button" onClick={() => { setDraft(saved); openPanel() }}>Customize</button>
            <button type="button" className="button-primary" onClick={acceptAllCookies}>Accept all</button>
          </div>
        </div>
      )}

      {open && (
        <div
          className="cookie-overlay"
          role="presentation"
          onMouseDown={event => {
            if (event.target === event.currentTarget) closePanel()
          }}
        >
          <div
            className="cookie-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookie-dialog-title"
            aria-describedby="cookie-dialog-copy"
            onKeyDown={trapFocus}
          >
            <div className="cookie-head">
              <h2 id="cookie-dialog-title">Cookie preferences</h2>
              <button
                ref={closeRef}
                type="button"
                className="cookie-close"
                aria-label="Close cookie preferences"
                onClick={closePanel}
              >
                <X size={16} />
              </button>
            </div>
            <p id="cookie-dialog-copy" className="cookie-note">
              This demonstration sends nothing to a server. Your choices are stored in this browser
              only and control optional local storage.
            </p>

            <div className="cookie-row">
              <div>
                <strong>Strictly necessary</strong>
                <span>Remembers that the introduction has played in this session.</span>
              </div>
              <span className="cookie-always">Always on</span>
            </div>

            <div className="cookie-row">
              <div>
                <strong>Analytics</strong>
                <span>Optional measurement of site use. No analytics provider is configured.</span>
              </div>
              <button
                type="button"
                className="cookie-switch"
                aria-pressed={draft.analytics}
                aria-label="Analytics preferences"
                onClick={() => setDraft({ ...draft, analytics: !draft.analytics })}
              />
            </div>

            <div className="cookie-row">
              <div>
                <strong>Preference storage</strong>
                <span>Keeps optional interface choices, such as saved cookie preferences.</span>
              </div>
              <button
                type="button"
                className="cookie-switch"
                aria-pressed={draft.preferences}
                aria-label="Preference storage"
                onClick={() => setDraft({ ...draft, preferences: !draft.preferences })}
              />
            </div>

            <div className="cookie-actions">
              <button
                type="button"
                onClick={() => setDraft({ analytics: false, preferences: false })}
              >
                Reject optional
              </button>
              <button type="button" className="cookie-save" onClick={savePreferences}>
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
