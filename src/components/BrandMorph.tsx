import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const shapes = [
  'M160,24 L278,82 L296,206 L210,292 L92,266 L34,152 L74,54 Z',
  'M160,18 L292,68 L306,196 L224,300 L84,278 L24,148 L62,42 Z',
  'M160,12 L286,76 L312,204 L216,308 L88,286 L20,154 L68,48 Z',
  'M160,20 L298,72 L300,200 L218,296 L90,272 L28,150 L70,50 Z',
]

export function BrandMorph() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        if (entry) section.classList.toggle('is-offscreen', !entry.isIntersecting)
      })
      observer.observe(section)
    }
    return () => {
      observer?.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  const updateTilt = (x: number, y: number) => {
    const stage = stageRef.current
    if (!stage) return
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      stage.style.setProperty('--bm-x', `${x.toFixed(2)}deg`)
      stage.style.setProperty('--bm-y', `${y.toFixed(2)}deg`)
      frameRef.current = null
    })
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12
    updateTilt(x, y)
  }

  return (
    <section ref={sectionRef} className="brand-morph section-pad" aria-labelledby="brand-morph-title">
      <div className="section-kicker">
        <span>00 / SIGNATURE IDENTITY</span>
        <span>MORPHING BRAND SYSTEM</span>
      </div>
      <div className="brand-morph-grid">
        <div>
          <h2 id="brand-morph-title">
            A mark that
            <br />
            <em>keeps moving.</em>
          </h2>
          <p>
            The Aetheron symbol stays recognisable while its surrounding geometry shifts between product, platform,
            data and automation forms. The movement is decorative: it signals evolution without changing the brand.
          </p>
        </div>
        <div
          ref={stageRef}
          className="brand-morph-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => updateTilt(0, 0)}
        >
          <svg viewBox="0 0 320 320" role="img" aria-label="Aetheron brand symbol surrounded by morphing geometric shapes">
            <defs>
              <radialGradient id="brand-morph-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(163,255,203,0.32)" />
                <stop offset="100%" stopColor="rgba(163,255,203,0)" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="160" r="126" fill="url(#brand-morph-glow)" />
            {shapes.map((shape, index) => (
              <path
                key={index}
                className={`brand-morph-shape brand-morph-shape-${index + 1}`}
                d={shape}
                style={{ '--shape-delay': `${index * 1.7}s` } as React.CSSProperties}
              />
            ))}
            <circle className="brand-morph-ring" cx="160" cy="160" r="104" />
            <circle className="brand-morph-ring is-inner" cx="160" cy="160" r="72" />
            <text x="160" y="174" className="brand-morph-mark" textAnchor="middle">✳</text>
            <text x="160" y="205" className="brand-morph-word" textAnchor="middle">AETHERON</text>
          </svg>
        </div>
      </div>
    </section>
  )
}