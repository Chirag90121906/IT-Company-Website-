import { Link } from 'react-router-dom'
import { Activity, CheckCircle2, Server } from 'lucide-react'

const checks = [
  { name: 'Static site', status: 'Operational' },
  { name: 'Client routing', status: 'Operational' },
  { name: 'AI assistant API', status: 'Depends on ANTHROPIC_API_KEY' },
  { name: 'Inquiry storage', status: 'Depends on Supabase configuration' },
  { name: 'Booking storage', status: 'Depends on Supabase configuration' },
]

export function StatusPage() {
  return (
    <section className="section-pad">
      <div className="section-kicker"><span>STATUS</span><span>SYSTEM HEALTH</span></div>
      <h1>Service status</h1>
      <p className="page-copy">Aetheron is a demonstration platform. Core pages are statically generated and served from Vercel. Backend features report their configuration state honestly.</p>
      <div className="status-grid">
        {checks.map((check) => (
          <article key={check.name} className="status-card">
            <Server size={20} aria-hidden="true" />
            <div>
              <h2>{check.name}</h2>
              <p>{check.status}</p>
            </div>
            <CheckCircle2 size={18} aria-hidden="true" />
          </article>
        ))}
      </div>
      <p className="status-note">
        <Activity size={16} aria-hidden="true" /> No synthetic uptime claim is made for demonstration infrastructure.
      </p>
      <Link className="text-link" to="/contact">Contact us</Link>
    </section>
  )
}
