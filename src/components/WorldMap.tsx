import { useEffect, useMemo, useState } from 'react'
import { MAP_HEIGHT, MAP_WIDTH, countries, project } from '../data/worldMap'
import type { Office, Region, RegionId } from '../data/globalPresence'
import { LocationMarker } from './LocationMarker'

const MIN_FRAME_WIDTH = 132
const MIN_FRAME_HEIGHT = 94

type Frame = { x: number; y: number; w: number; h: number }

function regionFrame(region: Region): Frame {
  const topLeft = project(region.frame.lonMin, region.frame.latMax)
  const bottomRight = project(region.frame.lonMax, region.frame.latMin)
  const naturalWidth = Math.abs(bottomRight.x - topLeft.x)
  const naturalHeight = Math.abs(bottomRight.y - topLeft.y)
  const width = Math.max(naturalWidth, MIN_FRAME_WIDTH)
  const height = Math.max(naturalHeight, MIN_FRAME_HEIGHT)
  const centerX = (topLeft.x + bottomRight.x) / 2
  const centerY = (topLeft.y + bottomRight.y) / 2
  return {
    x: Math.min(Math.max(centerX - width / 2, 0), Math.max(MAP_WIDTH - width, 0)),
    y: Math.min(Math.max(centerY - height / 2, 0), Math.max(MAP_HEIGHT - height, 0)),
    w: width,
    h: height,
  }
}

const GRATICULE_X = [125, 250, 375, 500, 625, 750, 875]
const GRATICULE_Y = [130, 260, 390]

type WorldMapProps = {
  regions: Region[]
  offices: Office[]
  activeRegionId: RegionId | null
  selectedOfficeId: string | null
  onSelectOffice: (office: Office) => void
  onClearSelection: () => void
  onWorldView: () => void
}

export function WorldMap({
  regions,
  offices,
  activeRegionId,
  selectedOfficeId,
  onSelectOffice,
  onClearSelection,
  onWorldView,
}: WorldMapProps) {
  const [zoomFactor, setZoomFactor] = useState(1)
  const activeRegion = regions.find((region) => region.id === activeRegionId) ?? null

  useEffect(() => {
    setZoomFactor(1)
  }, [activeRegionId])

  const camera = useMemo(() => {
    if (!activeRegion) return { zoom: 1, x: 0, y: 0 }
    const frame = regionFrame(activeRegion)
    const baseZoom = Math.min((MAP_WIDTH - 26) / frame.w, (MAP_HEIGHT - 22) / frame.h)
    const zoom = Math.min(Math.max(baseZoom * zoomFactor, 1), 11)
    return {
      zoom,
      x: MAP_WIDTH / 2 - (frame.x + frame.w / 2) * zoom,
      y: MAP_HEIGHT / 2 - (frame.y + frame.h / 2) * zoom,
    }
  }, [activeRegion, zoomFactor])

  const highlighted = useMemo(
    () => new Set(activeRegion ? activeRegion.countries : []),
    [activeRegion],
  )

  const countryPaths = useMemo(
    () =>
      countries.map((country) => (
        <path
          key={`${country.id}-${country.name}`}
          d={country.d}
          className={
            highlighted.size
              ? highlighted.has(country.id)
                ? 'wmap-country is-region'
                : 'wmap-country is-elsewhere'
              : 'wmap-country'
          }
          vectorEffect="non-scaling-stroke"
        />
      )),
    [highlighted],
  )

  const markerNumbers = useMemo(() => {
    const counters = new Map<RegionId, number>()
    const numbers = new Map<string, number>()
    offices.forEach((office) => {
      const next = (counters.get(office.region) ?? 0) + 1
      counters.set(office.region, next)
      numbers.set(office.id, next)
    })
    return numbers
  }, [offices])

  const markerPositions = useMemo(
    () => offices.map((office) => ({ office, point: project(office.lon, office.lat) })),
    [offices],
  )

  const connectionPaths = useMemo(() => {
    const hub = markerPositions[0]
    if (!hub) return []
    return markerPositions.slice(1).map(({ office, point }, index) => {
      const midX = (hub.point.x + point.x) / 2
      const lift = Math.min(70, Math.abs(hub.point.x - point.x) * 0.22)
      const midY = Math.min(hub.point.y, point.y) - lift
      return {
        id: office.id,
        region: office.region,
        d: `M${hub.point.x},${hub.point.y} Q${midX},${midY} ${point.x},${point.y}`,
        delay: index * 0.12,
      }
    })
  }, [markerPositions])

  return (
    <div className="wmap-stage">
      <svg
        className="wmap"
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        role="img"
        aria-labelledby="wmap-title wmap-desc"
      >
        <title id="wmap-title">Aetheron demonstration world map</title>
        <desc id="wmap-desc">
          Illustrative world map with {offices.length} fictional office locations across nine regions. Choose a region tab
          to highlight it, or focus a marker for demonstration location details.
        </desc>
        <defs>
          <radialGradient id="wmap-ocean" cx="50%" cy="42%" r="75%">
            <stop offset="0%" stopColor="#0d1421" />
            <stop offset="100%" stopColor="#060a11" />
          </radialGradient>
          <filter id="wmap-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect className="wmap-ocean" x="0" y="0" width={MAP_WIDTH} height={MAP_HEIGHT} onClick={onClearSelection} />

        <g
          className="wmap-camera"
          style={{
            transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.zoom})`,
            transformOrigin: '0px 0px',
          }}
        >
          <g className="wmap-grid" aria-hidden="true">
            {GRATICULE_X.map((x) => (
              <line key={`x-${x}`} x1={x} y1={0} x2={x} y2={MAP_HEIGHT} />
            ))}
            {GRATICULE_Y.map((y) => (
              <line key={`y-${y}`} x1={0} y1={y} x2={MAP_WIDTH} y2={y} />
            ))}
          </g>

          <g className="wmap-countries" aria-hidden="true" onClick={onClearSelection}>
            {countryPaths}
          </g>

          <g className="wmap-connections" aria-hidden="true">
            {connectionPaths.map((path) => (
              <path
                key={path.id}
                d={path.d}
                pathLength={1}
                className={activeRegion && path.region === activeRegionId ? 'is-active' : undefined}
                style={{ animationDelay: `${path.delay}s` }}
              />
            ))}
          </g>

          <g
            className="wmap-labels"
            aria-hidden="true"
            style={{ opacity: camera.zoom > 1.5 ? 0 : 1, transition: 'opacity 0.45s ease' }}
          >
            <text x={452} y={118}>NORTH ATLANTIC</text>
            <text x={192} y={300}>PACIFIC OCEAN</text>
            <text x={742} y={330}>INDIAN OCEAN</text>
          </g>

          <g className="wmap-markers">
            {markerPositions.map(({ office, point }, markerIndex) => {
              const region = regions.find((entry) => entry.id === office.region)
              return (
                <LocationMarker
                  key={office.id}
                  office={office}
                  regionLabel={region?.label ?? ''}
                  number={markerNumbers.get(office.id) ?? 0}
                  index={markerIndex}
                  x={point.x}
                  y={point.y}
                  zoom={camera.zoom}
                  active={Boolean(activeRegion) && office.region === activeRegionId}
                  dimmed={Boolean(activeRegion) && office.region !== activeRegionId}
                  selected={office.id === selectedOfficeId}
                  onSelect={onSelectOffice}
                />
              )
            })}
          </g>
        </g>
      </svg>

      <div className="wmap-controls">
        <button type="button" onClick={() => setZoomFactor((value) => Math.min(value * 1.4, 4))} aria-label="Zoom in on the map">+</button>
        <button type="button" onClick={() => setZoomFactor((value) => Math.max(value / 1.4, 0.5))} aria-label="Zoom out of the map">−</button>
        <button
          className="wmap-world"
          type="button"
          disabled={!activeRegion}
          onClick={() => {
            setZoomFactor(1)
            onWorldView()
          }}
        >
          World view
        </button>
      </div>

      <p className="wmap-hint">Select a region, or focus a marker for demonstration location details.</p>
    </div>
  )
}
