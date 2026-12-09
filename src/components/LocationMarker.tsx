import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { Office } from '../data/globalPresence'
import { MAP_HEIGHT, MAP_WIDTH } from '../data/worldMap'
import { OfficeTooltip } from './OfficeTooltip'

type LocationMarkerProps = {
  office: Office
  regionLabel: string
  number: number
  index: number
  x: number
  y: number
  zoom: number
  active: boolean
  dimmed: boolean
  selected: boolean
  onSelect: (office: Office) => void
}

export function LocationMarker({
  office,
  regionLabel,
  number,
  index,
  x,
  y,
  zoom,
  active,
  dimmed,
  selected,
  onSelect,
}: LocationMarkerProps) {
  const [hovered, setHovered] = useState(false)
  const open = hovered || selected
  const flip = x > MAP_WIDTH * 0.6
  const below = y < MAP_HEIGHT * 0.28
  const scale = `calc(${1 / zoom} * var(--wmarker-scale, 1.25))`

  const className = [
    'wmarker',
    active ? 'is-active' : '',
    dimmed ? 'is-dim' : '',
    selected ? 'is-selected' : '',
    open ? 'is-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <g
      className={className}
      style={{ transform: `translate(${x}px, ${y}px) scale(${scale})`, transformOrigin: '0px 0px', '--marker-index': index } as CSSProperties}
      role="button"
      tabIndex={dimmed ? -1 : 0}
      aria-hidden={dimmed || undefined}
      aria-label={`${office.city}, ${office.country}. ${office.name}, ${office.type}. Demonstration location.`}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(office)
      }}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onSelect(office)
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <title>{`${office.city}, ${office.country} — ${office.name} (${office.type}). Demonstration location.`}</title>
      {(active || open) && <circle className="wmarker-pulse" r={9} />}
      <circle className="wmarker-focus" r={11} />
      <circle className="wmarker-hit" r={18} />
      <circle className="wmarker-halo" r={7} />
      <circle className="wmarker-dot" r={3.2} />
      {(active || open) && <text className="wmarker-number" x={9.5} y={-8}>{number}</text>}
      {open && <OfficeTooltip office={office} regionLabel={regionLabel} flip={flip} below={below} />}
    </g>
  )
}
