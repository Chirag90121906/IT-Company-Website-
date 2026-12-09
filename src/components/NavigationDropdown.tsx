import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, FocusEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

export type NavItem = { label: string; to: string; description: string }
export type NavSection = { id: string; label: string; optional?: boolean; items: NavItem[] }

type NavigationDropdownProps = { section: NavSection; active: boolean }

export function NavigationDropdown({ section, active }: NavigationDropdownProps) {
  const { pathname } = useLocation()
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const itemRef = useRef<HTMLLIElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const visible = hovered || pinned

  const close = () => {
    setHovered(false)
    setPinned(false)
  }

  useEffect(() => {
    close()
  }, [pathname])

  useEffect(() => {
    if (!visible) return
    const dismiss = (event: PointerEvent) => {
      if (itemRef.current && event.target instanceof Node && !itemRef.current.contains(event.target)) {
        close()
      }
    }
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return
      close()
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [visible])

  const handleTriggerKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown') return
    event.preventDefault()
    setPinned(true)
    window.requestAnimationFrame(() => {
      itemRef.current?.querySelector<HTMLAnchorElement>('.cnav-panel-item')?.focus()
    })
  }

  const handleBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (itemRef.current?.contains(event.relatedTarget as Node)) return
    close()
  }

  return (
    <li
      className={`cnav-item${visible ? ' is-open' : ''}${active ? ' is-active' : ''}`}
      data-optional={section.optional ? 'true' : undefined}
      ref={itemRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={close}
      onBlur={handleBlur}
    >
      <button
        className="cnav-trigger"
        type="button"
        ref={triggerRef}
        aria-expanded={visible}
        aria-controls={`cnav-panel-${section.id}`}
        onClick={() => setPinned((value) => !value)}
        onKeyDown={handleTriggerKey}
      >
        <span>{section.label}</span>
        <ChevronDown size={13} className="cnav-chevron" />
      </button>
      <div className="cnav-panel-shell">
        <div className="cnav-panel" id={`cnav-panel-${section.id}`}>
          <span className="cnav-panel-label">
            {section.label.toUpperCase()} / {String(section.items.length).padStart(2, '0')}
          </span>
          <span className="cnav-panel-rail" aria-hidden="true" />
          {section.items.map((item, index) => (
            <Link
              className="cnav-panel-item"
              to={item.to}
              key={item.to}
              onClick={close}
              aria-current={pathname === item.to ? 'page' : undefined}
              style={{ '--nav-i': index } as CSSProperties}
            >
              <span>
                {item.label}
                <small>{item.description}</small>
              </span>
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </div>
    </li>
  )
}
