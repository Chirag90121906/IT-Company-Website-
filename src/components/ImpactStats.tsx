import { CountUp } from './CountUp'

const figures = [
  { value: 120, suffix: '+', label: 'Projects completed', note: 'Illustrative figure' },
  { value: 24, suffix: '', label: 'Countries served', note: 'Illustrative figure' },
  { value: 40, suffix: '+', label: 'Technologies used', note: 'Illustrative figure' },
  { value: 8, suffix: '', label: 'Industries supported', note: 'Illustrative figure' },
]

export function ImpactStats() {
  return (
    <section className="impact section-pad" aria-labelledby="impact-title">
      <div className="section-kicker">
        <span>IMPACT, IN PERSPECTIVE</span>
        <span>ILLUSTRATIVE DEMONSTRATION FIGURES</span>
      </div>
      <div className="impact-head">
        <h2 id="impact-title" data-cine="mask">
          Momentum you
          <br />
          can <em>measure.</em>
        </h2>
        <p>
          Sample figures for this demonstration. They do not describe real projects, countries, tools,
          or clients, and they are not company operating statistics.
        </p>
      </div>
      <div className="impact-grid" data-cine="stagger">
        {figures.map(figure => (
          <CountUp key={figure.label} {...figure} />
        ))}
      </div>
    </section>
  )
}
