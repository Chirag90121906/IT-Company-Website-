import { useEffect, useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'

/** Steps through 0..length-1, then resets to -1 after a pause. */
function useStepSequence(length: number, interval = 720) {
  const [step, setStep] = useState(-1)
  useEffect(() => {
    if (step < 0) return
    if (step >= length - 1) {
      const timer = window.setTimeout(() => setStep(-1), 1500)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => setStep((value) => value + 1), interval)
    return () => window.clearTimeout(timer)
  }, [step, length, interval])
  return [step, setStep] as const
}

export function DigitalTwinDemo() {
  const [demand, setDemand] = useState(480)
  const [automation, setAutomation] = useState(55)
  const [capacityUnits, setCapacityUnits] = useState(2)

  const capacity = Math.round(210 * (1 + capacityUnits * 0.38) * (1 + (automation / 100) * 0.85))
  const handled = Math.min(demand, capacity)
  const backlog = Math.max(0, demand - capacity)
  const utilisation = Math.round((demand / capacity) * 100)
  const cycle = (demand / capacity) * 5.5
  const tight = utilisation >= 88 && backlog === 0
  const bottleneck = backlog > 0 ? 'cloud' : automation < 35 ? 'automation' : 'software'

  const lenses = [
    { id: 'software', label: 'Software', note: 'Receives the order and exposes the operational state.' },
    { id: 'automation', label: 'Automation', note: 'Handles the repeatable path; exceptions stay with people.' },
    { id: 'cloud', label: 'Cloud', note: 'Provides capacity; queue depth is the signal to scale.' },
    { id: 'data', label: 'Data', note: 'Records throughput and backlog for the next decision.' },
  ]

  return (
    <article className="lab-demo lab-demo-wide">
      <div className="lab-demo-head">
        <div>
          <span className="lab-tag">DIGITAL TWIN · BUSINESS SIMULATION</span>
          <h3>Digital twin</h3>
          <p>
            A small operating model of an order-handling business. Move demand, automation and
            capacity to see how software, cloud and data interact. Illustrative arithmetic only.
          </p>
        </div>
        <button
          type="button"
          className="lab-run"
          onClick={() => {
            setDemand(480)
            setAutomation(55)
            setCapacityUnits(2)
          }}
        >
          <RotateCcw size={13} /> Reset model
        </button>
      </div>

      <div className="twin-controls">
        <label className="lab-slider">
          <span>Incoming demand · {demand} orders / day</span>
          <input
            type="range"
            min={120}
            max={1200}
            step={20}
            value={demand}
            onChange={(event) => setDemand(Number(event.target.value))}
          />
        </label>
        <label className="lab-slider">
          <span>Automation coverage · {automation}%</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={automation}
            onChange={(event) => setAutomation(Number(event.target.value))}
          />
        </label>
        <label className="lab-slider">
          <span>Cloud capacity units · {capacityUnits}</span>
          <input
            type="range"
            min={1}
            max={4}
            step={1}
            value={capacityUnits}
            onChange={(event) => setCapacityUnits(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="twin-flow" aria-label="Modelled operating flow">
        {['Demand', 'Software', 'Automation', 'Cloud', 'Data'].map((label, index) => {
          const id = label.toLowerCase()
          const active = bottleneck === id || index === 0
          return (
            <div key={label} className={`twin-node${active ? ' is-active' : ''}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <b>{label}</b>
              {index < 4 && <i aria-hidden="true" />}
            </div>
          )
        })}
      </div>

      <div className="twin-readouts" aria-live="polite">
        <div>
          <span>Handled / day</span>
          <strong className="twin-value" key={handled}>{handled}</strong>
          <small>of {demand} received</small>
        </div>
        <div>
          <span>Backlog</span>
          <strong className="twin-value" key={`backlog-${backlog}`}>{backlog}</strong>
          <small>{backlog ? 'orders accumulating' : 'no queue at this setting'}</small>
        </div>
        <div>
          <span>Modelled cycle</span>
          <strong className="twin-value" key={`cycle-${cycle.toFixed(1)}`}>{cycle.toFixed(1)}h</strong>
          <small>same-day at under 24h</small>
        </div>
        <div>
          <span>Utilisation</span>
          <strong className="twin-value" key={`util-${utilisation}`}>{utilisation}%</strong>
          <small>{backlog ? 'over capacity' : tight ? 'little headroom' : 'headroom available'}</small>
        </div>
      </div>

      <div
        className="twin-chart"
        role="img"
        aria-label={`Demand ${demand}, capacity ${capacity}, handled ${handled}, backlog ${backlog}`}
      >
        {[
          { label: 'Demand', value: demand, tone: 'demand' },
          { label: 'Capacity', value: capacity, tone: 'capacity' },
          { label: 'Handled', value: handled, tone: 'handled' },
          { label: 'Backlog', value: backlog, tone: backlog ? 'backlog is-warn' : 'backlog' },
        ].map((row) => (
          <div className={`twin-chart-row is-${row.tone}`} key={row.label}>
            <span>{row.label}</span>
            <i><b style={{ width: `${Math.min(100, (row.value / 1200) * 100)}%` }} /></i>
            <strong>{row.value}</strong>
          </div>
        ))}
      </div>

      <div className="twin-lenses">
        {lenses.map((lens) => (
          <div key={lens.id} className={bottleneck === lens.id ? 'is-focus' : undefined}>
            <b>{lens.label}</b>
            <small>{lens.note}</small>
          </div>
        ))}
      </div>
      <p className="lab-caption">
        {backlog
          ? 'At this setting demand exceeds modelled capacity, so a queue forms. The model does not represent a real system.'
          : `Capacity of ${capacity} orders / day meets demand at this setting. This is a deterministic example, not a forecast.`}
      </p>
    </article>
  )
}

const paymentSteps = [
  { label: 'Tokenise', detail: 'Card details are exchanged for a token by the provider. The application never stores them.' },
  { label: 'Risk checks', detail: 'Velocity, amount and account rules run server-side before authorisation.' },
  { label: 'Authenticate', detail: 'Step-up authentication is requested when the route or amount calls for it.' },
  { label: 'Authorise', detail: 'The provider returns an outcome. Timeouts are retried with the same idempotency key.' },
  { label: 'Record', detail: 'The result and reconciliation reference are written to the ledger and audit trail.' },
]

export function PaymentDemo() {
  const [amount, setAmount] = useState(240)
  const [riskChecks, setRiskChecks] = useState(true)
  const [stepUp, setStepUp] = useState(true)
  const [step, setStep] = useStepSequence(paymentSteps.length)

  const highValue = amount >= 500
  const outcome = riskChecks && highValue ? 'Manual review' : stepUp || highValue ? 'Step-up authentication' : 'Approved'
  const note =
    outcome === 'Manual review'
      ? 'A high-value payment with risk checks enabled routes to a person before capture.'
      : outcome === 'Step-up authentication'
        ? 'The customer is asked to authenticate before the payment is authorised.'
        : 'With the checks in this configuration, the simulated payment would be authorised directly.'
  const selected = paymentSteps[Math.max(0, step)]

  return (
    <article className="lab-demo">
      <div className="lab-demo-head">
        <div>
          <span className="lab-tag">FINTECH · SIMULATION</span>
          <h3>Payment authorisation</h3>
          <p>
            Follow a card payment through tokenisation, risk checks, authentication and recording.
            No payment network or real money is involved.
          </p>
        </div>
        <button type="button" className="lab-run" onClick={() => setStep(0)}>
          <Play size={13} /> Run payment
        </button>
      </div>

      <div className="fin-controls">
        <label className="lab-slider">
          <span>Simulated amount · £{amount}</span>
          <input
            type="range"
            min={20}
            max={1200}
            step={20}
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
          />
        </label>
        <div className="fin-toggles">
          <label>
            <input type="checkbox" checked={riskChecks} onChange={(event) => setRiskChecks(event.target.checked)} />
            <span>Risk rules enabled</span>
          </label>
          <label>
            <input type="checkbox" checked={stepUp} onChange={(event) => setStepUp(event.target.checked)} />
            <span>Step-up authentication</span>
          </label>
        </div>
      </div>

      <ol className="lab-flow fin-flow" aria-label="Payment stages">
        {paymentSteps.map((item, index) => (
          <li key={item.label}>
            <button
              type="button"
              className={`lab-flow-step${step === index ? ' is-running' : ''}${step > index ? ' is-done' : ''}`}
              onClick={() => setStep(index)}
            >
              <span>{step > index ? '✓' : String(index + 1).padStart(2, '0')}</span>
              <b>{item.label}</b>
            </button>
            {index < paymentSteps.length - 1 && <i className={step > index ? 'is-live' : ''} aria-hidden="true" />}
          </li>
        ))}
      </ol>

      <div className="fin-readout" aria-live="polite">
        <span>STAGE {String(Math.max(0, step) + 1).padStart(2, '0')} / 05</span>
        <b>{selected.label}</b>
        <small>{selected.detail}</small>
      </div>

      <div className="fin-outcome">
        <span>MODELLED DECISION</span>
        <b className={highValue && riskChecks ? 'is-review' : undefined}>{outcome}</b>
        <small>{note}</small>
      </div>
      <p className="lab-caption">
        Illustration of a control pattern. No provider, card scheme or customer data is connected.
      </p>
    </article>
  )
}
