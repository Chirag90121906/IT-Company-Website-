import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { Orbit } from 'lucide-react'

const INTRO_KEY = 'aetheron-intro'
const letters = 'AETHERON'.split('')

const introParticles: [number, number, number][] = [
  [12, 22, 0.7], [24, 74, 0.5], [33, 16, 0.6], [44, 82, 0.8],
  [58, 20, 0.5], [66, 68, 0.7], [74, 30, 0.6], [84, 78, 0.5],
  [89, 40, 0.8], [18, 52, 0.4], [52, 58, 0.4], [78, 12, 0.6],
]

function shouldShowIntro() {
  if (typeof window === 'undefined') return false
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return false
  }
}

/**
 * A short, skippable brand opening. It runs once per browser session, pauses the
 * hero entrance underneath so the hand-off feels continuous, and never blocks
 * the page for longer than ~1.7 seconds.
 */
export function CinematicIntro() {
  // Start hidden so the server HTML and the first client render match. The
  // session check runs after hydration, which also keeps the intro off the
  // critical rendering path.
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    setVisible(shouldShowIntro())
  }, [])

  useEffect(() => {
    if (!visible) return
    const root = document.documentElement
    root.classList.add('intro-running')

    let finished = false
    let skipTimer = 0

    const finish = () => {
      if (finished) return
      finished = true
      try {
        sessionStorage.setItem(INTRO_KEY, 'seen')
      } catch {
        /* Storage can be unavailable in private contexts. */
      }
      setVisible(false)
    }

    const leaveTimer = window.setTimeout(() => setLeaving(true), 120)
    const doneTimer = window.setTimeout(finish, 220)

    const skip = () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      setLeaving(true)
      skipTimer = window.setTimeout(finish, 280)
    }

    window.addEventListener('pointerdown', skip, { once: true })
    window.addEventListener('keydown', skip, { once: true })
    window.addEventListener('wheel', skip, { once: true, passive: true })

    return () => {
      window.clearTimeout(leaveTimer)
      window.clearTimeout(doneTimer)
      window.clearTimeout(skipTimer)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      root.classList.remove('intro-running')
    }
  }, [visible])

  if (!visible) return null

  return (
    <div className={`intro-cinema${leaving ? ' is-leaving' : ''}`} aria-hidden="true">
      <div className="intro-cinema-grid" />
      <div className="intro-cinema-glow" />
      <div className="intro-cinema-particles">
        {introParticles.map(([left, top, scale], index) => (
          <span
            key={index}
            style={{
              '--px': `${left}%`,
              '--py': `${top}%`,
              '--ps': scale,
              '--pd': `${index * 0.42}s`,
            } as CSSProperties}
          />
        ))}
      </div>

      <div className="intro-stage">
        <div className="intro-orbit">
          <span />
          <span />
          <span />
          <i />
        </div>
        <div className="intro-mark">
          <Orbit size={26} strokeWidth={1} />
        </div>
        <div className="intro-word">
          {letters.map((letter, index) => (
            <span key={`${letter}-${index}`} style={{ '--i': index } as CSSProperties}>
              {letter}
            </span>
          ))}
          <i>.</i>
        </div>
        <div className="intro-line"><i /></div>
        <p className="intro-tagline">ENGINEERING WHAT’S NEXT</p>
      </div>

      <span className="intro-skip">CLICK TO ENTER</span>
    </div>
  )
}
