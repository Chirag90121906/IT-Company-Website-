import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const sections = [
  { id: 'top', label: 'Overview' },
  { id: 'philosophy', label: 'Premise' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'work', label: 'Work' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
]

/** Desktop-only section indicator: current position plus a quiet shortcut rail. */
export function SectionRail() {
  const [active, setActive] = useState('top')

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element))
    if (!elements.length) return

    const update = () => {
      const line = window.innerHeight * 0.42
      let current = elements[0].id
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= line) current = element.id
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return createPortal(
    <nav className="section-rail" aria-label="Homepage sections" data-active={active}>
      <span className="section-rail-line" aria-hidden="true" />
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className={active === section.id ? 'is-active' : undefined}
          aria-current={active === section.id ? 'true' : undefined}
        >
          <span>{section.label}</span>
          <i aria-hidden="true" />
        </a>
      ))}
    </nav>,
    document.body,
  )
}
