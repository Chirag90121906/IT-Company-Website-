import { useState } from 'react'
import { ChevronDown, Sparkles } from 'lucide-react'

type RecognitionCard = {
  label: string
  heading: string
  copy: string
  points: string[]
}

const cards: RecognitionCard[] = [
  {
    label: 'Achievements',
    heading: 'Achievements, imagined.',
    copy: 'No real milestone is claimed here. In a live website, this panel would describe measurable outcomes with dates, context and evidence.',
    points: ['Example milestone — illustrative only', 'Would link to a public write-up', 'Would name the team and the timeframe'],
  },
  {
    label: 'Certifications',
    heading: 'Certifications, illustrative.',
    copy: 'This demonstration holds no certifications. A production site would list only certificates it actually maintains, with issuing bodies and renewal dates.',
    points: ['Placeholder certificate entry', 'Issuer and scope would be shown', 'Renewal date would be published'],
  },
  {
    label: 'Awards',
    heading: 'Awards, clearly sample.',
    copy: 'Aetheron is a fictional brand, so these cards cannot represent real awards. Any real award would need a verifiable public reference before appearing here.',
    points: ['Sample recognition entry', 'Would link to the awarding body', 'Would include the year and category'],
  },
  {
    label: 'Technical expertise',
    heading: 'Expertise, described honestly.',
    copy: 'Capability here is sample copy, not an audited skill inventory. A real page would describe practised disciplines, depth and the limits of each team.',
    points: ['Illustrative discipline listing', 'Would show depth and recency', 'Would avoid unverifiable claims'],
  },
  {
    label: 'Innovation highlights',
    heading: 'Innovation, with evidence.',
    copy: 'Demonstration highlights only. In production, this panel would reference published research, working prototypes or measurable improvements.',
    points: ['Placeholder highlight', 'Would reference a public artefact', 'Would state what changed and how'],
  },
]

export function Recognition() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="recognition section-pad" aria-labelledby="recognition-title">
      <div className="section-kicker">
        <span>RECOGNITION &amp; EXPERTISE</span>
        <span>SAMPLE CONTENT · NO REAL AWARDS OR PARTNERSHIPS</span>
      </div>
      <div className="recognition-head">
        <h2 id="recognition-title" data-cine="mask">
          Proof, only
          <br />
          where it <em>exists.</em>
        </h2>
        <p>
          Aetheron is a fictional demonstration brand, so nothing below represents a real award,
          certificate, partnership or audited achievement. Expand a card to see how honest sample
          content would be framed.
        </p>
      </div>
      <div className="recognition-grid">
        {cards.map((card, index) => {
          const open = openIndex === index
          return (
            <div className={`rec-card ${open ? 'is-open' : ''}`} key={card.label}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`recognition-panel-${index}`}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span className="rec-n">{String(index + 1).padStart(2, '0')}</span>
                <span className="rec-title">{card.label}</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div className="rec-body" id={`recognition-panel-${index}`}>
                <div>
                  <p className="rec-heading">{card.heading}</p>
                  <p>{card.copy}</p>
                  <ul>
                    {card.points.map(point => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <span className="rec-badge">
                    <Sparkles size={12} aria-hidden="true" /> Illustrative demonstration content
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
