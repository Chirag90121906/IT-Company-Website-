import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { services } from '../data/siteContent'

const needs = [
  { id: 'product', label: 'Build or replace a digital product', slugs: ['custom-software', 'web-development', 'mobile-apps', 'ui-ux-design'] },
  { id: 'ai', label: 'Add AI or automation to a workflow', slugs: ['artificial-intelligence', 'generative-ai', 'data-analytics'] },
  { id: 'cloud', label: 'Improve reliability, delivery or cloud costs', slugs: ['cloud-devops', 'digital-transformation'] },
  { id: 'data', label: 'Make data easier to trust and use', slugs: ['data-analytics', 'digital-transformation'] },
  { id: 'security', label: 'Strengthen security and reduce risk', slugs: ['cybersecurity', 'cloud-devops'] },
  { id: 'experience', label: 'Improve a customer or staff experience', slugs: ['ui-ux-design', 'web-development', 'mobile-apps'] },
]

export function ServiceRecommendation() {
  const [selected, setSelected] = useState<string[]>([])

  const recommended = useMemo(() => {
    const slugs = new Set(selected.flatMap((id) => needs.find((need) => need.id === id)?.slugs ?? []))
    return services.filter((service) => slugs.has(service.slug))
  }, [selected])

  const toggle = (id: string) => {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))
  }

  return (
    <section className="service-recommendation section-pad" aria-labelledby="service-recommendation-title">
      <div className="section-kicker">
        <span>SERVICE RECOMMENDATION</span>
        <span>RULE-BASED DEMONSTRATION</span>
      </div>
      <div className="service-recommendation-head">
        <h2 id="service-recommendation-title">
          Find the
          <br />
          <em>right starting point.</em>
        </h2>
        <p>Select the outcomes you need. The recommendations are based on the capabilities described on this site.</p>
      </div>
      <div className="service-recommendation-needs">
        {needs.map((need) => (
          <button key={need.id} type="button" className={selected.includes(need.id) ? 'is-selected' : undefined} aria-pressed={selected.includes(need.id)} onClick={() => toggle(need.id)}>
            {selected.includes(need.id) && <Check size={15} aria-hidden="true" />}
            {need.label}
          </button>
        ))}
      </div>
      <div className="service-recommendation-results">
        {recommended.length ? (
          recommended.map((service) => (
            <Link key={service.slug} className="service-recommendation-card" to={`/services/${service.slug}`}>
              <span>{service.title}</span>
              <p>{service.short}</p>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          ))
        ) : (
          <p>Select one or more needs to see relevant capabilities.</p>
        )}
      </div>
      <Link className="text-link" to="/contact">
        Discuss your requirements <ArrowRight size={15} />
      </Link>
    </section>
  )
}