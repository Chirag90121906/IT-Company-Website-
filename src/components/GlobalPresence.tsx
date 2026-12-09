import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import { offices, presenceStats, regions } from '../data/globalPresence'
import type { Office, RegionId } from '../data/globalPresence'
import { WorldMap } from './WorldMap'
import { RegionTabs } from './RegionTabs'
import { CountUp } from './CountUp'

export function GlobalPresence() {
  const [activeRegionId, setActiveRegionId] = useState<RegionId | null>(null)
  const [selectedOfficeId, setSelectedOfficeId] = useState<string | null>(null)

  const activeRegion = regions.find((region) => region.id === activeRegionId) ?? null
  const selectedOffice = useMemo(
    () => offices.find((office) => office.id === selectedOfficeId) ?? null,
    [selectedOfficeId],
  )
  const regionOffices = useMemo(
    () => (activeRegion ? offices.filter((office) => office.region === activeRegion.id) : []),
    [activeRegion],
  )
  const regionNumbers = useMemo(() => {
    const counters = new Map<RegionId, number>()
    const numbers = new Map<string, number>()
    offices.forEach((office) => {
      const next = (counters.get(office.region) ?? 0) + 1
      counters.set(office.region, next)
      numbers.set(office.id, next)
    })
    return numbers
  }, [])

  const selectRegion = (regionId: RegionId | null) => {
    setActiveRegionId(regionId)
    setSelectedOfficeId((current) => {
      if (!regionId || !current) return null
      const office = offices.find((entry) => entry.id === current)
      return office && office.region === regionId ? current : null
    })
  }

  const selectOffice = (office: Office) => {
    setActiveRegionId(office.region)
    setSelectedOfficeId((current) => (current === office.id ? null : office.id))
  }

  return (
    <section id="global-presence" className="gpresence section-pad" aria-labelledby="gpresence-title">
      <div className="section-kicker">
        <span>OUR GLOBAL PRESENCE</span>
        <span>ILLUSTRATIVE DEMONSTRATION DATA</span>
      </div>

      <div className="gpresence-head">
        <h2 id="gpresence-title">Technology<br />without <em>boundaries.</em></h2>
        <p>
          One connected delivery network, designed for distributed teams. Explore nine regions to see where a fictional
          Aetheron team might work alongside yours.
        </p>
      </div>

      <div className="gpresence-stats">
        {presenceStats.map((stat) => {
          const numeric = Number.parseInt(stat.value, 10)
          const suffix = stat.value.replace(String(numeric), '')
          return (
            <CountUp
              key={stat.label}
              value={numeric}
              suffix={suffix}
              label={stat.label}
              note={stat.note}
            />
          )
        })}
      </div>

      <p className="gpresence-figures">
        <Sparkles size={14} aria-hidden="true" />
        All regions, offices, figures and outcomes on this page are illustrative demonstration data.
      </p>

      <RegionTabs activeRegionId={activeRegionId} onSelect={selectRegion} />

      <div className="gpresence-body">
        <div className="gpresence-map">
          <WorldMap
            regions={regions}
            offices={offices}
            activeRegionId={activeRegionId}
            selectedOfficeId={selectedOfficeId}
            onSelectOffice={selectOffice}
            onClearSelection={() => {
              setSelectedOfficeId(null)
              setActiveRegionId(null)
            }}
            onWorldView={() => {
              setSelectedOfficeId(null)
              setActiveRegionId(null)
            }}
          />
          <div className="gpresence-legend">
            <span><i className="legend-region" />Selected region</span>
            <span><i className="legend-marker" />Demonstration location</span>
            <span><i className="legend-other" />Other regions</span>
          </div>
        </div>

        <aside className="gpresence-panel" aria-live="polite">
          <div className="gpresence-panel-head">
            <span className="eyebrow">{activeRegion ? 'REGION SELECTED' : 'GLOBAL OVERVIEW'}</span>
            <span className="gpresence-panel-index">
              {activeRegion ? `REGION ${String(regions.indexOf(activeRegion) + 1).padStart(2, '0')} / 09` : 'NINE REGIONS'}
            </span>
          </div>
          <h3 key={activeRegion ? activeRegion.id : 'overview'}>{activeRegion ? activeRegion.label : 'Choose a region'}</h3>

          {activeRegion ? (
            <>
              <p>{activeRegion.summary}</p>
              <dl className="gpresence-facts" key={`${activeRegion.id}-facts`}>
                <div>
                  <dt>Delivery model</dt>
                  <dd>{activeRegion.delivery}</dd>
                </div>
                <div>
                  <dt>Working hours</dt>
                  <dd>{activeRegion.hours}</dd>
                </div>
                <div>
                  <dt>Demonstration locations</dt>
                  <dd>{regionOffices.length}</dd>
                </div>
              </dl>

              <span className="gpresence-panel-label">LOCATIONS IN THIS REGION</span>
              <ul className="gpresence-offices">
                {regionOffices.map((office) => (
                  <li key={office.id}>
                    <button
                      type="button"
                      className={selectedOfficeId === office.id ? 'is-selected' : ''}
                      aria-pressed={selectedOfficeId === office.id}
                      onClick={() => selectOffice(office)}
                    >
                      <span className="gpresence-office-number">{String(regionNumbers.get(office.id) ?? 0).padStart(2, '0')}</span>
                      <span className="gpresence-office-name">
                        {office.city}
                        <small>{office.name} · {office.type}</small>
                      </span>
                      <MapPin size={14} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="gpresence-region-stats">
                <div>
                  <strong>{activeRegion.illustrativeProjects}</strong>
                  <small>Illustrative projects</small>
                </div>
                <div>
                  <strong>{activeRegion.teams}</strong>
                  <small>Demonstration teams</small>
                </div>
                <div>
                  <strong>{activeRegion.partners}</strong>
                  <small>Illustrative partners</small>
                </div>
              </div>
            </>
          ) : (
            <p>
              Select a region tab above, or a marker on the map, to see regional statistics and fictional office
              details.
            </p>
          )}

          {selectedOffice && (
            <div className="gpresence-office-card">
              <span className="eyebrow">SELECTED LOCATION</span>
              <h4>{selectedOffice.name}</h4>
              <p>{selectedOffice.city}, {selectedOffice.country}</p>
              <dl>
                <div>
                  <dt>Office type</dt>
                  <dd>{selectedOffice.type}</dd>
                </div>
                <div>
                  <dt>Regional focus</dt>
                  <dd>{selectedOffice.note}</dd>
                </div>
              </dl>
              <small>Demonstration location — not a real office or address.</small>
            </div>
          )}

          <Link className="text-link gpresence-link" to="/contact">
            Discuss a distributed team <ArrowUpRight size={15} />
          </Link>
        </aside>
      </div>

      <p className="gpresence-disclaimer">
        Fictional demonstration content. Aetheron is not a real company, and no location, statistic or outcome on this page
        represents a real office, client engagement or result.
      </p>
    </section>
  )
}
