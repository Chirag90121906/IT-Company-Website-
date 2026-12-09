import { useState } from 'react'
import type { FormEvent } from 'react'
import { AlertCircle, ArrowUpRight, Check, FileText, Loader2, LockKeyhole, LogOut, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

type Milestone = { id: string; title: string; status: string; due_date: string | null; sort_order?: number }
type Document = { id: string; name: string; url: string | null; created_at?: string }
type Project = { id: string; name: string; status: string; progress: number; summary: string | null; milestones: Milestone[]; documents: Document[] }
type Session = { user: { name: string; email: string }; projects: Project[] }

type Mode = 'idle' | 'loading' | 'unconfigured' | 'error' | 'ready'

export function ClientPortal() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<Mode>('idle')
  const [message, setMessage] = useState('')
  const [session, setSession] = useState<Session | null>(null)

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || password.length < 8) {
      setMode('error')
      setMessage('Enter a valid email and your password (at least 8 characters).')
      return
    }
    setMode('loading')
    setMessage('')
    try {
      const response = await fetch('/api/portal/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      })
      if (response.status === 503 || response.status === 404) {
        setMode('unconfigured')
        setMessage('The client portal is not connected to an authentication provider yet.')
        return
      }
      if (response.status === 401) {
        setMode('error')
        setMessage('Those credentials were not accepted. Check your details and try again.')
        return
      }
      if (!response.ok) {
        setMode('error')
        setMessage('The portal could not be reached. Please try again later.')
        return
      }
      const data = (await response.json()) as Session
      setSession(data)
      setMode('ready')
      setPassword('')
    } catch {
      setMode('error')
      setMessage('The portal service could not be reached. Please try again later.')
    }
  }

  const signOut = async () => {
    await fetch('/api/portal/login', { method: 'DELETE' }).catch(() => undefined)
    setSession(null)
    setMode('idle')
    setEmail('')
    setPassword('')
  }

  if (mode === 'ready' && session) {
    return (
      <section className="portal-section section-pad">
        <div className="portal-head">
          <div>
            <span className="eyebrow">SIGNED IN / CLIENT WORKSPACE</span>
            <h2>Welcome back,<br /><em>{session.user.name.split(' ')[0] || 'there'}.</em></h2>
            <p>{session.user.email} · Access is limited to projects assigned to your account.</p>
          </div>
          <button className="portal-logout" type="button" onClick={signOut}><LogOut size={16} /> Sign out</button>
        </div>

        {session.projects.length === 0 ? (
          <div className="portal-empty">
            <LockKeyhole size={26} />
            <h3>No projects are assigned to this account yet.</h3>
            <p>Your account is active. A project will appear here once an administrator links it and its milestones.</p>
            <Link className="text-link" to="/contact">Talk to the team <ArrowUpRight size={15} /></Link>
          </div>
        ) : (
          <div className="portal-projects">
            {session.projects.map((project) => (
              <article className="portal-project" key={project.id}>
                <div className="portal-project-top">
                  <div>
                    <span className="eyebrow">PROJECT</span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="portal-status">{project.status}</span>
                </div>
                {project.summary && <p>{project.summary}</p>}
                <div className="portal-progress" aria-label={`${project.name} progress: ${project.progress}%`}>
                  <span style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }} />
                </div>
                <div className="portal-progress-meta"><span>Progress</span><b>{project.progress}%</b></div>

                <div className="portal-columns">
                  <div>
                    <span className="eyebrow">MILESTONES</span>
                    {project.milestones.length === 0 ? <p className="portal-muted">No milestones have been added yet.</p> : (
                      <ul className="portal-milestones">
                        {project.milestones.map((milestone) => (
                          <li key={milestone.id}>
                            <span className={milestone.status === 'complete' ? 'is-complete' : ''}>{milestone.status === 'complete' ? <Check size={12} /> : null}</span>
                            <div><b>{milestone.title}</b><small>{milestone.due_date ? `Due ${milestone.due_date}` : 'No due date'} · {milestone.status}</small></div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div>
                    <span className="eyebrow">DOCUMENTS</span>
                    {project.documents.length === 0 ? <p className="portal-muted">No documents are shared yet.</p> : (
                      <ul className="portal-documents">
                        {project.documents.map((document) => (
                          <li key={document.id}>
                            <FileText size={15} />
                            {document.url ? <a href={document.url} target="_blank" rel="noreferrer noopener">{document.name} <ArrowUpRight size={12} /></a> : <span>{document.name}</span>}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    )
  }

  return (
    <section className="portal-section section-pad">
      <div className="portal-layout">
        <div className="portal-intro">
          <span className="eyebrow">SECURE CLIENT ACCESS</span>
          <h2>Your project,<br /><em>in one place.</em></h2>
          <p>Project status, milestones and shared documents, available only to the account the work is assigned to.</p>
          <ul className="portal-security">
            <li><ShieldCheck size={16} /> Server-side authentication and per-user authorisation</li>
            <li><LockKeyhole size={16} /> HttpOnly session cookie; no credentials in browser storage</li>
            <li><AlertCircle size={16} /> Demo site: accounts must be created by an administrator after backend setup</li>
          </ul>
        </div>

        <form className="portal-form" onSubmit={signIn} noValidate>
          <span className="eyebrow">CLIENT SIGN IN</span>
          {mode === 'unconfigured' && (
            <div className="portal-config" role="status">
              <AlertCircle size={18} />
              <div>
                <b>Portal setup required</b>
                <p>{message} Authentication, database and role policies must be configured before accounts can sign in. See <code>docs/premium-transformation.md</code>.</p>
              </div>
            </div>
          )}
          {mode === 'error' && message && <p className="portal-error" role="alert"><AlertCircle size={16} /> {message}</p>}
          <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" minLength={8} required /></label>
          <button className="button button-primary" type="submit" disabled={mode === 'loading'}>
            {mode === 'loading' ? <><Loader2 className="spin" size={16} /> Signing in…</> : <>Sign in <ArrowUpRight size={16} /></>}
          </button>
          <small>Access is granted by an administrator. This site never creates client accounts from the public form.</small>
        </form>
      </div>
    </section>
  )
}
