import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+*'

type ScrambleTextProps = {
  text: string
  className?: string
  duration?: number
}

/**
 * Short heading scramble used sparingly for labels. The accessible name is
 * always the final text and the animation snaps to the real string on exit.
 */
export function ScrambleText({ text, className = '', duration = 850 }: ScrambleTextProps) {
  const [display, setDisplay] = useState(() => (prefersReducedMotion() ? text : text.replace(/[^\s]/g, '·')))
  const nodeRef = useRef<HTMLSpanElement>(null)
  const hasRun = useRef(false)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplay(text)
      return
    }
    const node = nodeRef.current
    if (!node) return

    let frame = 0
    let timer = 0
    const run = () => {
      if (hasRun.current) return
      hasRun.current = true
      const started = performance.now()
      const chars = [...text]
      const tick = (now: number) => {
        const progress = Math.min((now - started) / duration, 1)
        const revealed = Math.floor(progress * chars.length)
        setDisplay(
          chars
            .map((char, index) => {
              if (index < revealed || char === ' ') return char
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            })
            .join(''),
        )
        if (progress < 1) {
          frame = requestAnimationFrame(tick)
        } else {
          setDisplay(text)
        }
      }
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          timer = window.setTimeout(run, 120)
          observer.disconnect()
        })
      },
      { threshold: 0.6 },
    )
    observer.observe(node)

    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
      cancelAnimationFrame(frame)
      setDisplay(text)
    }
  }, [text, duration])

  return (
    <span ref={nodeRef} className={`scramble-text ${className}`.trim()}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  )
}
