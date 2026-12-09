import { regions } from '../data/globalPresence'
import type { RegionId } from '../data/globalPresence'

type RegionTabsProps = {
  activeRegionId: RegionId | null
  onSelect: (regionId: RegionId | null) => void
}

export function RegionTabs({ activeRegionId, onSelect }: RegionTabsProps) {
  return (
    <div className="gpresence-tabs">
      <div className="gpresence-tabs-track" role="group" aria-label="Choose a region to explore">
        {regions.map((region) => {
          const active = region.id === activeRegionId
          return (
            <button
              key={region.id}
              type="button"
              className={active ? 'is-active' : ''}
              aria-pressed={active}
              onClick={() => onSelect(active ? null : region.id)}
            >
              {region.label}
            </button>
          )
        })}
      </div>
      <span className="gpresence-tabs-hint" aria-hidden="true">SCROLL →</span>
    </div>
  )
}
