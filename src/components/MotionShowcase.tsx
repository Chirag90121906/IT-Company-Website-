import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Layers, Sparkles } from 'lucide-react'
import { prefersReducedMotion } from '../lib/motion'

/**
 * Scroll-linked motion for the Experiences page. Each section writes a single
 * progress value to a CSS variable, so the browser can animate transforms and
 * clip paths without React re-rendering on every scroll frame.
 */
function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (prefersReducedMotion()) {
      setProgress(1)
      return
    }

    let frame = 0
    let visible = false
    let last = -1

    const update = () => {
      frame = 0
      const rect = node.getBoundingClientRect()
      const viewport = window.innerHeight
      const total = Math.max(1, rect.height + viewport * 0.6)
      const next = Math.min(1, Math.max(0, (viewport * 0.85 - rect.top) / total))
      if (Math.abs(next - last) > 0.005) {
        last = next
        setProgress(next)
      }
    }

    const onScroll = () => {
      if (!visible || frame) return
      frame = requestAnimationFrame(update)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        node.classList.toggle('is-paused', !visible)
        if (visible) onScroll()
      },
      { threshold: 0 },
    )

    observer.observe(node)
    window.addEventListener('scroll', onScroll, { passive: true })
    update()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return { ref, progress }
}

const evolutionSteps = [
  { title: 'Concept', note: 'Name the decision and the constraint behind it.' },
  { title: 'Blueprint', note: 'Turn the idea into a legible system boundary.' },
  { title: 'Architecture', note: 'Agree contracts, data and failure states.' },
  { title: 'Development', note: 'Build in reviewable increments.' },
  { title: 'Intelligence', note: 'Add evidence, automation and learning.' },
]

const explodedLayers = [
  { label: 'Experience', note: 'Interface and interaction' },
  { label: 'API', note: 'Contracts and access' },
  { label: 'Service', note: 'Business rules' },
  { label: 'Data', note: 'Records and provenance' },
  { label: 'Cloud', note: 'Runtime and recovery' },
]

function BlueprintToReality() {
  const { ref, progress } = useScrollProgress<HTMLElement>()

  return (
    <section
      ref={ref}
      className="motion-blueprint section-pad"
      style={{ '--build': progress } as CSSProperties}
      aria-labelledby="motion-blueprint-title"
    >
      <div className="motion-copy">
        <span className="eyebrow">01 / BLUEPRINT TO REALITY</span>
        <h2 id="motion-blueprint-title">
          A drawing becomes
          <br />
          <em>a working system.</em>
        </h2>
        <p>
          The wireframe is not decoration. It is the first honest test of structure: what connects,
          what owns the data and where the system can fail. Scroll to move from the drawing to the
          built form.
        </p>
        <div className="motion-meter" aria-hidden="true">
          <span style={{ width: `${Math.round(progress * 100)}%` }} />
          <b>{String(Math.round(progress * 100)).padStart(2, '0')}%</b>
        </div>
      </div>

      <div className="blueprint-stage" aria-label="Wireframe transforming into a built digital structure">
        <svg className="blueprint-wire" viewBox="0 0 520 420" aria-hidden="true">
          <g className="blueprint-grid">
            {Array.from({ length: 9 }).map((_, index) => (
              <line key={`v-${index}`} x1={40 + index * 55} y1="28" x2={40 + index * 55} y2="392" />
            ))}
            {Array.from({ length: 7 }).map((_, index) => (
              <line key={`h-${index}`} x1="28" y1={40 + index * 56} x2="492" y2={40 + index * 56} />
            ))}
          </g>
          <g className="blueprint-wire-shapes">
            <rect x="92" y="92" width="336" height="236" rx="10" />
            <rect x="122" y="122" width="128" height="72" rx="6" />
            <rect x="270" y="122" width="128" height="72" rx="6" />
            <rect x="122" y="218" width="276" height="80" rx="6" />
            <path d="M250 158 L 270 158 M250 258 L 270 258" />
            <circle cx="260" cy="210" r="18" />
          </g>
          <g className="blueprint-notes">
            <text x="92" y="72">SYSTEM / 01</text>
            <text x="428" y="72" textAnchor="end">SCALE / 1:1</text>
            <text x="92" y="356">BOUNDARY / EXPLICIT</text>
            <text x="428" y="356" textAnchor="end">STATE / TRACEABLE</text>
          </g>
        </svg>

        <svg className="blueprint-solid" viewBox="0 0 520 420" aria-hidden="true">
          <defs>
            <linearGradient id="motion-solid-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a3ffcb" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#79a9ff" stopOpacity="0.08" />
            </linearGradient>
            <linearGradient id="motion-solid-b" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f5f7fa" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#a3ffcb" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect x="92" y="92" width="336" height="236" rx="10" fill="url(#motion-solid-a)" stroke="rgba(163,255,203,0.55)" />
          <rect x="122" y="122" width="128" height="72" rx="6" fill="url(#motion-solid-b)" stroke="rgba(245,247,250,0.35)" />
          <rect x="270" y="122" width="128" height="72" rx="6" fill="url(#motion-solid-b)" stroke="rgba(245,247,250,0.35)" />
          <rect x="122" y="218" width="276" height="80" rx="6" fill="url(#motion-solid-b)" stroke="rgba(245,247,250,0.35)" />
          <path d="M250 158 L 270 158 M250 258 L 270 258" stroke="rgba(163,255,203,0.7)" strokeWidth="2" />
          <circle cx="260" cy="210" r="18" fill="rgba(163,255,203,0.16)" stroke="rgba(163,255,203,0.8)" />
          <circle cx="260" cy="210" r="5" fill="#a3ffcb" />
          <path className="blueprint-beam" d="M122 158 L 398 158 M122 258 L 398 258" />
        </svg>

        <span className="blueprint-scan" aria-hidden="true" />
        <span className="blueprint-label is-wire">WIREFRAME / LOGIC</span>
        <span className="blueprint-label is-solid">BUILT / SYSTEM</span>
      </div>
    </section>
  )
}

function ExplodedView() {
  const { ref, progress } = useScrollProgress<HTMLElement>()

  return (
    <section
      ref={ref}
      className="motion-exploded section-pad"
      style={{ '--explode': progress } as CSSProperties}
      aria-labelledby="motion-exploded-title"
    >
      <div className="motion-copy">
        <span className="eyebrow">02 / EXPLODED VIEW</span>
        <h2 id="motion-exploded-title">
          One system.
          <br />
          <em>Five visible layers.</em>
        </h2>
        <p>
          Scroll to separate the layers, then scroll back to reassemble them. The point is not the
          effect: it is to show that a reliable product has distinct responsibilities and clear
          boundaries.
        </p>
        <Link className="text-link" to="/technology">
          Explore the architecture <ArrowRight size={15} />
        </Link>
      </div>

      <div className="exploded-stage" aria-label="Five system layers separating and reassembling">
        <div className="exploded-axis" aria-hidden="true" />
        {explodedLayers.map((layer, index) => (
          <div
            className="exploded-layer"
            key={layer.label}
            style={{ '--i': index } as CSSProperties}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <b>{layer.label}</b>
            <small>{layer.note}</small>
          </div>
        ))}
        <span className="exploded-core" aria-hidden="true">
          <Sparkles size={18} />
        </span>
      </div>
    </section>
  )
}

function EvolutionSequence() {
  const { ref, progress } = useScrollProgress<HTMLElement>()
  const active = Math.min(evolutionSteps.length - 1, Math.floor(progress * evolutionSteps.length))

  return (
    <section
      ref={ref}
      className="motion-evolution section-pad"
      style={{ '--evo': progress } as CSSProperties}
      aria-labelledby="motion-evolution-title"
    >
      <div className="motion-copy">
        <span className="eyebrow">03 / DIGITAL EVOLUTION</span>
        <h2 id="motion-evolution-title">
          From a thought
          <br />
          <em>to a living system.</em>
        </h2>
        <p>
          A single path, not a hand-off between silos. Each stage makes the next one more concrete:
          the concept becomes a blueprint, the blueprint becomes architecture, the architecture
          becomes software, and the software starts to learn.
        </p>
      </div>

      <div className="evolution-stage">
        <div className="evolution-line" aria-hidden="true">
          <span />
        </div>
        <ol className="evolution-steps">
          {evolutionSteps.map((step, index) => (
            <li
              key={step.title}
              className={index <= active ? 'is-active' : undefined}
              aria-current={index === active ? 'step' : undefined}
            >
              <span className="evolution-index">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <b>{step.title}</b>
                <small>{step.note}</small>
              </div>
              <Layers size={15} aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function MotionShowcase() {
  return (
    <div className="motion-showcase">
      <BlueprintToReality />
      <ExplodedView />
      <EvolutionSequence />
    </div>
  )
}
