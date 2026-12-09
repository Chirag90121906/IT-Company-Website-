import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Info, Sparkles } from 'lucide-react'
import { adoptionOrder, radarDomains } from '../data/radar'
import { articles } from '../data/siteContent'

const adoptionClass: Record<string, string> = {
  Adopt: 'is-adopt',
  Trial: 'is-trial',
  Assess: 'is-assess',
  Hold: 'is-hold',
}

export function TechnologyRadar() {
  const [activeId, setActiveId] = useState(radarDomains[0].id)
  const active = radarDomains.find((domain) => domain.id === activeId) ?? radarDomains[0]
  const related = articles.filter((article) => active.related.includes(article.slug))

  return (
    <section className="radar-section section-pad" aria-labelledby="radar-heading">
      <div className="section-kicker">
        <span>EDITORIAL / TECHNOLOGY RADAR</span>
        <span>OPINION, NOT A SERVICE CLAIM</span>
      </div>

      <div className="radar-heading">
        <div>
          <h2 id="radar-heading">Where we are<br /><em>watching closely.</em></h2>
          <p>Signals from the technologies shaping product decisions. Adoption labels are editorial judgements for this demonstration, not client delivery records.</p>
        </div>
        <div className="radar-legend" aria-label="Adoption legend">
          {adoptionOrder.map((stage) => (
            <span className={`radar-legend-item ${adoptionClass[stage]}`} key={stage}>
              <i aria-hidden="true" /> {stage}
            </span>
          ))}
        </div>
      </div>

      <div className="radar-layout">
        <div className="radar-domains" role="tablist" aria-label="Radar domains">
          {radarDomains.map((domain, index) => (
            <button
              key={domain.id}
              type="button"
              role="tab"
              aria-selected={domain.id === activeId}
              className={`radar-domain${domain.id === activeId ? ' is-active' : ''}`}
              onClick={() => setActiveId(domain.id)}
            >
              <span className="radar-domain-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="radar-domain-name">{domain.name}</span>
              <span className={`radar-stage ${adoptionClass[domain.adoption]}`}>{domain.adoption}</span>
            </button>
          ))}
        </div>

        <div className="radar-panel" role="tabpanel" aria-label={`${active.name} radar detail`} key={active.id}>
          <div className="radar-panel-top">
            <span className={`radar-badge ${adoptionClass[active.adoption]}`}>{active.adoption}</span>
            <span className="eyebrow">DOMAIN / {active.name.toUpperCase()}</span>
          </div>
          <h3>{active.name}</h3>
          <p>{active.summary}</p>

          <ul className="radar-items">
            {active.items.map((item) => (
              <li key={item.name}>
                <div>
                  <b>{item.name}</b>
                  <span>{item.note}</span>
                </div>
                <em className={`radar-stage ${adoptionClass[item.adoption]}`}>{item.adoption}</em>
              </li>
            ))}
          </ul>

          {related.length > 0 && (
            <div className="radar-related">
              <span className="eyebrow">RELATED READING</span>
              {related.map((article) => (
                <Link key={article.slug} to={`/blog/${article.slug}`}>
                  {article.title} <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="radar-note">
        <Info size={16} aria-hidden="true" />
        <p><Sparkles size={14} aria-hidden="true" /> Editorial insight for this fictional demonstration site. Radar positions do not describe verified Aetheron services, partnerships or client outcomes.</p>
        <Link className="text-link" to="/technology">See the technology stack <ArrowRight size={15} /></Link>
      </div>
    </section>
  )
}
