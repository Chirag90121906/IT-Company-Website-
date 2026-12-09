import type { Office } from '../data/globalPresence'

const WIDTH = 208
const HEIGHT = 96

type OfficeTooltipProps = {
  office: Office
  regionLabel: string
  flip: boolean
  below: boolean
}

export function OfficeTooltip({ office, regionLabel, flip, below }: OfficeTooltipProps) {
  const x = flip ? -WIDTH - 16 : 16
  const y = below ? 14 : -HEIGHT - 14
  const name = office.name.length > 27 ? `${office.name.slice(0, 26)}…` : office.name

  return (
    <g className="wtooltip" aria-hidden="true">
      <rect className="wtooltip-card" x={x} y={y} width={WIDTH} height={HEIGHT} rx={3} />
      <rect className="wtooltip-bar" x={x} y={y} width={2} height={HEIGHT} />
      <text className="wtooltip-name" x={x + 13} y={y + 22}>{name}</text>
      <text className="wtooltip-type" x={x + 13} y={y + 38}>{office.type.toUpperCase()}</text>
      <text className="wtooltip-city" x={x + 13} y={y + 59}>{office.city}, {office.country}</text>
      <text className="wtooltip-region" x={x + 13} y={y + 76}>{regionLabel.toUpperCase()}</text>
      <text className="wtooltip-note" x={x + 13} y={y + 89}>DEMONSTRATION LOCATION</text>
    </g>
  )
}
