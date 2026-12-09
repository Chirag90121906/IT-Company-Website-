import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, Briefcase, CalendarDays, Check, Inbox, Loader2, LockKeyhole, LogOut, RefreshCw, Users } from 'lucide-react'

type Inquiry = { id: string; name: string; email: string; company: string | null; service: string | null; budget: string | null; details: string; source: string; created_at: string }
type Booking = { id: string; name: string; email: string; company: string | null; purpose: string; notes: string | null; slot: string; timezone: string; status: string; created_at: string }
type Application = { id: string; name: string; email: string; note: string | null; role: string | null; resume_path: string | null; resumeUrl: string | null; created_at: string }
type Data = { inquiries: Inquiry[]; bookings: Booking[]; applications: Application[] }
type Tab = 'inquiries' | 'bookings' | 'applications'
type Phase = 'checking' | 'unconfigured' | 'locked' | 'loading' | 'ready' | 'error'

const tabs: { id: Tab; label: string; icon: typeof Inbox }[] = [
  { id: 'inquiries', label: 'Enquiries', icon: Inbox },
  { id: 'bookings', label: 'Bookings', icon: CalendarDays },
  { id: 'applications', label: 'Applications', icon: Briefcase },
]

function when(value: string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString('en', { dateStyle: 'medium', timeStyle: 'short' })
}

export function AdminConsole() {
  const [phase, setPhase] = useState<Phase>('checking')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [data, setData] = useState<Data | null>(null)
  const [tab, setTab] = useState<Tab>('inquiries')
  const [updating, setUpdating] = useState<string | null>(null)

  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.append(meta)
    return () => meta.remove()
  }, [])

  const load = async () => {
    setPhase('loading')
    setMessage('')
    try {
      const response = await fetch('/api/admin/data')
      if (response.status === 503 || response.status === 404) {
        setPhase('unconfigured')
        return
      }
      if (response.status === 401) {
        setPhase('locked')
        return
      }
      if (!response.ok) {
        setPhase('error')
        setMessage('The admin data service could not be reached. Please try again.')
        return
      }
      const payload = (await response.json()) as Data
      setData(payload)
      setPhase('ready')
    } catch {
      setPhase('error')
      setMessage('The admin data service could not be reached. Please try again.')
    }
  }

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const response = await fetch('/api/admin/login')
        const payload = (await response.json().catch(() => null)) as { authenticated?: boolean; configured?: boolean } | null
        if (cancelled) return
        if (!payload?.configured) {
          setPhase('unconfigured')
          return
        }
        if (payload.authenticated) {
          await load()
        } else {
          setPhase('locked')
        }
      } catch {
        if (!cancelled) setPhase('error')
      }
    })()
    return () => { cancelled = true }
  }, [])

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (password.length < 8) {
      setMessage('Enter the administrator password.')
      return
    }
    setPhase('loading')
    setMessage('')
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      if (response.status === 503 || response.status === 404) {
        setPhase('unconfigured')
        return
      }
      if (response.status === 401) {
        setPhase('locked')
        setMessage('That password was not accepted.')
        return
      }
      if (!response.ok) {
        setPhase('locked')
        setMessage('Sign-in is unavailable right now. Please try again.')
        return
      }
      setPassword('')
      await load()
    } catch {
      setPhase('error')
      setMessage('The admin service could not be reached.')
    }
  }

  const signOut = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' }).catch(() => undefined)
    setData(null)
    setPhase('locked')
  }

  const setBookingStatus = async (booking: Booking, status: 'confirmed' | 'cancelled') => {
    setUpdating(booking.id)
    try {
      const response = await fetch('/api/admin/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: booking.id, status }),
      })
      if (!response.ok) {
        setMessage('The booking could not be updated.')
        return
      }
      setData((current) => current ? {
        ...current,
        bookings: current.bookings.map((item) => item.id === booking.id ? { ...item, status } : item),
      } : current)
    } catch {
      setMessage('The booking could not be updated.')
    } finally {
      setUpdating(null)
    }
  }

  if (phase === 'checking') {
    return (
      <section className="admin-page section-pad">
        <p className="admin-loading"><Loader2 className="spin" size={16} /> Checking administrator session…</p>
      </section>
    )
  }

  if (phase === 'unconfigured') {
    return (
      <section className="admin-page section-pad">
        <div className="portal-config admin-config" role="status">
          <AlertCircle size={20} />
          <div>
            <b>Administrator console not configured</b>
            <p>Set <code>ADMIN_PASSWORD</code>, <code>ADMIN_SESSION_SECRET</code>, <code>SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code>, apply <code>supabase/schema.sql</code>, then redeploy. No administrator account exists until then.</p>
          </div>
        </div>
      </section>
    )
  }

  if (phase === 'locked' || phase === 'loading' || phase === 'error') {
    return (
      <section className="admin-page section-pad">
        <div className="admin-gate">
          <span className="eyebrow">STAFF ONLY / NO INDEX</span>
          <h1>Administrator<br /><em>sign in.</em></h1>
          <p>Review enquiries, booking requests and applications. This console is not linked from public navigation and is excluded from search indexing.</p>
          {phase === 'error' && message && <p className="portal-error" role="alert"><AlertCircle size={16} /> {message}</p>}
          <form onSubmit={signIn} noValidate>
            <label>
              Administrator password
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" minLength={8} required />
            </label>
            {message && phase !== 'error' && <p className="form-notice" role="status">{message}</p>}
            <button className="button button-primary" type="submit" disabled={phase === 'loading'}>
              {phase === 'loading' ? <><Loader2 className="spin" size={16} /> Checking…</> : <>Sign in <ArrowUpRight size={16} /></>}
            </button>
          </form>
          <p className="admin-note"><LockKeyhole size={14} /> The password is compared on the server; the browser only stores a signed, expiring HttpOnly session cookie.</p>
        </div>
      </section>
    )
  }

  if (!data) return null

  const counts = { inquiries: data.inquiries.length, bookings: data.bookings.length, applications: data.applications.length }

  return (
    <section className="admin-page section-pad">
      <div className="admin-head">
        <div>
          <span className="eyebrow">ADMINISTRATOR / LIVE DATA</span>
          <h1>Operations <em>console.</em></h1>
          <p>Enquiries, booking requests and applications stored in your own Supabase project. Resume links expire after 10 minutes.</p>
        </div>
        <div className="admin-actions">
          <button type="button" onClick={load}><RefreshCw size={15} /> Refresh</button>
          <button type="button" onClick={signOut}><LogOut size={15} /> Sign out</button>
        </div>
      </div>

      {message && <p className="form-notice" role="alert">{message}</p>}

      <div className="admin-tabs" role="tablist" aria-label="Administrator data">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'is-active' : ''} onClick={() => setTab(id)}>
            <Icon size={15} /> {label} <span>{counts[id]}</span>
          </button>
        ))}
      </div>

      {counts[tab] === 0 ? (
        <div className="admin-empty"><Inbox size={24} /><p>Nothing stored in this category yet.</p></div>
      ) : (
        <div className="admin-list">
          {tab === 'inquiries' && data.inquiries.map((item) => (
            <article className="admin-card" key={item.id}>
              <header><b>{item.name}</b><span>{item.source}</span><small>{when(item.created_at)}</small></header>
              <p className="admin-contact">{item.email}{item.company ? ` · ${item.company}` : ''}</p>
              <p className="admin-meta">{[item.service, item.budget].filter(Boolean).join(' · ') || 'No service or budget given'}</p>
              <p className="admin-body">{item.details}</p>
              <a className="text-link" href={`mailto:${item.email}`}>Reply by email <ArrowUpRight size={14} /></a>
            </article>
          ))}

          {tab === 'bookings' && data.bookings.map((item) => (
            <article className="admin-card" key={item.id}>
              <header><b>{item.name}</b><span className={`admin-status admin-status-${item.status}`}>{item.status}</span><small>{when(item.slot)} · {item.timezone}</small></header>
              <p className="admin-contact">{item.email}{item.company ? ` · ${item.company}` : ''}</p>
              <p className="admin-meta">{item.purpose}</p>
              {item.notes && <p className="admin-body">{item.notes}</p>}
              <div className="admin-card-actions">
                <button type="button" disabled={updating === item.id || item.status === 'confirmed'} onClick={() => setBookingStatus(item, 'confirmed')}><Check size={14} /> Confirm</button>
                <button type="button" disabled={updating === item.id || item.status === 'cancelled'} onClick={() => setBookingStatus(item, 'cancelled')}>Cancel</button>
                <a className="text-link" href={`mailto:${item.email}`}>Email <ArrowUpRight size={14} /></a>
              </div>
            </article>
          ))}

          {tab === 'applications' && data.applications.map((item) => (
            <article className="admin-card" key={item.id}>
              <header><b>{item.name}</b><span>{item.role || 'General interest'}</span><small>{when(item.created_at)}</small></header>
              <p className="admin-contact">{item.email}</p>
              {item.note && <p className="admin-body">{item.note}</p>}
              <div className="admin-card-actions">
                {item.resumeUrl ? (
                  <a className="text-link" href={item.resumeUrl} target="_blank" rel="noreferrer noopener">Open resume (10 min link) <ArrowUpRight size={14} /></a>
                ) : (
                  <span className="admin-meta"><Users size={14} /> {item.resume_path ? 'Resume link unavailable — check storage policy.' : 'No resume attached'}</span>
                )}
                <a className="text-link" href={`mailto:${item.email}`}>Email <ArrowUpRight size={14} /></a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
