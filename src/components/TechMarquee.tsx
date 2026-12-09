import { technologies } from '../data/siteContent'

const tools = Array.from(new Set(technologies.flatMap(group => group.items)))
const split = Math.ceil(tools.length / 2)
const rows = [tools.slice(0, split), tools.slice(split)]

function Track({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className={`tlm-row ${reverse ? 'is-reverse' : ''}`}>
      <div className="tlm-track">
        {[0, 1].map(copy => (
          <div className="tlm-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {items.map(name => (
              <span className="tlm-item" key={`${copy}-${name}`}>
                <i aria-hidden="true">{name.slice(0, 1)}</i>
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/** Two opposing, pause-on-hover carousels of the tools named across the site. */
export function TechMarquee() {
  return (
    <section className="tech-logo-marquee" aria-labelledby="tlm-title">
      <div className="section-kicker">
        <span id="tlm-title">TECHNOLOGY IN MOTION</span>
        <span>TOOLS WE WORK WITH · NOT CLIENT LOGOS</span>
      </div>
      <div className="tlm-rows">
        <Track items={rows[0]} />
        <Track items={rows[1]} reverse />
      </div>
    </section>
  )
}
