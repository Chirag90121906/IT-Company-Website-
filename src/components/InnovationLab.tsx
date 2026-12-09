import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, RotateCcw } from 'lucide-react'
import { DigitalTwinDemo, PaymentDemo } from './LabSimulations'

/** Steps through 0..length-1, then resets to -1 after a pause. */
function useSequence(length: number, interval = 650) {
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (step < 0) return
    if (step >= length - 1) {
      const timer = window.setTimeout(() => setStep(-1), 1400)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => setStep((value) => value + 1), interval)
    return () => window.clearTimeout(timer)
  }, [step, length, interval])
  return [step, setStep] as const
}

const neuralLayers = [4, 5, 5, 3]
const nodeNames = [
  ['Intent', 'Audience', 'Constraints', 'Data'],
  ['Retrieve', 'Classify', 'Extract', 'Rank', 'Route'],
  ['Check', 'Compare', 'Ground', 'Evaluate', 'Summarise'],
  ['Draft', 'Review', 'Decide'],
]

function NeuralDemo() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null)
  const [activeNode, setActiveNode] = useState<{ layer: number; index: number } | null>(null)
  const [step, setStep] = useSequence(neuralLayers.length, 700)

  const nodes = useMemo(
    () =>
      neuralLayers.flatMap((count, layer) =>
        Array.from({ length: count }, (_, index) => ({
          layer,
          index,
          x: 60 + layer * 105,
          y: 150 - ((count - 1) * 54) / 2 + index * 54,
        })),
      ),
    [],
  )

  const links = useMemo(() => {
    const result: { from: { x: number; y: number }; to: { x: number; y: number }; layer: number }[] = []
    for (let layer = 0; layer < neuralLayers.length - 1; layer += 1) {
      for (let a = 0; a < neuralLayers[layer]; a += 1) {
        for (let b = 0; b < neuralLayers[layer + 1]; b += 1) {
          const from = { x: 60 + layer * 105, y: 150 - ((neuralLayers[layer] - 1) * 54) / 2 + a * 54 }
          const to = { x: 60 + (layer + 1) * 105, y: 150 - ((neuralLayers[layer + 1] - 1) * 54) / 2 + b * 54 }
          result.push({ from, to, layer })
        }
      }
    }
    return result
  }, [])

  const highlighted = activeNode ? activeNode.layer : step
  const selected = activeNode
    ? `${nodeNames[activeNode.layer][activeNode.index]} — layer ${activeNode.layer + 1}`
    : 'Select a node to inspect a stage'

  return (
    <article className="lab-demo">
      <div className="lab-demo-head">
        <div>
          <span className="lab-tag">AI &amp; MACHINE LEARNING</span>
          <h3>Neural network explorer</h3>
          <p>
            A small illustrative network. Click any node, or run a signal, to see how layers might
            pass information in an applied AI workflow.
          </p>
        </div>
        <button
          type="button"
          className="lab-run"
          onClick={() => {
            setActiveNode(null)
            setStep(0)
          }}
        >
          <Play size={13} /> Run signal
        </button>
      </div>

      <div className="lab-canvas">
        <svg viewBox="0 0 440 300" role="img" aria-label="Illustrative four-layer neural network diagram">
          {links.map((link, index) => {
            const lit = highlighted !== null && link.layer === highlighted
            return (
              <line
                key={index}
                x1={link.from.x}
                y1={link.from.y}
                x2={link.to.x}
                y2={link.to.y}
                className={lit ? 'lab-link is-lit' : 'lab-link'}
              />
            )
          })}
          {nodes.map((node) => {
            const isActive =
              activeNode?.layer === node.layer && activeNode?.index === node.index
            const inWave = highlighted === node.layer
            return (
              <g key={`${node.layer}-${node.index}`}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 13 : 10}
                  className={`lab-node${isActive ? ' is-selected' : ''}${inWave ? ' is-wave' : ''}`}
                  onClick={() => {
                    setActiveLayer(node.layer)
                    setActiveNode({ layer: node.layer, index: node.index })
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${nodeNames[node.layer][node.index]}, layer ${node.layer + 1}`}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setActiveNode({ layer: node.layer, index: node.index })
                    }
                  }}
                />
                <text x={node.x} y={node.y + 3} className="lab-node-label" textAnchor="middle">
                  {node.index + 1}
                </text>
              </g>
            )
          })}
          {['Inputs', 'Retrieval', 'Evaluation', 'Response'].map((label, index) => (
            <text
              key={label}
              x={60 + index * 105}
              y={286}
              className={`lab-axis${highlighted === index ? ' is-active' : ''}`}
              textAnchor="middle"
            >
              {label}
            </text>
          ))}
        </svg>
      </div>

      <div className="lab-readout" aria-live="polite">
        <span>ACTIVE</span>
        <b>{selected}</b>
        <small>Illustrative simulation — not a trained model, dataset or production system.</small>
      </div>
      {activeLayer !== null && (
        <button type="button" className="lab-reset" onClick={() => { setActiveLayer(null); setActiveNode(null); setStep(-1) }}>
          <RotateCcw size={12} /> Clear selection
        </button>
      )}
    </article>
  )
}

type Metric = {
  id: string
  label: string
  unit: string
  values: number[]
  note: string
}

const metrics: Metric[] = [
  {
    id: 'adoption',
    label: 'Workflow adoption',
    unit: '%',
    values: [34, 41, 47, 52, 58, 61, 67, 71],
    note: 'Sample share of a fictional team using a new tool each month.',
  },
  {
    id: 'cycle',
    label: 'Cycle time',
    unit: 'days',
    values: [18, 16, 15, 13, 12, 11, 10, 9],
    note: 'Sample average time to complete a fictional request.',
  },
  {
    id: 'quality',
    label: 'First-pass quality',
    unit: '%',
    values: [62, 66, 69, 71, 76, 79, 82, 84],
    note: 'Sample share of fictional work accepted without rework.',
  },
]

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG']

function DataDemo() {
  const [metricId, setMetricId] = useState(metrics[0].id)
  const [windowSize, setWindowSize] = useState(8)
  const metric = metrics.find((entry) => entry.id === metricId) ?? metrics[0]
  const shown = metric.values.slice(-windowSize)
  const labels = months.slice(-windowSize)
  const max = Math.max(...shown)
  const min = Math.min(...shown)
  const latest = shown[shown.length - 1]
  const change = shown.length > 1 ? latest - shown[0] : 0
  const points = shown
    .map((value, index) => {
      const x = 26 + (index / Math.max(shown.length - 1, 1)) * 328
      const y = 170 - ((value - min) / Math.max(max - min, 1)) * 120
      return `${x},${y}`
    })
    .join(' ')

  return (
    <article className="lab-demo">
      <div className="lab-demo-head">
        <div>
          <span className="lab-tag">DATA INTELLIGENCE</span>
          <h3>Decision dashboard</h3>
          <p>
            Switch metrics and change the visible window. Everything is calculated live from a
            small sample series, not streamed from a real system.
          </p>
        </div>
      </div>

      <div className="lab-metric-tabs" role="group" aria-label="Sample metric">
        {metrics.map((entry) => (
          <button
            type="button"
            key={entry.id}
            className={entry.id === metricId ? 'is-active' : ''}
            aria-pressed={entry.id === metricId}
            onClick={() => setMetricId(entry.id)}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <div className="lab-dashboard">
        <div className="lab-kpis">
          <div>
            <span>LATEST</span>
            <strong>
              {latest}
              <small>{metric.unit}</small>
            </strong>
          </div>
          <div>
            <span>CHANGE</span>
            <strong className={change >= 0 ? 'is-up' : 'is-down'}>
              {change >= 0 ? '+' : ''}
              {change}
              <small>{metric.unit}</small>
            </strong>
          </div>
          <div>
            <span>WINDOW</span>
            <strong>{windowSize}<small>mo</small></strong>
          </div>
        </div>

        <svg key={`${metricId}-${windowSize}`} viewBox="0 0 380 200" className="lab-chart is-drawing" role="img" aria-label={`${metric.label} sample trend chart`}>
          {[50, 90, 130, 170].map((y) => (
            <line key={y} x1="26" y1={y} x2="354" y2={y} className="lab-gridline" />
          ))}
          <polygon points={`26,170 ${points} 354,170`} className="lab-area" pathLength={1} />
          <polyline points={points} className="lab-line" pathLength={1} />
          {shown.map((value, index) => {
            const x = 26 + (index / Math.max(shown.length - 1, 1)) * 328
            const y = 170 - ((value - min) / Math.max(max - min, 1)) * 120
            return (
              <g key={labels[index]}>
                <circle cx={x} cy={y} r="3.5" className="lab-point" />
                <text x={x} y="192" className="lab-axis" textAnchor="middle">
                  {labels[index]}
                </text>
              </g>
            )
          })}
        </svg>

        <label className="lab-slider">
          <span>Visible window · {windowSize} months</span>
          <input
            type="range"
            min={3}
            max={8}
            step={1}
            value={windowSize}
            onChange={(event) => setWindowSize(Number(event.target.value))}
          />
        </label>
      </div>
      <p className="lab-caption">{metric.note} Illustrative sample data only.</p>
    </article>
  )
}

const automationSteps = [
  { label: 'Trigger', detail: 'A business event starts the workflow — a form, schedule or system change.' },
  { label: 'Validate', detail: 'Inputs are checked against rules before anything downstream runs.' },
  { label: 'Enrich', detail: 'Missing context is fetched from approved internal systems.' },
  { label: 'Decide', detail: 'Deterministic rules route the request; a human reviews exceptions.' },
  { label: 'Record', detail: 'The outcome is written back with an audit trail and notification.' },
]

const flowSteps = automationSteps.length

function AutomationDemo() {
  const [step, setStep] = useSequence(flowSteps, 720)
  const [selected, setSelected] = useState(0)
  const running = step >= 0

  return (
    <article className="lab-demo">
      <div className="lab-demo-head">
        <div>
          <span className="lab-tag">AUTOMATION</span>
          <h3>Workflow runner</h3>
          <p>
            A five-stage automation pattern. Run it to watch the hand-offs, or open a stage to read
            what happens there.
          </p>
        </div>
        <button type="button" className="lab-run" onClick={() => setStep(0)}>
          <Play size={13} /> Run workflow
        </button>
      </div>

      <ol className="lab-flow" aria-label="Automation stages">
        {automationSteps.map((item, index) => {
          const done = step > index
          const current = step === index
          return (
            <li key={item.label}>
              <button
                type="button"
                className={`lab-flow-step${selected === index ? ' is-selected' : ''}${current ? ' is-running' : ''}${done ? ' is-done' : ''}`}
                onClick={() => setSelected(index)}
                aria-pressed={selected === index}
              >
                <span>{done ? '✓' : String(index + 1).padStart(2, '0')}</span>
                <b>{item.label}</b>
              </button>
              {index < automationSteps.length - 1 && (
                <i className={running && step > index ? 'is-live' : ''} aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>

      <div className="lab-readout" aria-live="polite">
        <span>STAGE {String(selected + 1).padStart(2, '0')}</span>
        <b>{automationSteps[selected].label}</b>
        <small>{automationSteps[selected].detail}</small>
      </div>
      <p className="lab-caption">
        Illustrative workflow simulation. No external automation, messaging or business system is
        connected.
      </p>
    </article>
  )
}

const architectureLayers = [
  { label: 'Browser / client', detail: 'Renders the interface, validates input for usability and never holds server secrets.' },
  { label: 'Edge / CDN', detail: 'Serves static assets close to the visitor and applies transport and abuse controls.' },
  { label: 'API / server', detail: 'Authenticates the request, validates the payload and enforces authorisation rules.' },
  { label: 'Database', detail: 'Stores only the records the feature needs, with least-privilege access and parameterised queries.' },
]

function ArchitectureDemo() {
  const [active, setActive] = useState(0)
  const [step, setStep] = useSequence(architectureLayers.length, 780)

  return (
    <article className="lab-demo">
      <div className="lab-demo-head">
        <div>
          <span className="lab-tag">SOFTWARE ENGINEERING</span>
          <h3>Request architecture</h3>
          <p>
            Follow one request through the layers of a typical web product. Select a layer to see
            the responsibility it carries.
          </p>
        </div>
        <button type="button" className="lab-run" onClick={() => setStep(0)}>
          <Play size={13} /> Simulate request
        </button>
      </div>

      <div className="lab-arch">
        {architectureLayers.map((layer, index) => (
          <button
            type="button"
            key={layer.label}
            className={`lab-arch-layer${active === index ? ' is-selected' : ''}${step === index ? ' is-running' : ''}`}
            onClick={() => setActive(index)}
            aria-pressed={active === index}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <b>{layer.label}</b>
            <i aria-hidden="true">→</i>
          </button>
        ))}
      </div>

      <div className="lab-readout" aria-live="polite">
        <span>LAYER {String(active + 1).padStart(2, '0')}</span>
        <b>{architectureLayers[active].label}</b>
        <small>{architectureLayers[active].detail}</small>
      </div>
      <p className="lab-caption">
        Reference architecture for discussion. This demonstration site itself has no API or
        database layer.
      </p>
    </article>
  )
}

const emerging = [
  {
    symbol: '⟡',
    title: 'Retrieval with evaluated answers',
    copy: 'Knowledge assistants that cite sources, decline when evidence is thin and keep a human review step.',
    to: '/blog/ai-that-earns-its-place',
  },
  {
    symbol: '◈',
    title: 'Decision-first data products',
    copy: 'Analytics built backwards from a real decision rather than forwards from available data.',
    to: '/blog/data-products-for-decisions',
  },
  {
    symbol: '⌬',
    title: 'Operable cloud by default',
    copy: 'Platform work that treats ownership, cost visibility and failure handling as part of the feature.',
    to: '/blog/cloud-cost-clarity',
  },
]

export function InnovationLab() {
  return (
    <div className="lab-page">
      <section className="lab-intro section-pad">
        <div className="section-kicker">
          <span>INNOVATION LAB / EXPLORE WHAT’S NEXT</span>
          <span>INTERACTIVE · ILLUSTRATIVE · HONESTLY LABELLED</span>
        </div>
        <div className="lab-intro-grid">
          <h2>
            Experiments you can
            <br />
            <em>actually touch.</em>
          </h2>
          <div>
            <p>
              These demonstrations run entirely in your browser. They are small, honest models of
              the ideas Aetheron discusses — not connected client systems, live models or
              production data.
            </p>
            <p>
              Use them to explore how an AI workflow, a data view, an automation pattern, a
              request architecture, an operating model or a payment flow fits together before
              starting a real discovery.
            </p>
          </div>
        </div>
      </section>

      <section className="lab-grid section-pad">
        <NeuralDemo />
        <DataDemo />
        <AutomationDemo />
        <ArchitectureDemo />
        <DigitalTwinDemo />
        <PaymentDemo />
      </section>

      <section className="lab-emerging section-pad">
        <div className="section-kicker">
          <span>EMERGING TECHNOLOGY</span>
          <span>RESEARCH THEMES, NOT PRODUCT CLAIMS</span>
        </div>
        <div className="lab-emerging-grid">
          {emerging.map((item) => (
            <Link key={item.title} to={item.to} className="lab-emerging-card">
              <span aria-hidden="true">{item.symbol}</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <small>
                Read the note <ArrowRight size={13} />
              </small>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
