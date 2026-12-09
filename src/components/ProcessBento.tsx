import { useEffect, useRef } from 'react'
import { journey, journeyDetails } from '../data/siteContent'

function DiscoveryVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="30" y="34" width="260" height="132" rx="14" />
      <rect className="pb-panel" x="48" y="54" width="112" height="14" rx="7" />
      <rect className="pb-line-soft" x="48" y="82" width="224" height="7" rx="3.5" />
      <rect className="pb-line-soft" x="48" y="98" width="190" height="7" rx="3.5" />
      <rect className="pb-chip" x="48" y="122" width="82" height="26" rx="8" />
      <circle className="pb-node pb-float" cx="236" cy="62" r="19" />
      <circle className="pb-node is-ring" cx="236" cy="62" r="31" />
      <circle className="pb-node is-small" cx="92" cy="142" r="11" />
      <path className="pb-connector" d="M104 142 C150 112 188 96 218 72" />
      <rect className="pb-scan" x="48" y="52" width="224" height="2" rx="1" />
    </svg>
  )
}

function ResearchVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="30" y="34" width="148" height="132" rx="14" />
      <rect className="pb-panel" x="46" y="52" width="116" height="10" rx="5" />
      <rect className="pb-line-soft" x="46" y="72" width="116" height="6" rx="3" />
      <rect className="pb-line-soft" x="46" y="86" width="92" height="6" rx="3" />
      <rect className="pb-line-soft" x="46" y="100" width="104" height="6" rx="3" />
      <rect className="pb-bar" x="46" y="124" width="24" height="24" rx="4" />
      <rect className="pb-bar is-tall" x="78" y="112" width="24" height="36" rx="4" />
      <rect className="pb-bar" x="110" y="130" width="24" height="18" rx="4" />
      <circle className="pb-ring" cx="232" cy="86" r="44" />
      <circle className="pb-node" cx="232" cy="86" r="18" />
      <path className="pb-connector" d="M210 112 L254 60" />
      <rect className="pb-chip" x="198" y="140" width="68" height="22" rx="7" />
    </svg>
  )
}

function DesignVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="34" y="30" width="178" height="140" rx="14" />
      <rect className="pb-panel" x="34" y="30" width="178" height="24" rx="14" />
      <circle className="pb-dot" cx="50" cy="42" r="3" />
      <circle className="pb-dot" cx="62" cy="42" r="3" />
      <circle className="pb-dot" cx="74" cy="42" r="3" />
      <rect className="pb-sidebar" x="48" y="68" width="42" height="88" rx="8" />
      <rect className="pb-card" x="100" y="68" width="98" height="40" rx="8" />
      <rect className="pb-card is-accent" x="100" y="116" width="98" height="40" rx="8" />
      <rect className="pb-frame is-small" x="226" y="46" width="64" height="108" rx="12" />
      <rect className="pb-line-soft" x="238" y="62" width="40" height="6" rx="3" />
      <rect className="pb-line-soft" x="238" y="78" width="30" height="6" rx="3" />
      <rect className="pb-line-soft" x="238" y="94" width="36" height="6" rx="3" />
    </svg>
  )
}

function DevelopmentVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="30" y="34" width="154" height="132" rx="14" />
      <rect className="pb-line-soft" x="46" y="54" width="64" height="6" rx="3" />
      <rect className="pb-line-soft is-accent" x="46" y="70" width="98" height="6" rx="3" />
      <rect className="pb-line-soft" x="46" y="86" width="82" height="6" rx="3" />
      <rect className="pb-line-soft is-accent" x="46" y="102" width="112" height="6" rx="3" />
      <rect className="pb-line-soft" x="46" y="118" width="70" height="6" rx="3" />
      <rect className="pb-line-soft" x="46" y="134" width="90" height="6" rx="3" />
      <circle className="pb-node" cx="236" cy="62" r="15" />
      <circle className="pb-node" cx="274" cy="100" r="15" />
      <circle className="pb-node" cx="220" cy="138" r="15" />
      <path className="pb-connector" d="M184 62 H221" />
      <path className="pb-connector" d="M251 62 C266 72 270 84 270 85" />
      <path className="pb-connector" d="M259 100 C246 112 236 124 235 123" />
    </svg>
  )
}

function QualityVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="30" y="34" width="260" height="132" rx="14" />
      <path className="pb-chart" d="M48 138 L86 104 L124 118 L162 78 L200 92 L238 60 L272 72" />
      <circle className="pb-node is-small" cx="86" cy="104" r="5" />
      <circle className="pb-node is-small" cx="162" cy="78" r="5" />
      <circle className="pb-node is-small" cx="238" cy="60" r="5" />
      <rect className="pb-bar" x="48" y="146" width="42" height="4" rx="2" />
      <rect className="pb-bar is-accent" x="100" y="146" width="62" height="4" rx="2" />
      <rect className="pb-bar" x="172" y="146" width="52" height="4" rx="2" />
      <circle className="pb-badge" cx="258" cy="62" r="24" />
      <path className="pb-tick" d="M248 62 L256 70 L270 54" />
    </svg>
  )
}

function DeploymentVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="30" y="34" width="118" height="132" rx="14" />
      <rect className="pb-server" x="46" y="50" width="86" height="24" rx="6" />
      <rect className="pb-server" x="46" y="82" width="86" height="24" rx="6" />
      <rect className="pb-server" x="46" y="114" width="86" height="24" rx="6" />
      <circle className="pb-status is-green" cx="118" cy="62" r="4" />
      <circle className="pb-status is-green" cx="118" cy="94" r="4" />
      <circle className="pb-status is-amber" cx="118" cy="126" r="4" />
      <rect className="pb-frame is-small" x="176" y="40" width="114" height="120" rx="14" />
      <rect className="pb-line-soft" x="192" y="58" width="82" height="6" rx="3" />
      <rect className="pb-line-soft" x="192" y="74" width="62" height="6" rx="3" />
      <rect className="pb-line-soft" x="192" y="90" width="74" height="6" rx="3" />
      <path className="pb-connector" d="M148 62 C164 62 168 62 176 62" />
      <path className="pb-connector" d="M148 94 C164 94 168 94 176 94" />
      <circle className="pb-node is-small" cx="162" cy="78" r="4" />
    </svg>
  )
}

function ImprovementVisual() {
  return (
    <svg viewBox="0 0 320 200" aria-hidden="true" focusable="false">
      <rect className="pb-frame" x="30" y="34" width="260" height="132" rx="14" />
      <path className="pb-trend" d="M48 138 C92 128 118 104 152 92 C188 80 220 64 272 52" />
      <circle className="pb-node is-small" cx="152" cy="92" r="5" />
      <circle className="pb-node is-small" cx="220" cy="64" r="5" />
      <path className="pb-arrow" d="M256 44 L272 52 L262 66" />
      <rect className="pb-chip" x="48" y="52" width="86" height="22" rx="7" />
      <rect className="pb-chip is-muted" x="48" y="82" width="62" height="22" rx="7" />
      <path className="pb-loop" d="M244 126 A26 26 0 1 1 220 100" />
      <path className="pb-loop-head" d="M218 94 L220 100 L226 98" />
    </svg>
  )
}

const visuals = [
  DiscoveryVisual,
  ResearchVisual,
  DesignVisual,
  DevelopmentVisual,
  QualityVisual,
  DeploymentVisual,
  ImprovementVisual,
]

export function ProcessBento() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const cards = root.querySelectorAll<HTMLElement>('.process-bento-card')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px 120px 0px' },
    )
    cards.forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="process-bento section-pad" ref={rootRef} aria-labelledby="process-bento-heading">
      <h2 id="process-bento-heading" className="sr-only">Seven stages from discovery to continuous improvement</h2>
      <div className="process-bento-grid">
        {journey.map(([number, title, copy], index) => {
          const Visual = visuals[index]
          const details = journeyDetails[index]
          return (
            <article
              className="process-bento-card"
              key={number}
              style={{ '--i': index } as React.CSSProperties}
            >
              <div className="process-bento-visual">
                <Visual />
              </div>
              <div className="process-bento-copy">
                <span className="process-bento-number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
                <div className="process-bento-meta">
                  <div>
                    <span>Activities</span>
                    <ul>
                      {details.activities.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span>Deliverables</span>
                    <ul>
                      {details.deliverables.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
