import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { prefersReducedMotion } from '../lib/motion'

type RollingNumberProps = {
  value: number
  label: string
  suffix?: string
  note?: string
}

/** Digits roll vertically into place once, when the figure enters the viewport. */
export function RollingNumber({ value, label, suffix = '', note }: RollingNumberProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (prefersReducedMotion()) {
      node.classList.add('is-rolled')
      return
    }
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          node.classList.add('is-rolled')
          observer.disconnect()
        })
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const digits = String(value).split('')

  return (
    <div className="roll-stat" ref={ref}>
      <strong>
        <span className="sr-only">{`${label}: ${value}${suffix}`}</span>
        <span className="roll-number" aria-hidden="true">
          {digits.map((digit, index) => (
            <span className="roll-digit" key={`${digit}-${index}`}>
              <span className="roll-strip" style={{ '--roll': Number(digit) } as CSSProperties}>
                {'0123456789'.split('').map(number => (
                  <span key={number}>{number}</span>
                ))}
              </span>
            </span>
          ))}
          {suffix && <span className="roll-suffix">{suffix}</span>}
        </span>
      </strong>
      <span className="roll-label">{label}</span>
      {note ? <small>{note}</small> : null}
    </div>
  )
}
