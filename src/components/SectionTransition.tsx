import { useEffect, useRef, useState } from 'react'

/**
 * A restrained geometric divider between homepage sections. The line draws in
 * once when it enters the viewport, then stays still. It is decorative and
 * hidden from assistive technology.
 */
export function SectionTransition({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setVisible(true)
        observer.disconnect()
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`section-transition${visible ? ' is-visible' : ''}`} aria-hidden="true">
      <span className="section-transition-line" />
      <span className="section-transition-mark">✳</span>
      <span className="section-transition-label">{label}</span>
      <span className="section-transition-line is-reverse" />
    </div>
  )
}
