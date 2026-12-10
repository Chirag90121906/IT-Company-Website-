import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Atom } from 'lucide-react'
import { Words } from './WordReveal'

const nodes: [number, number][] = [
  [58, 84], [124, 48], [186, 128], [104, 206], [208, 248],
  [278, 116], [318, 220], [254, 314], [150, 322], [344, 300],
]

const nodeLinks: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [2, 5], [5, 6],
  [4, 6], [6, 8], [4, 7], [7, 9], [6, 9], [3, 8], [1, 5],
]

const particles: [number, number, number][] = [
  [6, 24, 0.8], [14, 68, 0.6], [34, 16, 0.7], [52, 30, 0.8],
  [58, 74, 0.6], [71, 88, 0.8], [76, 22, 0.6], [82, 64, 0.9],
  [88, 38, 0.5], [93, 78, 0.7],
]

const signals = ['AI & ML', 'Cloud', 'Software', 'Data', 'FinTech']

const orbitModules = [
  { id: 'ai', label: 'AI', note: 'Applied models and decision support', ox: '50%', oy: '3%' },
  { id: 'cloud', label: 'Cloud', note: 'Runtime, recovery and cost control', ox: '89%', oy: '28%' },
  { id: 'data', label: 'Data', note: 'Contracts, lineage and reporting', ox: '78%', oy: '84%' },
  { id: 'software', label: 'Software', note: 'Product engineering and delivery', ox: '22%', oy: '84%' },
  { id: 'security', label: 'Security', note: 'Access, evidence and resilience', ox: '11%', oy: '28%' },
] as const

/**
 * The homepage hero. Keeps the original orbital illustration and word reveal,
 * then adds depth layers, a restrained pointer parallax and clear entry points.
 * Pointer values are written as CSS variables so moving the mouse never causes
 * a React re-render.
 */
export function HeroExperience() {
  const heroRef = useRef<HTMLElement | null>(null)
  const [activeModule, setActiveModule] = useState<(typeof orbitModules)[number]['id']>('ai')
  const activeOrbit = orbitModules.find((module) => module.id === activeModule) ?? orbitModules[0]

  useEffect(() => {
    const node = heroRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => node.classList.toggle('is-paused', !entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handlePointer = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const node = heroRef.current
    if (!node) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height
    node.style.setProperty('--mx', x.toFixed(3))
    node.style.setProperty('--my', y.toFixed(3))
    node.style.setProperty('--tilt-x', `${(x * 9).toFixed(2)}deg`)
    node.style.setProperty('--tilt-y', `${(y * 9).toFixed(2)}deg`)
  }

  const resetPointer = () => {
    const node = heroRef.current
    if (!node) return
    node.style.setProperty('--mx', '0')
    node.style.setProperty('--my', '0')
    node.style.setProperty('--tilt-x', '0deg')
    node.style.setProperty('--tilt-y', '0deg')
  }

  const scrollToCapabilities = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('capabilities')
    if (!target) return
    event.preventDefault()
    target.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero hero-next"
      data-spotlight
      onPointerMove={handlePointer}
      onPointerLeave={resetPointer}
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-aura hero-aura-a" aria-hidden="true" />
      <div className="hero-aura hero-aura-b" aria-hidden="true" />

      <svg className="hero-trace" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true">
        <path className="trace-line" d="M-40 610 C 210 520 360 690 620 560 S 980 380 1240 470" />
        <path className="trace-line is-alt" d="M-40 210 C 260 320 520 130 760 250 S 1080 360 1240 250" />
      </svg>

      <div className="hero-particles" aria-hidden="true">
        {particles.map(([left, top, scale], index) => (
          <span
            key={index}
            className={index % 4 === 0 ? 'is-depth' : undefined}
            style={{
              '--px': `${left}%`,
              '--py': `${top}%`,
              '--ps': scale,
              '--pd': `${(index % 7) * 0.8}s`,
            } as CSSProperties}
          />
        ))}
      </div>

      <div className="hero-copy">
        <div className="eyebrow hero-label hero-fade" style={{ '--fade-delay': '0.1s' } as CSSProperties}>
          <span className="tiny-star">✳</span> INDEPENDENT TECHNOLOGY PARTNER <span className="label-rule" />
        </div>

        <h1>
          <span className="hero-line"><Words text="Intelligence" /></span>
          <span className="hero-line">
            <span className="outline-word">
              <Words text="in" offset={1} />{' '}
              <Words text="motion." offset={2} />
            </span>
          </span>
        </h1>

        <p className="hero-lede hero-fade" style={{ '--fade-delay': '0.46s' } as CSSProperties}>
          We design and engineer intelligent digital products — AI, cloud, software and data — that
          move businesses forward.
        </p>

        <div className="hero-actions hero-fade" style={{ '--fade-delay': '0.62s' } as CSSProperties}>
          <a
            className="button button-primary hero-cta"
            href="#capabilities"
            onClick={scrollToCapabilities}
          >
            Explore our services <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Link className="button button-outline hero-cta" to="/work">
            View our work <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="button button-ghost hero-cta" to="/contact">
            Let’s talk <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div
          className="hero-signals hero-fade"
          style={{ '--fade-delay': '0.78s' } as CSSProperties}
          aria-label="Core capabilities"
        >
          {signals.map((signal) => (
            <span key={signal}>{signal}</span>
          ))}
        </div>
      </div>

      <div
        className="hero-visual"
        aria-label="Abstract orbital technology illustration"
      >
        <svg className="hero-nodes" viewBox="0 0 400 400" aria-hidden="true">
          <g className="hero-node-lines">
            {nodeLinks.map(([a, b], index) => (
              <line key={index} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
            ))}
          </g>
          {nodes.map(([x, y], index) => (
            <g className="hero-node" key={index} style={{ '--n': index } as CSSProperties}>
              <circle cx={x} cy={y} r={index % 3 === 0 ? 2.6 : 1.9} />
            </g>
          ))}
        </svg>

        <span className="orbit-plane plane-a" aria-hidden="true" />
        <span className="orbit-plane plane-b" aria-hidden="true" />

        <span className="orbit-ring ring-a" aria-hidden="true" />
        <span className="orbit-ring ring-b" aria-hidden="true" />
        <span className="orbit-ring ring-c" aria-hidden="true" />
        <span className="orbit-ring ring-d" aria-hidden="true" />
        <span className="orbit-ring ring-e" aria-hidden="true" />

        <span className="orbit-orb orb-a" aria-hidden="true" />
        <span className="orbit-orb orb-b" aria-hidden="true" />
        <span className="orbit-orb orb-c" aria-hidden="true" />
        <span className="orbit-orb orb-d" aria-hidden="true" />

        <span className="hero-shard shard-a" aria-hidden="true" />
        <span className="hero-shard shard-b" aria-hidden="true" />
        <span className="hero-shard shard-c" aria-hidden="true" />

        <span className="core-halo" aria-hidden="true" />

        <svg className="core-circuit" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="84" />
          <circle cx="200" cy="200" r="116" />
          <path className="circuit-path" pathLength="100" d="M200 84 V 132 L 236 168 H 286" />
          <path className="circuit-path is-alt" pathLength="100" d="M316 200 H 268 L 232 236 V 292" />
          <path className="circuit-path" pathLength="100" d="M200 316 V 268 L 164 232 H 114" />
          <path className="circuit-path is-alt" pathLength="100" d="M84 200 H 132 L 168 164 V 108" />
          <circle className="circuit-node" cx="286" cy="168" r="2.4" />
          <circle className="circuit-node is-alt" cx="232" cy="292" r="2.4" />
          <circle className="circuit-node" cx="114" cy="232" r="2.4" />
          <circle className="circuit-node is-alt" cx="168" cy="108" r="2.4" />
        </svg>

        <div className="visual-core">
          <Atom size={61} strokeWidth={0.8} aria-hidden="true" />
          <span>IDEAS<br />IN ORBIT</span>
        </div>

        <div className="orbit-modules" aria-label="Technology modules">
          {orbitModules.map((module) => (
            <button
              key={module.id}
              type="button"
              className={`orbit-module${activeModule === module.id ? ' is-active' : ''}`}
              style={{ '--ox': module.ox, '--oy': module.oy } as CSSProperties}
              aria-label={`${module.label}: ${module.note}`}
              aria-pressed={activeModule === module.id}
              onMouseEnter={() => setActiveModule(module.id)}
              onFocus={() => setActiveModule(module.id)}
              onClick={() => setActiveModule(module.id)}
            >
              {module.label}
            </button>
          ))}
        </div>

        <div className="orbit-readout" aria-live="polite">
          <b>{activeOrbit.label} / ACTIVE MODULE</b>
          <small>{activeOrbit.note}</small>
        </div>

        <div className="visual-coordinate" aria-hidden="true">SYSTEM 01<br />IDEAS IN MOTION</div>
        <div className="visual-index" aria-hidden="true">FIG. 01 <span>—</span> A SYSTEM IN MOTION</div>
      </div>

      <div className="hero-scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <i />
      </div>
    </section>
  )
}
