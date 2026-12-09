import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/motion'

type CountUpProps = {
  value: number
  label: string
  note?: string
  suffix?: string
  duration?: number
}

export function CountUp({ value, label, note, suffix = '', duration = 1600 }: CountUpProps) {
  const [display, setDisplay] = useState(0)
  const [started, setStarted] = useState(false)
  const nodeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplay(value)
      return
    }
    const node = nodeRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          setStarted(true)
          observer.disconnect()
        })
      },
      { threshold: 0.35 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [value])

  useEffect(() => {
    if (!started || prefersReducedMotion()) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started, value, duration])

  return (
    <div className="stat-counter" ref={nodeRef} data-cine-item>
      <strong>
        <span className="sr-only">{`${label}: `}</span>
        <span aria-hidden="true">
          {display}
          {suffix}
        </span>
      </strong>
      <span className="stat-counter-label">{label}</span>
      {note ? <small>{note}</small> : null}
    </div>
  )
}
